/**
 * WebGL2 Real-Time Architectural Paint & Texture Compositor (Zero-AI)
 * - Preserves architectural shadows, ambient occlusion & specular highlights
 * - Projects seamless PBR Normal + Roughness + Sparkle maps via 3x3 Inverse Homography
 * - Supports 2700K–6500K Kelvin lighting simulation
 * - Supports Before/After Original & Dual Look A vs Look B split-screen comparison
 */
import { hexToRgbTuple, LIGHTING_MODES, type LightingTemp } from './colorScience';
import { getOrGeneratePBRPack, FINISH_CATALOG, type FinishMaterial } from './pbrTextures';

export interface Point2D {
  x: number; // normalized 0..1
  y: number; // normalized 0..1
}

export interface SurfacePaintConfig {
  hex: string;
  finish: FinishMaterial;
  scale?: number;   // multiplier around finish.tileRepeat (default 1.0)
  relief?: number;  // multiplier around finish.reliefStrength (default 1.0)
  shimmer?: number; // multiplier around finish.sparkleIntensity (default 1.0)
  quad?: [Point2D, Point2D, Point2D, Point2D]; // TL, TR, BR, BL normalized
}

export type CompareMode = 'none' | 'before_after' | 'dual_ab';

export interface CompositorRenderState {
  zonesA: [SurfacePaintConfig, SurfacePaintConfig, SurfacePaintConfig];
  zonesB?: [SurfacePaintConfig, SurfacePaintConfig, SurfacePaintConfig];
  lighting: LightingTemp;
  compareMode: CompareMode;
  splitX: number; // 0..1
  activeHighlightZone?: number; // -1 none, 0..2 crisp selected wall contour highlight
  hoverHighlightZone?: number;  // -1 none, 0..2 subtle hover wall hint
}

const DEFAULT_QUAD: [Point2D, Point2D, Point2D, Point2D] = [
  { x: 0, y: 0 },
  { x: 1, y: 0 },
  { x: 1, y: 1 },
  { x: 0, y: 1 },
];

/**
 * Computes a column-major 3x3 inverse homography mapping image UV -> unit square UV [0..1]^2
 * from 4 corner points (tl, tr, br, bl).
 */
export function computeInverseHomography(quad: [Point2D, Point2D, Point2D, Point2D] = DEFAULT_QUAD): Float32Array {
  const [p0, p1, p2, p3] = quad;
  const x0 = p0.x, y0 = p0.y;
  const x1 = p1.x, y1 = p1.y;
  const x2 = p2.x, y2 = p2.y;
  const x3 = p3.x, y3 = p3.y;

  const dx1 = x1 - x2;
  const dy1 = y1 - y2;
  const dx2 = x3 - x2;
  const dy2 = y3 - y2;
  const sx = x0 - x1 + x2 - x3;
  const sy = y0 - y1 + y2 - y3;

  const denom = dx1 * dy2 - dx2 * dy1;
  if (Math.abs(denom) < 1e-7) {
    return new Float32Array([1, 0, 0, 0, 1, 0, 0, 0, 1]);
  }

  let g = (sx * dy2 - dx2 * sy) / denom;
  let h = (dx1 * sy - sx * dy1) / denom;
  if (!Number.isFinite(g) || !Number.isFinite(h)) {
    g = 0;
    h = 0;
  }

  const a = x1 - x0 + g * x1;
  const b = x3 - x0 + h * x3;
  const c = x0;
  const d = y1 - y0 + g * y1;
  const e = y3 - y0 + h * y3;
  const f = y0;

  // Row-major matrix H = [[a, b, c], [d, e, f], [g, h, 1]]
  // Invert 3x3 matrix analytically
  const A = e - f * h;
  const B = f * g - d;
  const C = d * h - e * g;
  const D = c * h - b;
  const E = a - c * g;
  const F = b * g - a * h;
  const G = b * f - c * e;
  const H = c * d - a * f;
  const I = a * e - b * d;

  const det = a * A + b * B + c * C;
  if (Math.abs(det) < 1e-8) {
    return new Float32Array([1, 0, 0, 0, 1, 0, 0, 0, 1]);
  }
  const invDet = 1 / det;

  // Return column-major Float32Array for gl.uniformMatrix3fv(loc, false, arr)
  return new Float32Array([
    A * invDet, B * invDet, C * invDet,
    D * invDet, E * invDet, F * invDet,
    G * invDet, H * invDet, I * invDet,
  ]);
}

const VERTEX_SHADER = `#version 300 es
precision highp float;
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = vec2(aPos.x * 0.5 + 0.5, 0.5 - aPos.y * 0.5);
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER = `#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uBaseTex;
uniform sampler2D uMaskTex;
uniform sampler2D uNorm0;
uniform sampler2D uNorm1;
uniform sampler2D uNorm2;
uniform sampler2D uRough0;
uniform sampler2D uRough1;
uniform sampler2D uRough2;

uniform vec3 uKelvinTint;
uniform int uCompareMode; // 0 none, 1 before_after, 2 dual_ab
uniform float uSplitX;
uniform int uHighlightZone;
uniform int uHoverZone;
uniform float uBaseMeanY; // auto-calibrated wall luminance around 0.65-0.78

// Look A zones [0..2]
uniform vec3 uColorA[3];
uniform vec4 uParamsA[3]; // x=relief, y=sheen, z=metalness, w=sparkle
uniform vec4 uFxA[3];     // x=tileRepeat, y=iridescence, z=clearcoat, w=seedType
// Look B zones [0..2]
uniform vec3 uColorB[3];
uniform vec4 uParamsB[3];
uniform vec4 uFxB[3];

uniform mat3 uHInv[3];
uniform float uAspect;

vec3 srgbToLinear(vec3 c) {
  return mix(c / 12.92, pow((c + 0.055) / 1.055, vec3(2.4)), step(vec3(0.04045), c));
}

vec3 linearToSrgb(vec3 c) {
  c = clamp(c, 0.0, 1.0);
  return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(vec3(0.0031308), c));
}

float luminance(vec3 lin) {
  return dot(lin, vec3(0.2126, 0.7152, 0.0722));
}

vec3 evaluatePaint(
  vec3 baseLin,
  float baseY,
  vec3 zoneMask,
  vec3 paintLin,
  vec4 params, // relief, sheen, metalness, sparkle
  vec4 fx,     // tileRepeat, iridescence, clearcoat, seedType
  vec3 normSample,
  vec3 roughSample,
  vec2 surfUv
) {
  // 1. Estimate scene illumination map from architectural neutral wall luminance
  float refMid = max(0.35, uBaseMeanY);
  float illum = clamp(baseY / refMid, 0.08, 1.55);

  // Protect bright window glare highlights & deep shadow corners gently
  float shadowCurve = pow(illum, 0.90);
  float highlightPreserve = smoothstep(0.82, 1.25, baseY);

  // Perturbed tangent-space normal from procedural Sobel normal map
  vec3 nVec = normalize(vec3((normSample.xy * 2.0 - 1.0) * params.x, 1.0));
  vec3 lightDir = normalize(vec3(0.42, 0.65, 0.63));
  vec3 fillDir = normalize(vec3(-0.55, 0.35, 0.75));
  vec3 viewDir = vec3(0.0, 0.0, 1.0);

  float ndotlKey = max(0.0, dot(nVec, lightDir));
  float ndotlFill = max(0.0, dot(nVec, fillDir));
  float textureShade = 0.72 + 0.36 * ndotlKey + 0.14 * ndotlFill;

  // Height modulation for stone/stucco/sandstone depth (crevices slightly richer/darker)
  float heightVal = roughSample.r; // 0..1
  float creviceAO = mix(1.0, 0.84 + 0.24 * heightVal, clamp(params.x * 0.65, 0.0, 1.0));

  // Swirl / mineral variation for Stucco / Concrete / Marble finishes
  float mineralMod = mix(1.0, 0.92 + 0.16 * heightVal, clamp(params.x * 0.45, 0.0, 0.8));

  // Albedo illumination multiply
  vec3 litPaint = paintLin * shadowCurve * textureShade * creviceAO * mineralMod;

  // Grazing & directional specular response (Silk, Satin, High-Gloss PU, Metallic)
  vec3 halfVec = normalize(lightDir + viewDir);
  float ndoth = max(0.0, dot(nVec, halfVec));
  float glossExp = mix(8.0, 140.0, clamp(params.y, 0.0, 1.0));
  float specLobe = pow(ndoth, glossExp) * (0.04 + 0.45 * params.y + 0.65 * fx.z);

  // Subtle fresnel wall sheen (Silky wall bounce near room corners / raking light)
  float grazing = pow(1.0 - clamp(baseY, 0.0, 1.0), 1.5) * 0.18 + 0.06;
  vec3 specularTint = mix(vec3(1.0), paintLin * 1.18 + 0.12, params.z);
  litPaint += specularTint * specLobe * illum * (0.38 + 0.62 * grazing);

  // Metallic anodized contrast
  if (params.z > 0.05) {
    float aniso = 0.88 + 0.28 * ndotlKey;
    litPaint = mix(litPaint, litPaint * aniso + paintLin * 0.18 * ndotlFill, params.z * 0.7);
  }

  // Iridescent Pearl Nacre shift
  if (fx.y > 0.05) {
    float shift = sin((surfUv.x + surfUv.y) * 3.14159 + heightVal * 4.2) * 0.5 + 0.5;
    vec3 pearlA = vec3(1.0, 0.91, 0.85); // warm champagne nacre
    vec3 pearlB = vec3(0.84, 0.95, 1.0); // cool aquamarine nacre
    vec3 nacre = mix(pearlA, pearlB, shift);
    litPaint = mix(litPaint, litPaint * nacre + nacre * 0.09 * illum, fx.y * 0.58);
  }

  // Starlight Micro-Glitter / Mica Sparkle
  if (params.w > 0.02) {
    float flake = roughSample.b;
    float glint = smoothstep(0.32, 0.95, flake) * (0.4 + 0.9 * ndotlKey);
    litPaint += vec3(1.0, 0.98, 0.92) * glint * params.w * (0.55 + 0.7 * illum);
  }

  // Preserve soft natural specular glare from windows on ultra-bright hotspots
  litPaint = mix(litPaint, baseLin * (0.55 + 0.45 * paintLin), highlightPreserve * 0.45);
  return litPaint;
}

void main() {
  vec4 baseSample = texture(uBaseTex, vUv);
  vec4 maskSample = texture(uMaskTex, vUv);

  vec3 baseLin = srgbToLinear(baseSample.rgb);
  float baseY = luminance(baseLin);

  // Mask weights: R = zone 0, G = zone 1, B = zone 2
  float w0 = maskSample.r;
  float w1 = maskSample.g;
  float w2 = maskSample.b;
  float totalMask = clamp(w0 + w1 + w2, 0.0, 1.0);

  // Determine active look (A on left of splitX, or original/B on right)
  bool isRightOfSplit = (uCompareMode != 0) && (vUv.x > uSplitX);

  if (uCompareMode == 1 && isRightOfSplit) {
    // Original photo (with ambient lighting tone applied subtly for comparison)
    vec3 outOrig = linearToSrgb(baseLin * mix(vec3(1.0), uKelvinTint, 0.45));
    fragColor = vec4(outOrig, 1.0);
    return;
  }

  // Project UVs for each of the 3 zones using homography inverse matrix
  vec3 p0 = uHInv[0] * vec3(vUv, 1.0);
  vec2 uv0 = (p0.xy / max(0.0005, p0.z)) * vec2(uAspect, 1.0);
  vec3 p1 = uHInv[1] * vec3(vUv, 1.0);
  vec2 uv1 = (p1.xy / max(0.0005, p1.z)) * vec2(uAspect, 1.0);
  vec3 p2 = uHInv[2] * vec3(vUv, 1.0);
  vec2 uv2 = (p2.xy / max(0.0005, p2.z)) * vec2(uAspect, 1.0);

  vec3 cA0 = isRightOfSplit ? uColorB[0] : uColorA[0];
  vec3 cA1 = isRightOfSplit ? uColorB[1] : uColorA[1];
  vec3 cA2 = isRightOfSplit ? uColorB[2] : uColorA[2];

  vec4 pr0 = isRightOfSplit ? uParamsB[0] : uParamsA[0];
  vec4 pr1 = isRightOfSplit ? uParamsB[1] : uParamsA[1];
  vec4 pr2 = isRightOfSplit ? uParamsB[2] : uParamsA[2];

  vec4 fx0 = isRightOfSplit ? uFxB[0] : uFxA[0];
  vec4 fx1 = isRightOfSplit ? uFxB[1] : uFxA[1];
  vec4 fx2 = isRightOfSplit ? uFxB[2] : uFxA[2];

  vec2 tuv0 = uv0 * fx0.x;
  vec2 tuv1 = uv1 * fx1.x;
  vec2 tuv2 = uv2 * fx2.x;

  vec3 resLin = baseLin;

  if (totalMask > 0.005) {
    vec3 paintedSum = vec3(0.0);
    float normWeight = max(1.0, w0 + w1 + w2);

    if (w0 > 0.004) {
      vec3 n0 = texture(uNorm0, tuv0).rgb;
      vec3 r0 = texture(uRough0, tuv0).rgb;
      paintedSum += (w0 / normWeight) * evaluatePaint(baseLin, baseY, maskSample.rgb, cA0, pr0, fx0, n0, r0, tuv0);
    }
    if (w1 > 0.004) {
      vec3 n1 = texture(uNorm1, tuv1).rgb;
      vec3 r1 = texture(uRough1, tuv1).rgb;
      paintedSum += (w1 / normWeight) * evaluatePaint(baseLin, baseY, maskSample.rgb, cA1, pr1, fx1, n1, r1, tuv1);
    }
    if (w2 > 0.004) {
      vec3 n2 = texture(uNorm2, tuv2).rgb;
      vec3 r2 = texture(uRough2, tuv2).rgb;
      paintedSum += (w2 / normWeight) * evaluatePaint(baseLin, baseY, maskSample.rgb, cA2, pr2, fx2, n2, r2, tuv2);
    }

    resLin = mix(baseLin, paintedSum, totalMask);
  }

  // Apply architectural Kelvin lighting temperature globally
  resLin *= mix(vec3(1.0), uKelvinTint, 0.58);

  // Crisp architectural wall highlighter for selected wall + subtle hover hint
  if (uHighlightZone >= 0 && uHighlightZone <= 2) {
    float selW = uHighlightZone == 0 ? w0 : (uHighlightZone == 1 ? w1 : w2);
    if (selW > 0.22) {
      vec2 texel = 1.0 / vec2(textureSize(uMaskTex, 0));
      vec2 r1 = texel * 2.8;
      vec2 r2 = texel * 5.6;

      float minInner = 1.0;
      float minHalo = 1.0;
      vec2 dirs[8] = vec2[8](
        vec2(1.0, 0.0), vec2(-1.0, 0.0), vec2(0.0, 1.0), vec2(0.0, -1.0),
        vec2(0.707, 0.707), vec2(-0.707, 0.707), vec2(0.707, -0.707), vec2(-0.707, -0.707)
      );
      for (int i = 0; i < 8; i++) {
        vec4 s1 = texture(uMaskTex, clamp(vUv + dirs[i] * r1, 0.0, 1.0));
        vec4 s2 = texture(uMaskTex, clamp(vUv + dirs[i] * r2, 0.0, 1.0));
        float nw1 = uHighlightZone == 0 ? s1.r : (uHighlightZone == 1 ? s1.g : s1.b);
        float nw2 = uHighlightZone == 0 ? s2.r : (uHighlightZone == 1 ? s2.g : s2.b);
        minInner = min(minInner, nw1);
        minHalo = min(minHalo, nw2);
      }

      float edgeLine = smoothstep(0.58, 0.16, minInner);
      float innerHalo = smoothstep(0.68, 0.12, minHalo);

      // Gentle luminous wash across selected wall + crisp high-contrast sky-blue contour border
      vec3 washColor = resLin * 1.06 + vec3(0.012, 0.032, 0.068);
      resLin = mix(resLin, washColor, 0.34 * selW);
      resLin = mix(resLin, vec3(0.06, 0.44, 0.96), innerHalo * 0.32);
      resLin = mix(resLin, vec3(0.14, 0.56, 1.00), edgeLine * 0.88);
    }
  } else if (uHoverZone >= 0 && uHoverZone <= 2) {
    float hovW = uHoverZone == 0 ? w0 : (uHoverZone == 1 ? w1 : w2);
    if (hovW > 0.22) {
      vec2 texel = 1.0 / vec2(textureSize(uMaskTex, 0));
      vec2 r1 = texel * 2.2;
      float minInner = 1.0;
      vec2 dirs[4] = vec2[4](
        vec2(1.0, 0.0), vec2(-1.0, 0.0), vec2(0.0, 1.0), vec2(0.0, -1.0)
      );
      for (int i = 0; i < 4; i++) {
        vec4 s1 = texture(uMaskTex, clamp(vUv + dirs[i] * r1, 0.0, 1.0));
        float nw1 = uHoverZone == 0 ? s1.r : (uHoverZone == 1 ? s1.g : s1.b);
        minInner = min(minInner, nw1);
      }
      float edgeLine = smoothstep(0.58, 0.16, minInner);
      resLin = mix(resLin, resLin * 1.03 + vec3(0.015, 0.025, 0.04), 0.28 * hovW);
      resLin = mix(resLin, vec3(0.75, 0.88, 1.0), edgeLine * 0.45);
    }
  }

  // Also show subtle hover border on another wall even when a different wall is selected
  if (uHighlightZone >= 0 && uHoverZone >= 0 && uHoverZone != uHighlightZone && uHoverZone <= 2) {
    float hovW = uHoverZone == 0 ? w0 : (uHoverZone == 1 ? w1 : w2);
    if (hovW > 0.22) {
      vec2 texel = 1.0 / vec2(textureSize(uMaskTex, 0));
      vec2 r1 = texel * 2.2;
      float minInner = 1.0;
      vec2 dirs[4] = vec2[4](
        vec2(1.0, 0.0), vec2(-1.0, 0.0), vec2(0.0, 1.0), vec2(0.0, -1.0)
      );
      for (int i = 0; i < 4; i++) {
        vec4 s1 = texture(uMaskTex, clamp(vUv + dirs[i] * r1, 0.0, 1.0));
        float nw1 = uHoverZone == 0 ? s1.r : (uHoverZone == 1 ? s1.g : s1.b);
        minInner = min(minInner, nw1);
      }
      float edgeLine = smoothstep(0.58, 0.16, minInner);
      resLin = mix(resLin, vec3(0.85, 0.92, 1.0), edgeLine * 0.42);
    }
  }

  fragColor = vec4(linearToSrgb(resLin), 1.0);
}
`;

function hexToLinearRgb(hex: string): [number, number, number] {
  const [r8, g8, b8] = hexToRgbTuple(hex);
  const toLin = (v: number) => {
    const c = v / 255;
    return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  };
  return [toLin(r8), toLin(g8), toLin(b8)];
}

function compileShader(gl: WebGL2RenderingContext, type: number, src: string): WebGLShader {
  const shader = gl.createShader(type);
  if (!shader) throw new Error('Unable to create WebGL2 shader');
  gl.shaderSource(shader, src);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    const info = gl.getShaderInfoLog(shader);
    gl.deleteShader(shader);
    throw new Error(`Shader compile error: ${info}`);
  }
  return shader;
}

export class WebGLPaintCompositor {
  private canvas: HTMLCanvasElement;
  private gl: WebGL2RenderingContext | null = null;
  private program: WebGLProgram | null = null;
  private baseTex: WebGLTexture | null = null;
  private maskTex: WebGLTexture | null = null;
  private normTextures: (WebGLTexture | null)[] = [null, null, null];
  private roughTextures: (WebGLTexture | null)[] = [null, null, null];
  private loadedSeeds: string[] = ['', '', ''];
  private vao: WebGLVertexArrayObject | null = null;
  private vbo: WebGLBuffer | null = null;
  private imageWidth = 1376;
  private imageHeight = 768;
  private baseMeanY = 0.68;
  private hasBase = false;
  private hasMask = false;
  private isWebGLAvailable = false;

  // Fallback CPU source elements if WebGL2 fails
  private fallbackBaseImg: TexImageSource | null = null;
  private fallbackMaskImg: TexImageSource | null = null;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    this.initGL();
  }

  private initGL() {
    const gl = this.canvas.getContext('webgl2', {
      preserveDrawingBuffer: true,
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
    });

    if (!gl) {
      this.isWebGLAvailable = false;
      return;
    }

    try {
      const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
      const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
      const prog = gl.createProgram();
      if (!prog) throw new Error('Program creation failed');
      gl.attachShader(prog, vs);
      gl.attachShader(prog, fs);
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
        throw new Error(`Program link error: ${gl.getProgramInfoLog(prog)}`);
      }
      gl.deleteShader(vs);
      gl.deleteShader(fs);

      this.program = prog;
      this.gl = gl;

      // Fullscreen quad
      const vao = gl.createVertexArray();
      const vbo = gl.createBuffer();
      gl.bindVertexArray(vao);
      gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
      gl.bufferData(
        gl.ARRAY_BUFFER,
        new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
        gl.STATIC_DRAW
      );
      const posLoc = gl.getAttribLocation(prog, 'aPos');
      gl.enableVertexAttribArray(posLoc);
      gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);
      gl.bindVertexArray(null);

      this.vao = vao;
      this.vbo = vbo;

      this.baseTex = this.createTexture(false);
      this.maskTex = this.createTexture(false);
      for (let i = 0; i < 3; i++) {
        this.normTextures[i] = this.createTexture(true);
        this.roughTextures[i] = this.createTexture(true);
      }

      this.isWebGLAvailable = true;
    } catch (e) {
      console.warn('WebGLPaintCompositor falling back to 2D:', e);
      this.isWebGLAvailable = false;
    }
  }

  private createTexture(repeat: boolean): WebGLTexture | null {
    const gl = this.gl;
    if (!gl) return null;
    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, repeat ? gl.REPEAT : gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, repeat ? gl.REPEAT : gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, repeat ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    return tex;
  }

  public setBaseImage(source: HTMLImageElement | HTMLCanvasElement | ImageBitmap, estimatedMeanY = 0.68) {
    this.fallbackBaseImg = source;
    this.baseMeanY = Math.max(0.28, Math.min(0.85, estimatedMeanY));
    const w = 'naturalWidth' in source && source.naturalWidth ? source.naturalWidth : source.width;
    const h = 'naturalHeight' in source && source.naturalHeight ? source.naturalHeight : source.height;
    this.imageWidth = w || 1376;
    this.imageHeight = h || 768;

    if (this.canvas.width !== this.imageWidth || this.canvas.height !== this.imageHeight) {
      this.canvas.width = this.imageWidth;
      this.canvas.height = this.imageHeight;
    }

    if (this.gl && this.baseTex) {
      const gl = this.gl;
      gl.bindTexture(gl.TEXTURE_2D, this.baseTex);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
      this.hasBase = true;
    }
  }

  public setMaskImage(source: HTMLImageElement | HTMLCanvasElement | ImageBitmap) {
    this.fallbackMaskImg = source;
    if (this.gl && this.maskTex) {
      const gl = this.gl;
      gl.bindTexture(gl.TEXTURE_2D, this.maskTex);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
      this.hasMask = true;
    }
  }

  public setMaskFromBytes(rgbaBytes: Uint8ClampedArray, width: number, height: number) {
    if (this.gl && this.maskTex) {
      const gl = this.gl;
      gl.bindTexture(gl.TEXTURE_2D, this.maskTex);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, width, height, 0, gl.RGBA, gl.UNSIGNED_BYTE, rgbaBytes);
      this.hasMask = true;
    }
  }

  private ensureZoneTexture(slot: number, seed: FinishMaterial['patternSeed']) {
    if (!this.gl) return;
    if (this.loadedSeeds[slot] === seed) return;
    const gl = this.gl;
    const pack = getOrGeneratePBRPack(seed, 256);

    gl.bindTexture(gl.TEXTURE_2D, this.normTextures[slot]);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, pack.normalCanvas);
    gl.generateMipmap(gl.TEXTURE_2D);

    gl.bindTexture(gl.TEXTURE_2D, this.roughTextures[slot]);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, pack.roughnessCanvas);
    gl.generateMipmap(gl.TEXTURE_2D);

    this.loadedSeeds[slot] = seed;
  }

  public render(state: CompositorRenderState) {
    if (!this.hasBase || !this.hasMask) return;

    if (!this.isWebGLAvailable || !this.gl || !this.program || !this.vao) {
      this.renderCanvas2DFallback(state);
      return;
    }

    const gl = this.gl;
    const prog = this.program;

    gl.viewport(0, 0, this.canvas.width, this.canvas.height);
    gl.useProgram(prog);
    gl.bindVertexArray(this.vao);

    // Sync textures
    for (let i = 0; i < 3; i++) {
      const zone = state.zonesA[i];
      this.ensureZoneTexture(i, zone.finish.patternSeed);
    }

    // Bind texture units 0..7
    const bindUnit = (unit: number, tex: WebGLTexture | null, uniformName: string) => {
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.uniform1i(gl.getUniformLocation(prog, uniformName), unit);
    };

    bindUnit(0, this.baseTex, 'uBaseTex');
    bindUnit(1, this.maskTex, 'uMaskTex');
    bindUnit(2, this.normTextures[0], 'uNorm0');
    bindUnit(3, this.normTextures[1], 'uNorm1');
    bindUnit(4, this.normTextures[2], 'uNorm2');
    bindUnit(5, this.roughTextures[0], 'uRough0');
    bindUnit(6, this.roughTextures[1], 'uRough1');
    bindUnit(7, this.roughTextures[2], 'uRough2');

    // Lighting & comparison uniforms
    const kelvinInfo = LIGHTING_MODES.find((m) => m.id === state.lighting) || LIGHTING_MODES[2];
    gl.uniform3fv(gl.getUniformLocation(prog, 'uKelvinTint'), new Float32Array(kelvinInfo.rgbMultiplier));
    gl.uniform1i(
      gl.getUniformLocation(prog, 'uCompareMode'),
      state.compareMode === 'before_after' ? 1 : state.compareMode === 'dual_ab' ? 2 : 0
    );
    gl.uniform1f(gl.getUniformLocation(prog, 'uSplitX'), state.splitX);
    gl.uniform1i(gl.getUniformLocation(prog, 'uHighlightZone'), state.activeHighlightZone ?? -1);
    gl.uniform1i(gl.getUniformLocation(prog, 'uHoverZone'), state.hoverHighlightZone ?? -1);
    gl.uniform1f(gl.getUniformLocation(prog, 'uBaseMeanY'), this.baseMeanY);
    gl.uniform1f(gl.getUniformLocation(prog, 'uAspect'), this.imageWidth / Math.max(1, this.imageHeight));

    const packZones = (zones: [SurfacePaintConfig, SurfacePaintConfig, SurfacePaintConfig], suffix: 'A' | 'B') => {
      const cArr = new Float32Array(9);
      const pArr = new Float32Array(12);
      const fArr = new Float32Array(12);
      zones.forEach((z, idx) => {
        const [lr, lg, lb] = hexToLinearRgb(z.hex);
        cArr[idx * 3] = lr;
        cArr[idx * 3 + 1] = lg;
        cArr[idx * 3 + 2] = lb;

        const fin = z.finish || FINISH_CATALOG[0];
        pArr[idx * 4] = fin.reliefStrength * (z.relief ?? 1.0);
        pArr[idx * 4 + 1] = Math.max(0.02, 1.0 - fin.roughness);
        pArr[idx * 4 + 2] = fin.metalness;
        pArr[idx * 4 + 3] = fin.sparkleIntensity * (z.shimmer ?? 1.0);

        fArr[idx * 4] = fin.tileRepeat * (z.scale ?? 1.0);
        fArr[idx * 4 + 1] = fin.iridescence;
        fArr[idx * 4 + 2] = fin.clearcoat;
        fArr[idx * 4 + 3] = 0;
      });
      gl.uniform3fv(gl.getUniformLocation(prog, `uColor${suffix}`), cArr);
      gl.uniform4fv(gl.getUniformLocation(prog, `uParams${suffix}`), pArr);
      gl.uniform4fv(gl.getUniformLocation(prog, `uFx${suffix}`), fArr);
    };

    packZones(state.zonesA, 'A');
    packZones(state.zonesB || state.zonesA, 'B');

    // Perspective homography matrices
    for (let i = 0; i < 3; i++) {
      const hInv = computeInverseHomography(state.zonesA[i].quad || DEFAULT_QUAD);
      gl.uniformMatrix3fv(gl.getUniformLocation(prog, `uHInv[${i}]`), false, hInv);
    }

    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    gl.bindVertexArray(null);
  }

  private renderCanvas2DFallback(state: CompositorRenderState) {
    const ctx = this.canvas.getContext('2d');
    if (!ctx || !this.fallbackBaseImg) return;
    ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    ctx.drawImage(this.fallbackBaseImg as CanvasImageSource, 0, 0, this.canvas.width, this.canvas.height);

    // Subtle global tint fallback
    ctx.save();
    ctx.globalCompositeOperation = 'multiply';
    ctx.fillStyle = state.zonesA[0].hex;
    ctx.globalAlpha = 0.25;
    ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    ctx.restore();
  }

  public getDimensions() {
    return { width: this.imageWidth, height: this.imageHeight };
  }

  public dispose() {
    if (!this.gl) return;
    const gl = this.gl;
    if (this.baseTex) gl.deleteTexture(this.baseTex);
    if (this.maskTex) gl.deleteTexture(this.maskTex);
    this.normTextures.forEach((t) => t && gl.deleteTexture(t));
    this.roughTextures.forEach((t) => t && gl.deleteTexture(t));
    if (this.vbo) gl.deleteBuffer(this.vbo);
    if (this.vao) gl.deleteVertexArray(this.vao);
    if (this.program) gl.deleteProgram(this.program);
    this.gl = null;
  }
}
