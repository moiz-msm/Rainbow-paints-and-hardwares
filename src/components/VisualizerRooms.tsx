import React, { useMemo } from 'react';
import * as THREE from 'three';
import { ContactShadows, Float } from '@react-three/drei';
import { getThreePBRMaps, FINISH_CATALOG, type FinishMaterial } from '../lib/visualizer/pbrTextures';
import { type LightingTemp, LIGHTING_MODES } from '../lib/visualizer/colorScience';

export interface SurfacePBRState {
  color: string;
  finish?: FinishMaterial;
  scale?: number;
  relief?: number;
}

/**
 * Helper hook to construct physical PBR material props from FinishMaterial + scale/relief
 */
function usePaintPhysicalProps(color: string, finish?: FinishMaterial, reliefMult = 1, scaleMult = 1) {
  const mat = finish || FINISH_CATALOG[0];
  const repeat = mat.tileRepeat * scaleMult;
  const maps = useMemo(() => getThreePBRMaps(mat, repeat), [mat.id, mat.patternSeed, repeat]);

  const normalScaleVec = useMemo(
    () => new THREE.Vector2(mat.reliefStrength * reliefMult * 0.45, mat.reliefStrength * reliefMult * 0.45),
    [mat.reliefStrength, reliefMult]
  );

  return {
    color,
    roughness: mat.roughness,
    metalness: mat.metalness,
    clearcoat: mat.clearcoat,
    clearcoatRoughness: mat.clearcoatRoughness,
    iridescence: mat.iridescence,
    sheen: mat.sheen,
    normalMap: maps.normalMap,
    normalScale: normalScaleVec,
    roughnessMap: maps.roughnessMap,
    envMapIntensity: mat.clearcoat > 0.5 || mat.metalness > 0.3 ? 1.25 : 0.75,
  };
}

const HighlightPlane = ({
  position,
  rotation,
  args,
  isActive,
}: {
  position: [number, number, number];
  rotation?: [number, number, number];
  args: [number, number];
  isActive: boolean;
}) => {
  if (!isActive) return null;
  return (
    <group position={position} rotation={rotation}>
      <mesh position={[0, 0, 0.008]}>
        <planeGeometry args={args} />
        <meshBasicMaterial color="#d4af37" transparent opacity={0.14} depthTest />
      </mesh>
      <mesh position={[0, 0, 0.012]}>
        <planeGeometry args={args} />
        <meshBasicMaterial color="#d4af37" wireframe transparent opacity={0.45} depthTest />
      </mesh>
    </group>
  );
};

const HighlightBox = ({
  position,
  rotation,
  args,
  isActive,
}: {
  position: [number, number, number];
  rotation?: [number, number, number];
  args: [number, number, number];
  isActive: boolean;
}) => {
  if (!isActive) return null;
  return (
    <group position={position} rotation={rotation}>
      <mesh>
        <boxGeometry args={[args[0] + 0.015, args[1] + 0.015, args[2] + 0.015]} />
        <meshBasicMaterial color="#d4af37" wireframe transparent opacity={0.38} depthTest />
      </mesh>
    </group>
  );
};

// Reusable Paintable Wall Mesh
const PaintableWall = ({
  position,
  rotation,
  args,
  surface,
  isActive,
  onClick,
}: {
  position: [number, number, number];
  rotation?: [number, number, number];
  args: [number, number];
  surface: SurfacePBRState;
  isActive: boolean;
  onClick: () => void;
}) => {
  const matProps = usePaintPhysicalProps(surface.color, surface.finish, surface.relief, surface.scale);
  return (
    <>
      <mesh position={position} rotation={rotation} receiveShadow onClick={(e) => { e.stopPropagation(); onClick(); }}>
        <planeGeometry args={args} />
        <meshPhysicalMaterial {...matProps} />
      </mesh>
      <HighlightPlane position={position} rotation={rotation} args={args} isActive={isActive} />
    </>
  );
};

const PaintableBox = ({
  position,
  rotation,
  args,
  surface,
  isActive,
  onClick,
}: {
  position: [number, number, number];
  rotation?: [number, number, number];
  args: [number, number, number];
  surface: SurfacePBRState;
  isActive: boolean;
  onClick: () => void;
}) => {
  const matProps = usePaintPhysicalProps(surface.color, surface.finish, surface.relief, surface.scale);
  return (
    <>
      <mesh position={position} rotation={rotation} castShadow receiveShadow onClick={(e) => { e.stopPropagation(); onClick(); }}>
        <boxGeometry args={args} />
        <meshPhysicalMaterial {...matProps} />
      </mesh>
      <HighlightBox position={position} rotation={rotation} args={args} isActive={isActive} />
    </>
  );
};

// Architectural Trims (Skirting & Crown)
const ElegantRoomTrim = () => (
  <group>
    <mesh position={[0, 0.06, -1.98]} castShadow receiveShadow>
      <boxGeometry args={[6.0, 0.12, 0.03]} />
      <meshPhysicalMaterial color="#eae6df" roughness={0.42} clearcoat={0.2} />
    </mesh>
    <mesh position={[-2.98, 0.06, 0]} rotation={[0, Math.PI / 2, 0]} castShadow receiveShadow>
      <boxGeometry args={[4.0, 0.12, 0.03]} />
      <meshPhysicalMaterial color="#eae6df" roughness={0.42} clearcoat={0.2} />
    </mesh>
    <mesh position={[2.98, 0.06, 0]} rotation={[0, -Math.PI / 2, 0]} castShadow receiveShadow>
      <boxGeometry args={[4.0, 0.12, 0.03]} />
      <meshPhysicalMaterial color="#eae6df" roughness={0.42} clearcoat={0.2} />
    </mesh>
    <mesh position={[0, 2.94, -1.98]} castShadow receiveShadow>
      <boxGeometry args={[6.0, 0.12, 0.04]} />
      <meshPhysicalMaterial color="#fcfbfa" roughness={0.45} />
    </mesh>
    <mesh position={[-2.98, 2.94, 0]} rotation={[0, Math.PI / 2, 0]} castShadow receiveShadow>
      <boxGeometry args={[4.0, 0.12, 0.04]} />
      <meshPhysicalMaterial color="#fcfbfa" roughness={0.45} />
    </mesh>
    <mesh position={[2.98, 2.94, 0]} rotation={[0, -Math.PI / 2, 0]} castShadow receiveShadow>
      <boxGeometry args={[4.0, 0.12, 0.04]} />
      <meshPhysicalMaterial color="#fcfbfa" roughness={0.45} />
    </mesh>
  </group>
);

const DecorativeWindow = ({ isSoftwareGl }: { isSoftwareGl: boolean }) => (
  <group position={[0, 1.5, -1.975]}>
    <mesh castShadow>
      <boxGeometry args={[2.5, 1.6, 0.04]} />
      <meshPhysicalMaterial color="#222222" roughness={0.4} metalness={0.2} />
    </mesh>
    <mesh position={[0, 0, 0.01]}>
      <planeGeometry args={[2.36, 1.46]} />
      <meshPhysicalMaterial
        color="#d4f0fc"
        roughness={0.05}
        metalness={0.15}
        transmission={isSoftwareGl ? 0 : 0.88}
        clearcoat={1.0}
        transparent
        opacity={isSoftwareGl ? 0.35 : 0.72}
      />
    </mesh>
    <mesh position={[0, 0, 0.015]}>
      <boxGeometry args={[2.36, 0.03, 0.01]} />
      <meshPhysicalMaterial color="#222222" roughness={0.4} />
    </mesh>
    <mesh position={[0, 0, 0.015]}>
      <boxGeometry args={[0.03, 1.46, 0.01]} />
      <meshPhysicalMaterial color="#222222" roughness={0.4} />
    </mesh>
  </group>
);

const CeilingLamp = ({ tintHex }: { tintHex: string }) => (
  <group position={[0, 3.0, 0]}>
    <mesh position={[0, -0.4, 0]}>
      <cylinderGeometry args={[0.005, 0.005, 0.8, 8]} />
      <meshPhysicalMaterial color="#111111" metalness={0.9} roughness={0.2} />
    </mesh>
    <mesh position={[0, -0.82, 0]} castShadow>
      <sphereGeometry args={[0.16, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2]} />
      <meshPhysicalMaterial color="#1f1f1f" roughness={0.25} metalness={0.85} side={THREE.DoubleSide} />
    </mesh>
    <mesh position={[0, -0.83, 0]}>
      <sphereGeometry args={[0.155, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2]} />
      <meshPhysicalMaterial color="#d4af37" metalness={0.95} roughness={0.15} />
    </mesh>
    <mesh position={[0, -0.88, 0]}>
      <sphereGeometry args={[0.032, 12, 12]} />
      <meshBasicMaterial color={tintHex} />
    </mesh>
    <pointLight position={[0, -0.92, 0]} intensity={1.8} distance={7} color={tintHex} />
  </group>
);

const ElegantRug = ({ color = '#ded9cb', args = [1.5, 32] }: { color?: string; args?: [number, number] }) => (
  <mesh position={[0, 0.012, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
    <ringGeometry args={[0, args[0], args[1]]} />
    <meshPhysicalMaterial color={color} roughness={0.95} sheen={0.3} />
  </mesh>
);

const ElegantCouch = (props: any) => (
  <group {...props}>
    <mesh position={[0, 0.08, 0]} castShadow receiveShadow>
      <boxGeometry args={[2.5, 0.1, 0.9]} />
      <meshPhysicalMaterial color="#302015" roughness={0.65} />
    </mesh>
    {[[-1.18, -0.38], [1.18, -0.38], [-1.18, 0.38], [1.18, 0.38]].map(([x, z], idx) => (
      <mesh key={idx} position={[x, 0.04, z]} castShadow>
        <cylinderGeometry args={[0.03, 0.02, 0.08, 12]} />
        <meshPhysicalMaterial color="#d4af37" metalness={0.92} roughness={0.16} />
      </mesh>
    ))}
    <mesh position={[0, 0.22, 0]} castShadow receiveShadow>
      <boxGeometry args={[2.4, 0.18, 0.86]} />
      <meshPhysicalMaterial color="#dfdcd7" roughness={0.84} sheen={0.3} />
    </mesh>
    <mesh position={[-0.58, 0.33, 0.05]} castShadow receiveShadow>
      <boxGeometry args={[1.12, 0.14, 0.72]} />
      <meshPhysicalMaterial color="#e5e2dd" roughness={0.88} />
    </mesh>
    <mesh position={[0.58, 0.33, 0.05]} castShadow receiveShadow>
      <boxGeometry args={[1.12, 0.14, 0.72]} />
      <meshPhysicalMaterial color="#e5e2dd" roughness={0.88} />
    </mesh>
    <mesh position={[-1.24, 0.45, 0]} castShadow receiveShadow>
      <boxGeometry args={[0.16, 0.48, 0.88]} />
      <meshPhysicalMaterial color="#dfdcd7" roughness={0.82} />
    </mesh>
    <mesh position={[1.24, 0.45, 0]} castShadow receiveShadow>
      <boxGeometry args={[0.16, 0.48, 0.88]} />
      <meshPhysicalMaterial color="#dfdcd7" roughness={0.82} />
    </mesh>
    <mesh position={[0, 0.65, -0.34]} castShadow receiveShadow>
      <boxGeometry args={[2.4, 0.58, 0.18]} />
      <meshPhysicalMaterial color="#dfdcd7" roughness={0.82} />
    </mesh>
    <mesh position={[-0.95, 0.46, 0.12]} rotation={[0.1, 0.25, 0.3]} castShadow>
      <boxGeometry args={[0.36, 0.36, 0.1]} />
      <meshPhysicalMaterial color="#1a353d" roughness={0.7} sheen={0.6} />
    </mesh>
    <mesh position={[0.95, 0.46, 0.12]} rotation={[0.1, -0.25, -0.3]} castShadow>
      <boxGeometry args={[0.36, 0.36, 0.1]} />
      <meshPhysicalMaterial color="#cca564" roughness={0.65} sheen={0.5} />
    </mesh>
  </group>
);

const ElegantPlant = (props: any) => (
  <group {...props}>
    <mesh position={[0, 0.22, 0]} castShadow receiveShadow>
      <cylinderGeometry args={[0.22, 0.15, 0.44, 24]} />
      <meshPhysicalMaterial color="#fcfaf2" roughness={0.18} clearcoat={0.5} />
    </mesh>
    <mesh position={[0, 0.43, 0]}>
      <cylinderGeometry args={[0.2, 0.2, 0.02, 16]} />
      <meshPhysicalMaterial color="#302015" roughness={0.92} />
    </mesh>
    <group position={[0, 0.43, 0]}>
      <mesh position={[0.14, 0.65, 0.03]} rotation={[0.4, 0.1, 0.24]} castShadow>
        <boxGeometry args={[0.16, 0.5, 0.008]} />
        <meshPhysicalMaterial color="#384a2f" roughness={0.55} />
      </mesh>
      <mesh position={[-0.36, 0.88, -0.28]} rotation={[-0.45, 0.2, -0.5]} castShadow>
        <boxGeometry args={[0.18, 0.56, 0.008]} />
        <meshPhysicalMaterial color="#2d3d25" roughness={0.5} />
      </mesh>
      <mesh position={[0.42, 1.05, 0.3]} rotation={[0.55, -0.15, 0.65]} castShadow>
        <boxGeometry args={[0.17, 0.54, 0.008]} />
        <meshPhysicalMaterial color="#32472a" roughness={0.5} />
      </mesh>
      <mesh position={[-0.04, 1.2, 0]} rotation={[0.1, 0, -0.12]} castShadow>
        <boxGeometry args={[0.15, 0.6, 0.008]} />
        <meshPhysicalMaterial color="#3a4f32" roughness={0.5} />
      </mesh>
    </group>
  </group>
);

const ElegantBed = ({ woodColor = '#3d2817', bedspreadColor = '#f3f0e8', ...props }: any) => (
  <group position={[0, 0, -0.4]} {...props}>
    <mesh position={[0, 0.16, 0]} castShadow receiveShadow>
      <boxGeometry args={[1.96, 0.14, 2.38]} />
      <meshPhysicalMaterial color={woodColor} roughness={0.6} />
    </mesh>
    <mesh position={[0, 0.35, 0.01]} castShadow receiveShadow>
      <boxGeometry args={[1.88, 0.26, 2.3]} />
      <meshPhysicalMaterial color="#ffffff" roughness={0.95} />
    </mesh>
    <mesh position={[0, 0.43, 0.18]} castShadow receiveShadow>
      <boxGeometry args={[1.9, 0.14, 1.58]} />
      <meshPhysicalMaterial color={bedspreadColor} roughness={0.88} />
    </mesh>
    <mesh position={[0, 0.44, -0.6]} castShadow receiveShadow>
      <boxGeometry args={[1.92, 0.12, 0.12]} />
      <meshPhysicalMaterial color="#cca564" roughness={0.8} />
    </mesh>
    <mesh position={[0, 0.88, -1.18]} castShadow receiveShadow>
      <boxGeometry args={[2.04, 1.0, 0.08]} />
      <meshPhysicalMaterial color="#3a3024" roughness={0.72} sheen={0.5} />
    </mesh>
    <mesh position={[-0.43, 0.52, -0.84]} rotation={[0.18, 0, 0]} castShadow>
      <boxGeometry args={[0.66, 0.12, 0.42]} />
      <meshPhysicalMaterial color="#fafafa" roughness={0.95} />
    </mesh>
    <mesh position={[0.43, 0.52, -0.84]} rotation={[0.18, 0, 0]} castShadow>
      <boxGeometry args={[0.66, 0.12, 0.42]} />
      <meshPhysicalMaterial color="#fafafa" roughness={0.95} />
    </mesh>
    {[-1.25, 1.25].map((x, idx) => (
      <group key={idx} position={[x, 0, -1.0]}>
        <mesh position={[0, 0.22, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.38, 0.44, 0.36]} />
          <meshPhysicalMaterial color={woodColor} roughness={0.7} />
        </mesh>
        <mesh position={[0, 0.52, 0]}>
          <sphereGeometry args={[0.065, 16, 16]} />
          <meshBasicMaterial color="#fff4e0" />
        </mesh>
      </group>
    ))}
  </group>
);

const ElegantDesk = (props: any) => (
  <group {...props}>
    <mesh position={[0, 0.72, 0]} castShadow receiveShadow>
      <boxGeometry args={[2.0, 0.04, 0.8]} />
      <meshPhysicalMaterial color="#d4af37" metalness={0.92} roughness={0.15} />
    </mesh>
    <mesh position={[0, 0.76, 0]} castShadow receiveShadow>
      <boxGeometry args={[2.04, 0.04, 0.84]} />
      <meshPhysicalMaterial color="#1a1a1a" roughness={0.15} clearcoat={1.0} clearcoatRoughness={0.05} />
    </mesh>
    <mesh position={[-0.9, 0.36, 0]} castShadow>
      <boxGeometry args={[0.04, 0.72, 0.76]} />
      <meshPhysicalMaterial color="#111111" roughness={0.3} />
    </mesh>
    <mesh position={[0.9, 0.36, 0]} castShadow>
      <boxGeometry args={[0.04, 0.72, 0.76]} />
      <meshPhysicalMaterial color="#111111" roughness={0.3} />
    </mesh>
    <mesh position={[0, 1.08, -0.15]} castShadow>
      <boxGeometry args={[0.62, 0.36, 0.015]} />
      <meshPhysicalMaterial color="#151515" metalness={0.85} roughness={0.12} clearcoat={1.0} />
    </mesh>
  </group>
);

const ElegantTree = (props: any) => (
  <group {...props}>
    <mesh position={[0, 0.6, 0]} castShadow receiveShadow>
      <cylinderGeometry args={[0.08, 0.12, 1.2, 14]} />
      <meshPhysicalMaterial color="#352213" roughness={0.92} />
    </mesh>
    <mesh position={[-0.3, 1.5, 0.1]} castShadow>
      <sphereGeometry args={[0.42, 16, 16]} />
      <meshPhysicalMaterial color="#223e16" roughness={0.85} />
    </mesh>
    <mesh position={[0.3, 1.6, -0.1]} castShadow>
      <sphereGeometry args={[0.38, 16, 16]} />
      <meshPhysicalMaterial color="#2d4f1e" roughness={0.85} />
    </mesh>
    <mesh position={[0, 2.0, 0]} castShadow>
      <sphereGeometry args={[0.46, 16, 16]} />
      <meshPhysicalMaterial color="#325721" roughness={0.8} />
    </mesh>
  </group>
);

const SceneLights = ({ lightingTemp, isSoftwareGl }: { lightingTemp: LightingTemp; isSoftwareGl: boolean }) => {
  const mode = LIGHTING_MODES.find((m) => m.id === lightingTemp) || LIGHTING_MODES[2];
  return (
    <>
      <hemisphereLight args={[mode.tintHex, '#4a4035', 0.55]} />
      <directionalLight
        position={[6, 9, 5]}
        intensity={1.55}
        color={mode.tintHex}
        castShadow={!isSoftwareGl}
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0005}
        shadow-normalBias={0.02}
      />
      <directionalLight position={[-6, 4, 2]} intensity={0.45} color="#dbeafe" />
    </>
  );
};

// Unified Interactive 3D Room Scene Component
export default function VisualizerRooms({
  activeRoom,
  surfaces,
  activeSurf,
  onSurfClick,
  lightingTemp = '5000k',
  isSoftwareGl = false,
}: {
  activeRoom: string;
  surfaces: Record<string, SurfacePBRState>;
  activeSurf: string;
  onSurfClick: (surf: string) => void;
  lightingTemp?: LightingTemp;
  isSoftwareGl?: boolean;
}) {
  const getSurf = (k: string, fallbackColor: string): SurfacePBRState =>
    surfaces[k] || { color: fallbackColor, finish: FINISH_CATALOG[0], scale: 1, relief: 1 };

  const mode = LIGHTING_MODES.find((m) => m.id === lightingTemp) || LIGHTING_MODES[2];

  // Exterior rooms: Modern Bungalow or Indian Heritage Villa
  if (activeRoom === 'ext_modern_bungalow') {
    const wall = getSurf('wall', '#f4f4f4');
    const roof = getSurf('roof', '#5a544c');
    const pillars = getSurf('pillars', '#eaeaea');

    return (
      <group>
        <PaintableBox position={[0, 2, -1]} args={[8, 4, 3]} surface={wall} isActive={activeSurf === 'wall'} onClick={() => onSurfClick('wall')} />
        <PaintableBox position={[2, 3, 0.5]} args={[4, 1.5, 2]} surface={roof} isActive={activeSurf === 'roof'} onClick={() => onSurfClick('roof')} />
        <mesh position={[0, 4.2, -1]} castShadow>
          <boxGeometry args={[8.4, 0.35, 3.4]} />
          <meshPhysicalMaterial color="#3c3a37" roughness={0.6} />
        </mesh>
        <PaintableBox position={[-3, 2, 0.5]} args={[0.38, 4, 0.38]} surface={pillars} isActive={activeSurf === 'pillars'} onClick={() => onSurfClick('pillars')} />
        <PaintableBox position={[3.6, 2, 1.3]} args={[0.38, 4, 0.38]} surface={pillars} isActive={activeSurf === 'pillars'} onClick={() => onSurfClick('pillars')} />

        {/* Architectural Windows & Hardwood Entrance */}
        <mesh position={[-1, 1.25, 0.52]} castShadow>
          <boxGeometry args={[1.4, 2.5, 0.08]} />
          <meshPhysicalMaterial color="#6e472b" roughness={0.4} clearcoat={0.3} />
        </mesh>
        <mesh position={[-2, 2.5, 0.54]}>
          <planeGeometry args={[1.7, 1.1]} />
          <meshPhysicalMaterial color="#a8dadc" roughness={0.05} metalness={0.2} transmission={isSoftwareGl ? 0 : 0.85} transparent opacity={isSoftwareGl ? 0.5 : 0.85} clearcoat={1} />
        </mesh>
        <mesh position={[2.2, 3.0, 1.52]}>
          <planeGeometry args={[2.1, 0.72]} />
          <meshPhysicalMaterial color="#a8dadc" roughness={0.05} metalness={0.2} transmission={isSoftwareGl ? 0 : 0.85} transparent opacity={isSoftwareGl ? 0.5 : 0.85} clearcoat={1} />
        </mesh>

        {/* Ground Lawn & Driveway */}
        <mesh position={[0, 0, 2]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <planeGeometry args={[28, 22]} />
          <meshPhysicalMaterial color="#687a52" roughness={0.95} />
        </mesh>
        <mesh position={[-1, 0.02, 3]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <planeGeometry args={[2.5, 8]} />
          <meshPhysicalMaterial color="#cfc9bf" roughness={0.85} />
        </mesh>

        <ElegantTree position={[-5, 0, 1]} scale={1.2} />
        <ElegantTree position={[5.2, 0, 4.5]} scale={1.0} />
        {!isSoftwareGl && <ContactShadows resolution={512} scale={18} blur={2} opacity={0.55} far={4} />}
        <SceneLights lightingTemp={lightingTemp} isSoftwareGl={isSoftwareGl} />
      </group>
    );
  }

  if (activeRoom === 'ext_indian_villa') {
    const wall = getSurf('wall', '#efe6d2');
    const pillars = getSurf('pillars', '#f3ece0');
    const roof = getSurf('roof', '#faf7f0');

    return (
      <group>
        <PaintableBox position={[0, 2, -1]} args={[7, 4, 3]} surface={wall} isActive={activeSurf === 'wall'} onClick={() => onSurfClick('wall')} />
        {/* Terracotta Pitched Roof */}
        <mesh position={[0, 5, -1]} rotation={[0, Math.PI / 4, 0]} castShadow>
          <coneGeometry args={[4.9, 2, 4]} />
          <meshPhysicalMaterial color="#8f3d29" roughness={0.75} />
        </mesh>
        <PaintableBox position={[0, 4.15, -1]} args={[7.4, 0.45, 3.4]} surface={roof} isActive={activeSurf === 'roof'} onClick={() => onSurfClick('roof')} />
        {/* Portico Columns & Canopy */}
        <PaintableBox position={[-1.6, 1.5, 1.5]} args={[0.4, 3, 0.4]} surface={pillars} isActive={activeSurf === 'pillars'} onClick={() => onSurfClick('pillars')} />
        <PaintableBox position={[1.6, 1.5, 1.5]} args={[0.4, 3, 0.4]} surface={pillars} isActive={activeSurf === 'pillars'} onClick={() => onSurfClick('pillars')} />
        <PaintableBox position={[0, 3.05, 1.5]} args={[4.2, 0.3, 0.7]} surface={pillars} isActive={activeSurf === 'pillars'} onClick={() => onSurfClick('pillars')} />

        <mesh position={[0, 1.25, 0.52]} castShadow>
          <boxGeometry args={[1.3, 2.5, 0.08]} />
          <meshPhysicalMaterial color="#4a2c16" roughness={0.35} clearcoat={0.4} />
        </mesh>
        <mesh position={[0, 0, 2]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <planeGeometry args={[28, 22]} />
          <meshPhysicalMaterial color="#6c804e" roughness={0.95} />
        </mesh>
        <mesh position={[0, 0.02, 3]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <planeGeometry args={[2.1, 8]} />
          <meshPhysicalMaterial color="#d2c8ba" roughness={0.85} />
        </mesh>
        <ElegantTree position={[-4.2, 0, 1.8]} scale={0.95} />
        <ElegantTree position={[4.2, 0, 1.2]} scale={1.25} />
        {!isSoftwareGl && <ContactShadows resolution={512} scale={18} blur={2} opacity={0.55} far={4} />}
        <SceneLights lightingTemp={lightingTemp} isSoftwareGl={isSoftwareGl} />
      </group>
    );
  }

  // Interior Rooms (Living, Bedroom, Study)
  const back = getSurf('back', '#f4f4f4');
  const left = getSurf('left', '#eaeaea');
  const right = getSurf('right', '#ededed');
  const ceiling = getSurf('ceiling', '#fafafa');

  return (
    <group>
      <PaintableWall position={[0, 1.5, -2]} args={[6, 3]} surface={back} isActive={activeSurf === 'back'} onClick={() => onSurfClick('back')} />
      <PaintableWall
        position={[-3, 1.5, 0]}
        rotation={[0, Math.PI / 2, 0]}
        args={[4, 3]}
        surface={left}
        isActive={activeSurf === 'left'}
        onClick={() => onSurfClick('left')}
      />
      <PaintableWall
        position={[3, 1.5, 0]}
        rotation={[0, -Math.PI / 2, 0]}
        args={[4, 3]}
        surface={right}
        isActive={activeSurf === 'right'}
        onClick={() => onSurfClick('right')}
      />
      {/* Herringbone Hardwood Floor */}
      <mesh position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[6, 4]} />
        <meshPhysicalMaterial color="#8f6845" roughness={0.36} clearcoat={0.25} />
      </mesh>
      <PaintableWall
        position={[0, 3, 0]}
        rotation={[Math.PI / 2, 0, 0]}
        args={[6, 4]}
        surface={ceiling}
        isActive={activeSurf === 'ceiling'}
        onClick={() => onSurfClick('ceiling')}
      />

      <ElegantRoomTrim />
      <DecorativeWindow isSoftwareGl={isSoftwareGl} />
      <CeilingLamp tintHex={mode.tintHex} />

      {activeRoom === 'bedroom_serene' && (
        <>
          <ElegantRug color="#ded6c5" args={[1.4, 32]} />
          <ElegantBed scale={1.1} />
          <ElegantPlant position={[-2.1, 0, -1.3]} scale={1.1} />
        </>
      )}

      {activeRoom === 'study_executive' && (
        <>
          <ElegantRug color="#e1dacd" args={[1.3, 32]} />
          <ElegantDesk position={[0, 0, -0.4]} scale={1.2} />
          <ElegantPlant position={[2.1, 0, -1.3]} scale={1.3} />
        </>
      )}

      {(activeRoom === 'living_modern' || (!activeRoom.startsWith('bedroom') && !activeRoom.startsWith('study'))) && (
        <>
          <ElegantRug color="#e5e0d3" />
          <Float speed={1} rotationIntensity={0} floatIntensity={0.08}>
            <ElegantCouch position={[-0.4, 0, -0.4]} rotation={[0, 0.18, 0]} scale={1.2} />
          </Float>
          <ElegantPlant position={[2.1, 0, -1.4]} scale={1.35} />
        </>
      )}

      {!isSoftwareGl && <ContactShadows resolution={512} scale={10} blur={2.2} opacity={0.55} far={2} />}
      <SceneLights lightingTemp={lightingTemp} isSoftwareGl={isSoftwareGl} />
    </group>
  );
}
