/**
 * Browser-Native PBR Material & Texture Synthesis Engine (Zero-AI)
 * Generates seamless Height, Tangent-Space Normal, Roughness, Sparkle maps
 * and lit 2D preview swatches for authentic Asian Paints & Berger Paints
 * wall textures and metallic/special effect finishes.
 */
import * as THREE from 'three';

export type MaterialCategory =
  | 'interior_texture'
  | 'metallic_special'
  | 'exterior_texture';

export type TextureFamilyGroup =
  | 'Stucco & Marble'
  | 'Sand & Dune'
  | 'Velvet & Vintage'
  | 'Concrete & Stone'
  | 'Metallic & Pearl'
  | 'Exterior Stone & Grit';

export type TextureBrand = 'Asian Paints' | 'Berger Paints';

export type CoatingSystemMode =
  | 'topcoat_any_color'
  | 'basecoat_plus_effect'
  | 'self_tinted_palette'
  | 'ready_stone_clear_coat';

export interface FinishMaterial {
  id: string;
  name: string;
  brand: TextureBrand;
  productSlug: string;
  subtitle: string;
  category: MaterialCategory;
  textureGroup: TextureFamilyGroup;
  brandLine: string;
  sheenLabel: string;
  // Physical shader parameters
  roughness: number;      // 0.04 mirror .. 0.96 dead flat
  metalness: number;      // 0..1
  clearcoat: number;      // 0..1
  clearcoatRoughness: number;
  iridescence: number;    // 0..1 (Pearl)
  sheen: number;          // 0..1 (Velvet)
  reliefStrength: number; // 0..2.5 normal bump strength
  tileRepeat: number;     // default UV tile frequency
  sparkleIntensity: number; // 0..1 micro-glitter flake sparkle
  patternSeed:
    | 'smooth'
    | 'stucco'
    | 'safari'
    | 'velvet'
    | 'concrete'
    | 'sandstone'
    | 'travertine'
    | 'duracast'
    | 'metallic'
    | 'pearl'
    | 'glitter'
    | 'high_gloss_pu';
  swatchGradient: string;
  previewImage?: string;
  hasStorePage?: boolean;
  coatingMode: CoatingSystemMode;
  topCoatInfo: string;
  supportsAllBrandShades?: boolean;
  desc: string;
}

/**
 * Internal baseline for plain painted walls when no texture or metallic coat is applied.
 * Intentionally excluded from FINISH_CATALOG so texture browsers strictly display
 * wall textures, metallic paints, and special effects.
 */
export const STANDARD_FLAT_FINISH: FinishMaterial = {
  id: 'standard_smooth',
  name: 'Plain Painted Wall',
  brand: 'Asian Paints',
  productSlug: 'royale-luxury-emulsion',
  subtitle: 'Clean Smooth Painted Wall',
  category: 'interior_texture',
  textureGroup: 'Stucco & Marble',
  brandLine: 'Standard Coat',
  sheenLabel: 'Plain Wall',
  roughness: 0.72,
  metalness: 0.0,
  clearcoat: 0.06,
  clearcoatRoughness: 0.6,
  iridescence: 0.0,
  sheen: 0.16,
  reliefStrength: 0.04,
  tileRepeat: 4,
  sparkleIntensity: 0,
  patternSeed: 'smooth',
  swatchGradient: 'linear-gradient(135deg, rgba(255,255,255,0.10) 0%, rgba(0,0,0,0.06) 100%)',
  coatingMode: 'self_tinted_palette',
  topCoatInfo: 'Direct emulsion paint — tintable in all brand shades; no texture top coat needed.',
  supportsAllBrandShades: true,
  desc: 'Pure wall colour without raised texture or metallic glaze.',
};

export const FINISH_CATALOG: FinishMaterial[] = [
  // =========================================================================
  // 1. INTERIOR WALL TEXTURES (Asian Paints Royale Play & Berger Silk GlamArt)
  // =========================================================================
  {
    id: 'ap_royale_play_stucco',
    name: 'Royale Play Stucco Mirror',
    brand: 'Asian Paints',
    productSlug: 'royale-play-stucco-mirror',
    subtitle: 'Lime Mineral Plaster • Mirror-Burnished Marble',
    category: 'interior_texture',
    textureGroup: 'Stucco & Marble',
    brandLine: 'Asian Paints Royale Play',
    sheenLabel: 'Stucco Mirror',
    roughness: 0.28,
    metalness: 0.04,
    clearcoat: 0.66,
    clearcoatRoughness: 0.16,
    iridescence: 0.0,
    sheen: 0.25,
    reliefStrength: 0.85,
    tileRepeat: 2.5,
    sparkleIntensity: 0,
    patternSeed: 'stucco',
    swatchGradient: 'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.42), rgba(0,0,0,0.12) 60%, rgba(255,255,255,0.16))',
    previewImage: '/textures/ap_royale_play_stucco/v-1.jpg',
    hasStorePage: true,
    coatingMode: 'self_tinted_palette',
    topCoatInfo: 'No paint top coat — 2 coats of self-tinted lime plaster burnished to a mirror polish.',
    desc: 'Slaked-lime mineral plaster burnished with a steel trowel for high-gloss mirror marble movement.',
  },
  {
    id: 'ap_royale_play_stucco_marble',
    name: 'Royale Play Stucco Marble',
    brand: 'Asian Paints',
    productSlug: 'royale-play-stucco-marble',
    subtitle: 'Polished Mineral Plaster • Veined Marble Effect',
    category: 'interior_texture',
    textureGroup: 'Stucco & Marble',
    brandLine: 'Asian Paints Royale Play',
    sheenLabel: 'Stucco Marble',
    roughness: 0.34,
    metalness: 0.03,
    clearcoat: 0.56,
    clearcoatRoughness: 0.20,
    iridescence: 0.0,
    sheen: 0.24,
    reliefStrength: 0.92,
    tileRepeat: 2.6,
    sparkleIntensity: 0,
    patternSeed: 'stucco',
    swatchGradient: 'radial-gradient(circle at 55% 40%, rgba(255,255,255,0.38), rgba(0,0,0,0.14) 64%, rgba(255,255,255,0.14))',
    previewImage: '/textures/ap_royale_play_stucco_marble/v-1.jpg',
    hasStorePage: false,
    coatingMode: 'self_tinted_palette',
    topCoatInfo: 'No paint top coat — self-tinted lime marble plaster in curated stone shades.',
    desc: 'Natural lime putty finish layered to replicate veined marble slabs and artisanal European stone walls.',
  },
  {
    id: 'ap_royale_play_marmorino',
    name: 'Royale Play Marmorino',
    brand: 'Asian Paints',
    productSlug: 'royale-play-marmorino',
    subtitle: 'Italian Lime Plaster • Classic Marble Stone Feel',
    category: 'interior_texture',
    textureGroup: 'Stucco & Marble',
    brandLine: 'Asian Paints Royale Play',
    sheenLabel: 'Marmorino',
    roughness: 0.44,
    metalness: 0.02,
    clearcoat: 0.40,
    clearcoatRoughness: 0.28,
    iridescence: 0.0,
    sheen: 0.22,
    reliefStrength: 1.08,
    tileRepeat: 2.8,
    sparkleIntensity: 0,
    patternSeed: 'stucco',
    swatchGradient: 'radial-gradient(circle at 40% 50%, rgba(255,255,255,0.32), rgba(0,0,0,0.14) 68%)',
    previewImage: '/textures/ap_royale_play_marmorino/v-1.jpg',
    hasStorePage: true,
    coatingMode: 'self_tinted_palette',
    topCoatInfo: 'No opaque top coat — 2 coats of self-tinted Italian lime plaster (optional clear wax/sealer).',
    desc: 'Authentic breathable mineral plaster creating layered travertine-and-marble depth on living room walls.',
  },
  {
    id: 'ap_royale_play_calcecruda',
    name: 'Royale Play Calcecruda',
    brand: 'Asian Paints',
    productSlug: 'royale-play-calcecruda',
    subtitle: 'Natural Lime & Clay Plaster • Artisanal Relief',
    category: 'interior_texture',
    textureGroup: 'Stucco & Marble',
    brandLine: 'Asian Paints Royale Play',
    sheenLabel: 'Calcecruda',
    roughness: 0.62,
    metalness: 0.04,
    clearcoat: 0.14,
    clearcoatRoughness: 0.45,
    iridescence: 0.0,
    sheen: 0.18,
    reliefStrength: 1.18,
    tileRepeat: 2.7,
    sparkleIntensity: 0,
    patternSeed: 'stucco',
    swatchGradient: 'radial-gradient(circle at 45% 45%, rgba(255,255,255,0.26), rgba(0,0,0,0.15) 70%)',
    previewImage: '/textures/ap_royale_play_calcecruda/v-1.jpg',
    hasStorePage: true,
    coatingMode: 'self_tinted_palette',
    topCoatInfo: 'No paint top coat — 2 coats of self-tinted natural lime and clay plaster.',
    desc: 'Microporous decorative coat crafted with lime hydrate, clay, and marbles for organic warm-toned feature walls.',
  },
  {
    id: 'bp_silk_glamart_stucco',
    name: 'Silk GlamArt Stucco',
    brand: 'Berger Paints',
    productSlug: 'silk-glamart-stucco',
    subtitle: 'Marbled Italian Stucco • Frosted & Vein Patterns',
    category: 'interior_texture',
    textureGroup: 'Stucco & Marble',
    brandLine: 'Berger Silk GlamArt',
    sheenLabel: 'GlamArt Stucco',
    roughness: 0.38,
    metalness: 0.03,
    clearcoat: 0.48,
    clearcoatRoughness: 0.25,
    iridescence: 0.0,
    sheen: 0.28,
    reliefStrength: 0.90,
    tileRepeat: 2.7,
    sparkleIntensity: 0,
    patternSeed: 'stucco',
    swatchGradient: 'radial-gradient(circle at 65% 35%, rgba(255,255,255,0.36), rgba(0,0,0,0.14) 62%, rgba(255,255,255,0.12))',
    previewImage: '/textures/bp_silk_glamart_stucco/v-1.jpg',
    hasStorePage: true,
    coatingMode: 'basecoat_plus_effect',
    topCoatInfo: 'Applied over 2 coats Silk Luxury Emulsion base in curated Berger combinations.',
    desc: 'Multi-layered Berger decorative stucco finish producing sculpted marble and crystalline patterns.',
  },
  {
    id: 'ap_royale_play_dune',
    name: 'Royale Play Dune',
    brand: 'Asian Paints',
    productSlug: 'royale-play-dune',
    subtitle: 'Swept Desert Sand • Soft Metallic Shimmer',
    category: 'interior_texture',
    textureGroup: 'Sand & Dune',
    brandLine: 'Asian Paints Royale Play',
    sheenLabel: 'Dune Texture',
    roughness: 0.54,
    metalness: 0.26,
    clearcoat: 0.12,
    clearcoatRoughness: 0.38,
    iridescence: 0.16,
    sheen: 0.52,
    reliefStrength: 1.05,
    tileRepeat: 3.0,
    sparkleIntensity: 0.22,
    patternSeed: 'safari',
    swatchGradient: 'repeating-linear-gradient(122deg, rgba(255,255,255,0.22) 0px, rgba(0,0,0,0.08) 8px, rgba(255,255,255,0.14) 16px)',
    previewImage: '/textures/ap_royale_play_dune/v-1.jpg',
    hasStorePage: true,
    coatingMode: 'basecoat_plus_effect',
    topCoatInfo: '1 coat Apcolite/Royale emulsion base coat + 2 coats Dune metallic texture (curated shades).',
    desc: 'Troweled designer wall texture inspired by wind-swept desert dunes with subtle metallic highlights.',
  },
  {
    id: 'ap_royale_play_safari',
    name: 'Royale Play Safari',
    brand: 'Asian Paints',
    productSlug: 'royale-play-safari',
    subtitle: 'Granular Desert Ridge • Dual-Tone Mineral Grain',
    category: 'interior_texture',
    textureGroup: 'Sand & Dune',
    brandLine: 'Asian Paints Royale Play',
    sheenLabel: 'Safari Texture',
    roughness: 0.60,
    metalness: 0.22,
    clearcoat: 0.08,
    clearcoatRoughness: 0.44,
    iridescence: 0.15,
    sheen: 0.45,
    reliefStrength: 1.32,
    tileRepeat: 3.6,
    sparkleIntensity: 0.24,
    patternSeed: 'safari',
    swatchGradient: 'repeating-linear-gradient(138deg, rgba(255,255,255,0.24) 0px, rgba(0,0,0,0.12) 6px, rgba(255,255,255,0.10) 13px)',
    previewImage: '/textures/ap_royale_play_safari/v-1.jpg',
    hasStorePage: true,
    coatingMode: 'basecoat_plus_effect',
    topCoatInfo: '1 coat emulsion base coat + 2 coats Safari granular metallic coat (30+ official metallic shades).',
    desc: 'Iconic water-based granular quartz topcoat creating sculpted sand streaks and rich dual-tone depth.',
  },
  {
    id: 'ap_royale_play_infinitex',
    name: 'Royale Play Infinitex',
    brand: 'Asian Paints',
    productSlug: 'royale-play-infinitex',
    subtitle: 'Textured Plaster Coat • Terra, Weaving & Lattice',
    category: 'interior_texture',
    textureGroup: 'Sand & Dune',
    brandLine: 'Asian Paints Royale Play',
    sheenLabel: 'Infinitex',
    roughness: 0.74,
    metalness: 0.04,
    clearcoat: 0.06,
    clearcoatRoughness: 0.62,
    iridescence: 0.0,
    sheen: 0.14,
    reliefStrength: 1.38,
    tileRepeat: 3.2,
    sparkleIntensity: 0,
    patternSeed: 'sandstone',
    swatchGradient: 'repeating-linear-gradient(2deg, rgba(255,255,255,0.14) 0px, rgba(0,0,0,0.14) 7px, rgba(255,255,255,0.08) 15px)',
    previewImage: '/textures/ap_royale_play_infinitex/v-1.jpg',
    hasStorePage: true,
    coatingMode: 'self_tinted_palette',
    topCoatInfo: 'Self-tinted textured finish in 42 curated shades (optional clear protective top coat).',
    desc: 'Architectural high-build interior texture combed and sculpted into Terra waves, linen ribs, and custom reliefs.',
  },
  {
    id: 'ap_royale_play_special_effects',
    name: 'Royale Play Special Effects',
    brand: 'Asian Paints',
    productSlug: 'royale-play-special-effects',
    subtitle: 'Brush, Ragging, Spatula & Combing Designer Effects',
    category: 'interior_texture',
    textureGroup: 'Velvet & Vintage',
    brandLine: 'Asian Paints Royale Play',
    sheenLabel: 'Special Effects',
    roughness: 0.48,
    metalness: 0.08,
    clearcoat: 0.22,
    clearcoatRoughness: 0.36,
    iridescence: 0.05,
    sheen: 0.32,
    reliefStrength: 0.92,
    tileRepeat: 3.0,
    sparkleIntensity: 0,
    patternSeed: 'stucco',
    swatchGradient: 'repeating-linear-gradient(45deg, rgba(255,255,255,0.18) 0px, rgba(0,0,0,0.10) 10px, rgba(255,255,255,0.12) 20px)',
    previewImage: '/textures/ap_royale_play_special_effects/v-1.jpg',
    hasStorePage: true,
    coatingMode: 'basecoat_plus_effect',
    topCoatInfo: 'Painted over 2 coats Royale Luxury Emulsion base (any colour) + 1 coat Special Effects glaze.',
    supportsAllBrandShades: true,
    desc: 'Classic Asian Paints water-based decorative medium engineered for spatula, ragging, brushing, and colour-wash patterns.',
  },
  {
    id: 'ap_royale_play_velour',
    name: 'Royale Play Velour',
    brand: 'Asian Paints',
    productSlug: 'royale-play-velour',
    subtitle: 'Silk-Velvet Decorative Finish • Damask & Mandala Motifs',
    category: 'interior_texture',
    textureGroup: 'Velvet & Vintage',
    brandLine: 'Asian Paints Royale Play',
    sheenLabel: 'Velour',
    roughness: 0.50,
    metalness: 0.16,
    clearcoat: 0.08,
    clearcoatRoughness: 0.42,
    iridescence: 0.14,
    sheen: 0.85,
    reliefStrength: 0.72,
    tileRepeat: 3.0,
    sparkleIntensity: 0.10,
    patternSeed: 'velvet',
    swatchGradient: 'radial-gradient(ellipse at 50% 40%, rgba(255,255,255,0.34), rgba(0,0,0,0.18) 74%)',
    previewImage: '/textures/ap_royale_play_velour/v-1.jpg',
    hasStorePage: true,
    coatingMode: 'basecoat_plus_effect',
    topCoatInfo: '2 coats emulsion base coat + 2 coats Royale Play Velour silk-velvet topcoat in curated shades.',
    desc: 'Silky tactile fabric-feel decorative paint delivering delicate damask sheen and directional velvet softness.',
  },
  {
    id: 'bp_glamart_velluto',
    name: 'GlamArt Italian Velluto',
    brand: 'Berger Paints',
    productSlug: 'glamart-italian-collection-velluto',
    subtitle: 'Italian Suede Velvet • Directional Light Play',
    category: 'interior_texture',
    textureGroup: 'Velvet & Vintage',
    brandLine: 'Berger GlamArt Italian',
    sheenLabel: 'Velvet Texture',
    roughness: 0.52,
    metalness: 0.14,
    clearcoat: 0.0,
    clearcoatRoughness: 0.5,
    iridescence: 0.12,
    sheen: 0.88,
    reliefStrength: 0.85,
    tileRepeat: 3.0,
    sparkleIntensity: 0.08,
    patternSeed: 'velvet',
    swatchGradient: 'radial-gradient(ellipse at 60% 35%, rgba(255,255,255,0.34), rgba(0,0,0,0.20) 75%)',
    previewImage: '/textures/bp_glamart_velluto/v-1.jpg',
    hasStorePage: true,
    coatingMode: 'basecoat_plus_effect',
    topCoatInfo: 'Applied over 2 coats Silk Luxury Emulsion base in curated Italian suede-velvet combinations.',
    desc: 'Italian suede-velvet decorative wall texture where soft brushed strokes shift tone as light moves.',
  },
  {
    id: 'bp_silk_glamart_vintage',
    name: 'Silk GlamArt Vintage',
    brand: 'Berger Paints',
    productSlug: 'silk-glamart-vintage',
    subtitle: 'Tactile Trowel Texture • Rustic Artisan Relief',
    category: 'interior_texture',
    textureGroup: 'Velvet & Vintage',
    brandLine: 'Berger Silk GlamArt',
    sheenLabel: 'Vintage Plaster',
    roughness: 0.80,
    metalness: 0.0,
    clearcoat: 0.04,
    clearcoatRoughness: 0.7,
    iridescence: 0.0,
    sheen: 0.08,
    reliefStrength: 1.40,
    tileRepeat: 3.1,
    sparkleIntensity: 0,
    patternSeed: 'sandstone',
    swatchGradient: 'repeating-linear-gradient(6deg, rgba(255,255,255,0.14) 0px, rgba(0,0,0,0.15) 9px, rgba(255,255,255,0.08) 20px)',
    previewImage: '/textures/bp_silk_glamart_vintage/v-1.jpg',
    hasStorePage: true,
    coatingMode: 'basecoat_plus_effect',
    topCoatInfo: 'Applied over 2 coats Silk Luxury Emulsion base coat using tinted Vintage trowel finish.',
    desc: 'High-build decorative wall texture sculpted with trowels and motif rollers for warm heritage character.',
  },
  {
    id: 'ap_royale_play_archi_concrete',
    name: 'Royale Play Archi Concrete',
    brand: 'Asian Paints',
    productSlug: 'royale-play-archi-concrete',
    subtitle: 'Architectural Raw Concrete • Urban Loft Texture',
    category: 'interior_texture',
    textureGroup: 'Concrete & Stone',
    brandLine: 'Asian Paints Royale Play',
    sheenLabel: 'Archi Concrete',
    roughness: 0.86,
    metalness: 0.0,
    clearcoat: 0.0,
    clearcoatRoughness: 0.9,
    iridescence: 0.0,
    sheen: 0.05,
    reliefStrength: 1.35,
    tileRepeat: 2.4,
    sparkleIntensity: 0,
    patternSeed: 'concrete',
    swatchGradient: 'linear-gradient(160deg, rgba(255,255,255,0.14) 0%, rgba(0,0,0,0.18) 55%, rgba(255,255,255,0.06) 100%)',
    previewImage: '/textures/ap_royale_play_archi_concrete/v-1.jpg',
    hasStorePage: true,
    coatingMode: 'self_tinted_palette',
    topCoatInfo: 'No paint top coat — 2 coats of self-tinted concrete plaster (optional clear Protective Coat).',
    desc: 'Mineral architectural concrete texture recreating raw shuttered cement and authentic micro-pitting.',
  },
  {
    id: 'ap_royale_play_lithos',
    name: 'Royale Play Lithos',
    brand: 'Asian Paints',
    productSlug: 'royale-play-lithos',
    subtitle: 'Natural Stone Relief • Chiseled Architectural Look',
    category: 'interior_texture',
    textureGroup: 'Concrete & Stone',
    brandLine: 'Asian Paints Royale Play',
    sheenLabel: 'Lithos Stone',
    roughness: 0.78,
    metalness: 0.0,
    clearcoat: 0.06,
    clearcoatRoughness: 0.65,
    iridescence: 0.0,
    sheen: 0.05,
    reliefStrength: 1.50,
    tileRepeat: 2.8,
    sparkleIntensity: 0,
    patternSeed: 'travertine',
    swatchGradient: 'repeating-linear-gradient(0deg, rgba(0,0,0,0.16) 0px, rgba(255,255,255,0.15) 6px, rgba(0,0,0,0.06) 18px)',
    previewImage: '/textures/ap_royale_play_lithos/v-1.jpg',
    hasStorePage: true,
    coatingMode: 'self_tinted_palette',
    topCoatInfo: 'No paint top coat — 2 coats of sculpted stone plaster in curated earthy stone & gold combinations.',
    desc: 'Real stone-inspired interior texture bringing rugged earthy solidity and sculpted mineral grooves.',
  },
  {
    id: 'ap_royale_play_antico',
    name: 'Royale Play Antico',
    brand: 'Asian Paints',
    productSlug: 'royale-play-antico',
    subtitle: 'Heritage Aged Lime • Mottled Patina Relief',
    category: 'interior_texture',
    textureGroup: 'Concrete & Stone',
    brandLine: 'Asian Paints Royale Play',
    sheenLabel: 'Antico',
    roughness: 0.72,
    metalness: 0.04,
    clearcoat: 0.08,
    clearcoatRoughness: 0.60,
    iridescence: 0.0,
    sheen: 0.10,
    reliefStrength: 1.24,
    tileRepeat: 2.8,
    sparkleIntensity: 0,
    patternSeed: 'travertine',
    swatchGradient: 'radial-gradient(circle at 35% 35%, rgba(255,255,255,0.20), rgba(0,0,0,0.16) 72%)',
    previewImage: '/textures/ap_royale_play_antico/v-1.jpg',
    hasStorePage: true,
    coatingMode: 'self_tinted_palette',
    topCoatInfo: 'No paint top coat — self-tinted antique mineral patina in curated heritage neutral shades.',
    desc: 'Authentic antique mineral finish evoking sun-weathered Tuscan limestone and heirloom wall character.',
  },
  {
    id: 'bp_silk_glamart_stones',
    name: 'Silk GlamArt Stones & Tones',
    brand: 'Berger Paints',
    productSlug: 'silk-glamart-stones-tones',
    subtitle: 'Mineral Stone Finish • Textured Feature Walls',
    category: 'interior_texture',
    textureGroup: 'Concrete & Stone',
    brandLine: 'Berger Silk GlamArt',
    sheenLabel: 'Stones & Tones',
    roughness: 0.76,
    metalness: 0.0,
    clearcoat: 0.05,
    clearcoatRoughness: 0.7,
    iridescence: 0.0,
    sheen: 0.06,
    reliefStrength: 1.42,
    tileRepeat: 3.0,
    sparkleIntensity: 0,
    patternSeed: 'sandstone',
    swatchGradient: 'repeating-linear-gradient(12deg, rgba(0,0,0,0.12) 0px, rgba(255,255,255,0.14) 8px, rgba(0,0,0,0.06) 18px)',
    previewImage: '/textures/bp_silk_glamart_stones/v-1.jpg',
    hasStorePage: true,
    coatingMode: 'basecoat_plus_effect',
    topCoatInfo: 'Applied over 2 coats Silk Luxury Emulsion base with quartz-marble top finish (curated shades).',
    desc: 'Layered natural stone decorative coat designed for rich tactile feature walls in living rooms and foyers.',
  },

  // =========================================================================
  // 2. METALLIC, PEARLESCENT & PATINA FINISHES (Asian Paints & Berger Paints)
  // =========================================================================
  {
    id: 'ap_nilaya_pearlescent',
    name: 'Nilaya Arc Pearlescent',
    brand: 'Asian Paints',
    productSlug: 'nilaya-arc-pearlescent',
    subtitle: 'Smooth Limestone Paint • Soft Pearlescent Sheen',
    category: 'metallic_special',
    textureGroup: 'Metallic & Pearl',
    brandLine: 'Asian Paints Nilaya Arc',
    sheenLabel: 'Smooth Pearlescent',
    roughness: 0.28,
    metalness: 0.22,
    clearcoat: 0.50,
    clearcoatRoughness: 0.18,
    iridescence: 0.88,
    sheen: 0.65,
    reliefStrength: 0.03,
    tileRepeat: 2.5,
    sparkleIntensity: 0.14,
    patternSeed: 'pearl',
    swatchGradient: 'linear-gradient(135deg, rgba(255,235,245,0.48) 0%, rgba(215,245,255,0.34) 50%, rgba(255,244,210,0.45) 100%)',
    previewImage: '/textures/ap_nilaya_pearlescent/v-1.jpg',
    hasStorePage: true,
    coatingMode: 'self_tinted_palette',
    topCoatInfo: 'No paint top coat — 2 coats over Royale Wall Base Coat; tintable in 100+ curated Nilaya pearlescent shades.',
    desc: 'Smooth organic mineral limestone paint with a silky mother-of-pearl sheen (no rough grit or heavy texture).',
  },
  {
    id: 'ap_royale_play_metallics',
    name: 'Royale Play Metallics',
    brand: 'Asian Paints',
    productSlug: 'royale-play-metallics',
    subtitle: 'Metallic Special Effect • Combed, Ragged & Brushed',
    category: 'metallic_special',
    textureGroup: 'Metallic & Pearl',
    brandLine: 'Asian Paints Royale Play',
    sheenLabel: 'Metallic Effect',
    roughness: 0.26,
    metalness: 0.78,
    clearcoat: 0.45,
    clearcoatRoughness: 0.25,
    iridescence: 0.0,
    sheen: 0.25,
    reliefStrength: 0.65,
    tileRepeat: 3.5,
    sparkleIntensity: 0.35,
    patternSeed: 'metallic',
    swatchGradient: 'linear-gradient(115deg, rgba(255,255,255,0.52) 0%, rgba(255,255,255,0.12) 38%, rgba(0,0,0,0.24) 68%, rgba(255,255,255,0.42) 100%)',
    previewImage: '/textures/ap_royale_play_metallics/v-1.jpg',
    hasStorePage: true,
    coatingMode: 'basecoat_plus_effect',
    topCoatInfo: '2 coats Royale Luxury Emulsion base + 1 coat Royale Play Metallics (20+ Gold, Silver & Copper shades).',
    desc: 'Water-based metallic pigment finish catching indoor light in brushed, combed, or patina effects.',
  },
  {
    id: 'ap_royale_play_fuso',
    name: 'Royale Play Metallo Fuso',
    brand: 'Asian Paints',
    productSlug: 'royale-play-metallo-fuso',
    subtitle: 'Molten Liquid Metal • Burnished Bronze & Ripple',
    category: 'metallic_special',
    textureGroup: 'Metallic & Pearl',
    brandLine: 'Asian Paints Royale Play',
    sheenLabel: 'Metallo Fuso',
    roughness: 0.22,
    metalness: 0.86,
    clearcoat: 0.54,
    clearcoatRoughness: 0.20,
    iridescence: 0.12,
    sheen: 0.30,
    reliefStrength: 0.82,
    tileRepeat: 3.0,
    sparkleIntensity: 0.32,
    patternSeed: 'metallic',
    swatchGradient: 'linear-gradient(125deg, rgba(255,220,170,0.48) 0%, rgba(90,65,45,0.35) 55%, rgba(255,235,195,0.42) 100%)',
    previewImage: '/textures/ap_royale_play_fuso/v-1.jpg',
    hasStorePage: false,
    coatingMode: 'self_tinted_palette',
    topCoatInfo: 'No paint top coat — self-tinted molten metallic plaster in curated bronze, brass & pewter tones.',
    desc: 'Liquid-metal designer finish producing sculptural bronze ripples, molten weaves, and high-contrast metallic sheen.',
  },
  {
    id: 'ap_royale_play_ironic',
    name: 'Royale Play Ironic',
    brand: 'Asian Paints',
    productSlug: 'royale-play-ironic',
    subtitle: 'Oxidized Rust & Patina • Industrial Metallic Paint',
    category: 'metallic_special',
    textureGroup: 'Metallic & Pearl',
    brandLine: 'Asian Paints Royale Play',
    sheenLabel: 'Ironic Rust',
    roughness: 0.58,
    metalness: 0.52,
    clearcoat: 0.14,
    clearcoatRoughness: 0.45,
    iridescence: 0.08,
    sheen: 0.15,
    reliefStrength: 1.15,
    tileRepeat: 2.9,
    sparkleIntensity: 0.18,
    patternSeed: 'concrete',
    swatchGradient: 'linear-gradient(145deg, rgba(190,90,40,0.48) 0%, rgba(45,48,52,0.52) 60%, rgba(165,78,35,0.40) 100%)',
    previewImage: '/textures/ap_royale_play_ironic/v-1.jpg',
    hasStorePage: true,
    coatingMode: 'ready_stone_clear_coat',
    topCoatInfo: 'Fixed iron-rust finish — Ironic Black Base + Oxidizing Liquid (cannot be painted in solid colours).',
    desc: 'Genuine metallic iron-oxide decorative finish recreating natural Corten rust, copper patina, and weathered industrial charm.',
  },
  {
    id: 'bp_glamart_metallica',
    name: 'Silk GlamArt Metallica',
    brand: 'Berger Paints',
    productSlug: 'silk-glamart-metallica',
    subtitle: 'Metallic Designer Medium • High-Lustre Accents',
    category: 'metallic_special',
    textureGroup: 'Metallic & Pearl',
    brandLine: 'Berger Silk GlamArt',
    sheenLabel: 'GlamArt Metallic',
    roughness: 0.24,
    metalness: 0.80,
    clearcoat: 0.50,
    clearcoatRoughness: 0.22,
    iridescence: 0.0,
    sheen: 0.28,
    reliefStrength: 0.72,
    tileRepeat: 3.4,
    sparkleIntensity: 0.38,
    patternSeed: 'metallic',
    swatchGradient: 'linear-gradient(130deg, rgba(255,255,255,0.55) 0%, rgba(255,255,255,0.10) 42%, rgba(0,0,0,0.22) 72%, rgba(255,255,255,0.45) 100%)',
    previewImage: '/textures/bp_glamart_metallica/v-1.jpg',
    hasStorePage: true,
    coatingMode: 'basecoat_plus_effect',
    topCoatInfo: 'Painted over 2 coats Silk Luxury Emulsion base (any Berger shade) + Gold/Silver Metallica glaze.',
    supportsAllBrandShades: true,
    desc: 'Slow-drying metallic special-effect glaze creating shimmering foil strokes, veins, and geometric designs.',
  },
  {
    id: 'bp_silk_metallics',
    name: 'Silk Metallics',
    brand: 'Berger Paints',
    productSlug: 'silk-metallics',
    subtitle: 'Pure Metallic Wall Coat • Smooth Lustre Finish',
    category: 'metallic_special',
    textureGroup: 'Metallic & Pearl',
    brandLine: 'Berger Silk',
    sheenLabel: 'Silk Metallic',
    roughness: 0.22,
    metalness: 0.74,
    clearcoat: 0.42,
    clearcoatRoughness: 0.24,
    iridescence: 0.08,
    sheen: 0.35,
    reliefStrength: 0.48,
    tileRepeat: 3.2,
    sparkleIntensity: 0.28,
    patternSeed: 'metallic',
    swatchGradient: 'linear-gradient(125deg, rgba(255,255,255,0.46) 0%, rgba(0,0,0,0.16) 50%, rgba(255,255,255,0.38) 100%)',
    previewImage: '/textures/bp_silk_metallics/v-1.jpg',
    hasStorePage: true,
    coatingMode: 'self_tinted_palette',
    topCoatInfo: 'Direct acrylic metallic paint (Gold, Silver & custom-tinted Berger metallic shades; no top coat).',
    desc: 'Ready-to-roll smooth metallic finish offering bold luminous reflections on interior walls and trims.',
  },
  {
    id: 'bp_florentina_glitteratti',
    name: 'Florentina Glitteratti',
    brand: 'Berger Paints',
    productSlug: 'florentina-glitteratti',
    subtitle: 'Sparkling Mica Mineral Coat • Shimmer Texture',
    category: 'metallic_special',
    textureGroup: 'Metallic & Pearl',
    brandLine: 'Berger Florentina',
    sheenLabel: 'Glitteratti',
    roughness: 0.28,
    metalness: 0.42,
    clearcoat: 0.62,
    clearcoatRoughness: 0.16,
    iridescence: 0.30,
    sheen: 0.30,
    reliefStrength: 0.58,
    tileRepeat: 4.5,
    sparkleIntensity: 0.95,
    patternSeed: 'glitter',
    swatchGradient: 'radial-gradient(circle at 25% 30%, #ffffff 0%, transparent 18%), radial-gradient(circle at 70% 65%, #fff5d6 0%, transparent 15%), linear-gradient(135deg, rgba(255,255,255,0.22), rgba(0,0,0,0.18))',
    previewImage: '/textures/bp_florentina_glitteratti/v-1.jpg',
    hasStorePage: true,
    coatingMode: 'ready_stone_clear_coat',
    topCoatInfo: 'Clear coat only — finish with 2 coats Solitaire Acrylic Clear-Gloss over fixed mica-stone shades.',
    desc: 'Decorative mineral texture embedded with sparkling mica flakes that catch bright sunlight and evening lights.',
  },
  {
    id: 'bp_ruff_tuff_pearl',
    name: 'Ruff & Tuff Pearl',
    brand: 'Berger Paints',
    productSlug: 'ruff-tuff-pearl',
    subtitle: 'Pearlescent Exterior Texture • Sunlit Shimmer',
    category: 'metallic_special',
    textureGroup: 'Metallic & Pearl',
    brandLine: 'Berger Ruff & Tuff',
    sheenLabel: 'Pearl Texture',
    roughness: 0.42,
    metalness: 0.24,
    clearcoat: 0.36,
    clearcoatRoughness: 0.30,
    iridescence: 0.78,
    sheen: 0.50,
    reliefStrength: 0.95,
    tileRepeat: 3.5,
    sparkleIntensity: 0.22,
    patternSeed: 'pearl',
    swatchGradient: 'linear-gradient(135deg, rgba(255,242,230,0.46) 0%, rgba(220,235,255,0.30) 52%, rgba(255,246,216,0.40) 100%)',
    previewImage: '/textures/bp_ruff_tuff_pearl/v-1.jpg',
    hasStorePage: true,
    coatingMode: 'topcoat_any_color',
    topCoatInfo: 'Top Coat Required — white bubble spray texture finished with 2 coats WeatherCoat Exterior Emulsion (any Berger shade).',
    supportsAllBrandShades: true,
    desc: 'Exterior mineral texture finish blending heavy weather protection with subtle pearlescent reflection.',
  },

  // =========================================================================
  // 3. EXTERIOR TEXTURES & STONE FINISHES (Apex Duracast, Createx, Allura & Berger)
  // =========================================================================
  {
    id: 'ap_duracast_finetex',
    name: 'Apex Duracast FineTex',
    brand: 'Asian Paints',
    productSlug: 'apex-duracast-fine-tex',
    subtitle: 'Fine Acrylic Exterior Texture • Roller Stipple',
    category: 'exterior_texture',
    textureGroup: 'Exterior Stone & Grit',
    brandLine: 'Asian Paints Apex Duracast',
    sheenLabel: 'FineTex',
    roughness: 0.90,
    metalness: 0.0,
    clearcoat: 0.0,
    clearcoatRoughness: 0.9,
    iridescence: 0.0,
    sheen: 0.0,
    reliefStrength: 1.45,
    tileRepeat: 4.4,
    sparkleIntensity: 0,
    patternSeed: 'duracast',
    swatchGradient: 'radial-gradient(circle, rgba(255,255,255,0.18) 1px, rgba(0,0,0,0.22) 2px)',
    previewImage: '/textures/ap_duracast_finetex/v-1.jpg',
    hasStorePage: true,
    coatingMode: 'topcoat_any_color',
    topCoatInfo: 'Top Coat Required — 1 coat FineTex base painted over with 2 coats Apex Ultima / Exterior Emulsion (all Asian Paints shades apply).',
    supportsAllBrandShades: true,
    desc: 'Roller-applied silica exterior texture that conceals masonry waves and bridges fine hairline cracks.',
  },
  {
    id: 'ap_duracast_pebbletex',
    name: 'Apex Duracast PebbleTex',
    brand: 'Asian Paints',
    productSlug: 'apex-duracast-pebble-tex',
    subtitle: 'Pebble Aggregate Exterior • Bubble & Granular Texture',
    category: 'exterior_texture',
    textureGroup: 'Exterior Stone & Grit',
    brandLine: 'Asian Paints Apex Duracast',
    sheenLabel: 'PebbleTex',
    roughness: 0.92,
    metalness: 0.0,
    clearcoat: 0.0,
    clearcoatRoughness: 0.92,
    iridescence: 0.0,
    sheen: 0.0,
    reliefStrength: 1.72,
    tileRepeat: 4.2,
    sparkleIntensity: 0,
    patternSeed: 'duracast',
    swatchGradient: 'radial-gradient(circle, rgba(255,255,255,0.22) 2px, rgba(0,0,0,0.24) 4px)',
    previewImage: '/textures/ap_duracast_pebbletex/v-1.jpg',
    hasStorePage: true,
    coatingMode: 'topcoat_any_color',
    topCoatInfo: 'Top Coat Required — 1 coat PebbleTex base painted over with 2 coats Apex Ultima / Exterior Emulsion (all Asian Paints shades apply).',
    supportsAllBrandShades: true,
    desc: 'High-build natural pebble aggregate exterior coating creating rugged bubble-grain relief with extreme crack-bridging.',
  },
  {
    id: 'ap_duracast_dholpurtex',
    name: 'Apex Duracast DholpurTex',
    brand: 'Asian Paints',
    productSlug: 'apex-duracast-dholpur-tex',
    subtitle: 'Dholpur Stone Relief • Carved Exterior Cladding',
    category: 'exterior_texture',
    textureGroup: 'Exterior Stone & Grit',
    brandLine: 'Asian Paints Apex Duracast',
    sheenLabel: 'DholpurTex',
    roughness: 0.84,
    metalness: 0.0,
    clearcoat: 0.04,
    clearcoatRoughness: 0.72,
    iridescence: 0.0,
    sheen: 0.0,
    reliefStrength: 1.80,
    tileRepeat: 2.7,
    sparkleIntensity: 0,
    patternSeed: 'travertine',
    swatchGradient: 'repeating-linear-gradient(0deg, rgba(0,0,0,0.18) 0px, rgba(255,255,255,0.14) 5px, rgba(0,0,0,0.08) 16px)',
    previewImage: '/textures/ap_duracast_dholpurtex/v-1.jpg',
    hasStorePage: true,
    coatingMode: 'topcoat_any_color',
    topCoatInfo: 'Top Coat Required — 1 coat DholpurTex base painted over with 2 coats Apex Ultima / Exterior Emulsion (all Asian Paints shades apply).',
    supportsAllBrandShades: true,
    desc: 'Acrylic-modified exterior texture recreating dressed Dholpur stone masonry with crisp carved lines.',
  },
  {
    id: 'ap_duracast_swirltex',
    name: 'Apex Duracast SwirlTex',
    brand: 'Asian Paints',
    productSlug: 'apex-duracast-swirl-tex',
    subtitle: 'Trowel-Engraved Swirl • High-Build Exterior',
    category: 'exterior_texture',
    textureGroup: 'Exterior Stone & Grit',
    brandLine: 'Asian Paints Apex Duracast',
    sheenLabel: 'SwirlTex',
    roughness: 0.88,
    metalness: 0.0,
    clearcoat: 0.0,
    clearcoatRoughness: 0.85,
    iridescence: 0.0,
    sheen: 0.0,
    reliefStrength: 1.70,
    tileRepeat: 3.3,
    sparkleIntensity: 0,
    patternSeed: 'stucco',
    swatchGradient: 'radial-gradient(circle at 45% 45%, rgba(255,255,255,0.22), rgba(0,0,0,0.20) 65%)',
    previewImage: '/textures/ap_duracast_swirltex/v-1.jpg',
    hasStorePage: true,
    coatingMode: 'topcoat_any_color',
    topCoatInfo: 'Top Coat Required — 1 coat SwirlTex base painted over with 2 coats Apex Ultima / Exterior Emulsion (all Asian Paints shades apply).',
    supportsAllBrandShades: true,
    desc: 'Heavy exterior silica texture finished with a trowel into circular swirls or directional scratch grooves.',
  },
  {
    id: 'ap_duracast_crosstex',
    name: 'Apex Duracast CrossTex',
    brand: 'Asian Paints',
    productSlug: 'apex-duracast-cross-tex',
    subtitle: 'Cross-Comb Groove Texture • Architectural Exterior',
    category: 'exterior_texture',
    textureGroup: 'Exterior Stone & Grit',
    brandLine: 'Asian Paints Apex Duracast',
    sheenLabel: 'CrossTex',
    roughness: 0.89,
    metalness: 0.0,
    clearcoat: 0.0,
    clearcoatRoughness: 0.88,
    iridescence: 0.0,
    sheen: 0.0,
    reliefStrength: 1.78,
    tileRepeat: 3.5,
    sparkleIntensity: 0,
    patternSeed: 'sandstone',
    swatchGradient: 'repeating-linear-gradient(135deg, rgba(255,255,255,0.16) 0px, rgba(0,0,0,0.20) 6px, rgba(255,255,255,0.10) 14px)',
    previewImage: '/textures/ap_duracast_crosstex/v-1.jpg',
    hasStorePage: true,
    coatingMode: 'topcoat_any_color',
    topCoatInfo: 'Top Coat Required — 1 coat CrossTex base painted over with 2 coats Apex Ultima / Exterior Emulsion (all Asian Paints shades apply).',
    supportsAllBrandShades: true,
    desc: 'Quartz-enriched exterior scratch plaster combed diagonally or criss-crossed for crisp geometric facade shadows.',
  },
  {
    id: 'ap_duracast_roughtex',
    name: 'Apex Duracast RoughTex',
    brand: 'Asian Paints',
    productSlug: 'apex-duracast-rough-tex',
    subtitle: 'Coarse Exterior Plaster • Monsoon & Impact Guard',
    category: 'exterior_texture',
    textureGroup: 'Exterior Stone & Grit',
    brandLine: 'Asian Paints Apex Duracast',
    sheenLabel: 'RoughTex',
    roughness: 0.93,
    metalness: 0.0,
    clearcoat: 0.0,
    clearcoatRoughness: 0.92,
    iridescence: 0.0,
    sheen: 0.0,
    reliefStrength: 1.88,
    tileRepeat: 4.5,
    sparkleIntensity: 0,
    patternSeed: 'duracast',
    swatchGradient: 'repeating-linear-gradient(45deg, rgba(0,0,0,0.18) 0px, rgba(255,255,255,0.16) 5px, rgba(0,0,0,0.12) 12px)',
    previewImage: '/textures/ap_duracast_roughtex/v-1.jpg',
    hasStorePage: true,
    coatingMode: 'topcoat_any_color',
    topCoatInfo: 'Top Coat Required — 1 coat RoughTex base painted over with 2 coats Apex Ultima / Exterior Emulsion (all Asian Paints shades apply).',
    supportsAllBrandShades: true,
    desc: 'High-strength coarse mineral aggregate exterior texture built for harsh monsoon facades and boundary walls.',
  },
  {
    id: 'ap_apex_createx',
    name: 'Apex Createx',
    brand: 'Asian Paints',
    productSlug: 'apex-createx-roller-finish',
    subtitle: 'Designer Exterior Patterns • Roller, Dholpur & Scratch',
    category: 'exterior_texture',
    textureGroup: 'Exterior Stone & Grit',
    brandLine: 'Asian Paints Apex Createx',
    sheenLabel: 'Createx',
    roughness: 0.87,
    metalness: 0.0,
    clearcoat: 0.02,
    clearcoatRoughness: 0.82,
    iridescence: 0.0,
    sheen: 0.0,
    reliefStrength: 1.65,
    tileRepeat: 3.4,
    sparkleIntensity: 0,
    patternSeed: 'sandstone',
    swatchGradient: 'repeating-linear-gradient(0deg, rgba(255,255,255,0.14) 0px, rgba(0,0,0,0.18) 5px, rgba(255,255,255,0.08) 12px)',
    previewImage: '/textures/ap_apex_createx/v-1.jpg',
    hasStorePage: true,
    coatingMode: 'topcoat_any_color',
    topCoatInfo: 'Top Coat Required — 1 coat Apex Createx base painted over with 2 coats Apex Ultima / Exterior Emulsion (all Asian Paints shades apply).',
    supportsAllBrandShades: true,
    desc: 'Acrylic polymer-modified exterior texture offering architectural wave grooves, scratch lines, and dressed elevation patterns.',
  },
  {
    id: 'ap_ultima_allura',
    name: 'Ultima Allura Torino & Venezio',
    brand: 'Asian Paints',
    productSlug: 'ultima-allura-torino',
    subtitle: 'Luxury Italian Exterior Stones • Torino, Venezio & Graniza',
    category: 'exterior_texture',
    textureGroup: 'Exterior Stone & Grit',
    brandLine: 'Asian Paints Ultima Allura',
    sheenLabel: 'Ultima Allura',
    roughness: 0.82,
    metalness: 0.02,
    clearcoat: 0.08,
    clearcoatRoughness: 0.68,
    iridescence: 0.0,
    sheen: 0.04,
    reliefStrength: 1.82,
    tileRepeat: 2.8,
    sparkleIntensity: 0.06,
    patternSeed: 'travertine',
    swatchGradient: 'repeating-linear-gradient(0deg, rgba(0,0,0,0.16) 0px, rgba(255,255,255,0.14) 6px, rgba(0,0,0,0.08) 18px)',
    previewImage: '/textures/ap_ultima_allura/v-1.jpg',
    hasStorePage: true,
    coatingMode: 'topcoat_any_color',
    topCoatInfo: 'Top Coat Required — 1-2 coats Ultima Allura base painted over with 2 coats Apex Ultima Exterior Emulsion (all Asian Paints shades apply).',
    supportsAllBrandShades: true,
    desc: 'Ultra-durable Italian stone facade system creating Torino brickstone, Venezio trowel finish, and natural Graniza stone elevations.',
  },
  {
    id: 'bp_florentina_sandstone',
    name: 'Florentina Sandstone',
    brand: 'Berger Paints',
    productSlug: 'florentina-sandstone',
    subtitle: 'Dressed Sandstone Elevation • UV Exterior Texture',
    category: 'exterior_texture',
    textureGroup: 'Exterior Stone & Grit',
    brandLine: 'Berger WeatherCoat Florentina',
    sheenLabel: 'Sandstone',
    roughness: 0.88,
    metalness: 0.0,
    clearcoat: 0.0,
    clearcoatRoughness: 0.85,
    iridescence: 0.0,
    sheen: 0.0,
    reliefStrength: 1.55,
    tileRepeat: 3.5,
    sparkleIntensity: 0,
    patternSeed: 'sandstone',
    swatchGradient: 'repeating-linear-gradient(4deg, rgba(255,255,255,0.12) 0px, rgba(0,0,0,0.14) 10px, rgba(255,255,255,0.08) 22px)',
    previewImage: '/textures/bp_florentina_sandstone/v-1.jpg',
    hasStorePage: true,
    coatingMode: 'ready_stone_clear_coat',
    topCoatInfo: 'Fixed natural granite/sandstone stone shades (12 ready multi-colour combinations; optional clear protective coat).',
    desc: 'Berger exterior sandstone finish engineered for villa elevations and durable rain-resistant facades.',
  },
  {
    id: 'bp_solitaire_stone',
    name: 'Solitaire Stone',
    brand: 'Berger Paints',
    productSlug: 'solitaire-stone',
    subtitle: 'Granite & Natural Stone Coat • High-Build Exterior',
    category: 'exterior_texture',
    textureGroup: 'Exterior Stone & Grit',
    brandLine: 'Berger Solitaire',
    sheenLabel: 'Solitaire Stone',
    roughness: 0.85,
    metalness: 0.0,
    clearcoat: 0.02,
    clearcoatRoughness: 0.8,
    iridescence: 0.0,
    sheen: 0.0,
    reliefStrength: 1.68,
    tileRepeat: 3.2,
    sparkleIntensity: 0.08,
    patternSeed: 'concrete',
    swatchGradient: 'radial-gradient(circle, rgba(255,255,255,0.16) 1px, rgba(0,0,0,0.20) 3px)',
    previewImage: '/textures/bp_solitaire_stone/v-1.jpg',
    hasStorePage: true,
    coatingMode: 'ready_stone_clear_coat',
    topCoatInfo: 'Clear coat only — finish with 2 coats Solitaire Clear Coat over fixed natural stone shades (Black Magic, Brown, Coffee, Sable, Warm).',
    desc: 'Berger decorative natural stone coating giving exterior columns and boundary walls a solid masonry finish.',
  },
  {
    id: 'bp_ruff_tuff_scratch',
    name: 'Ruff & Tuff Scratch',
    brand: 'Berger Paints',
    productSlug: 'ruff-tuff-scratch',
    subtitle: 'Coarse Scratch Coat • Coastal Weather Shield',
    category: 'exterior_texture',
    textureGroup: 'Exterior Stone & Grit',
    brandLine: 'Berger Ruff & Tuff',
    sheenLabel: 'Scratch Coat',
    roughness: 0.94,
    metalness: 0.0,
    clearcoat: 0.0,
    clearcoatRoughness: 0.92,
    iridescence: 0.0,
    sheen: 0.0,
    reliefStrength: 1.92,
    tileRepeat: 4.6,
    sparkleIntensity: 0,
    patternSeed: 'duracast',
    swatchGradient: 'radial-gradient(circle, rgba(255,255,255,0.20) 1px, rgba(0,0,0,0.24) 2px)',
    previewImage: '/textures/bp_ruff_tuff_scratch/v-1.jpg',
    hasStorePage: true,
    coatingMode: 'topcoat_any_color',
    topCoatInfo: 'Top Coat Required — 1 coat Ruff & Tuff Scratch base painted over with 2 coats WeatherCoat Exterior Emulsion (all Berger shades apply).',
    supportsAllBrandShades: true,
    desc: 'High-build coarse quartz aggregate plaster hiding uneven surfaces and protecting against tropical weather.',
  },
];

export const LEGACY_FINISH_ID_MAP: Record<string, string> = {
  // Plain wall fallbacks
  standard_smooth: 'standard_smooth',
  dead_matt: 'standard_smooth',
  soft_silk: 'standard_smooth',
  satin_enamel: 'standard_smooth',
  ap_royale_matt: 'standard_smooth',
  ap_royale_shyne: 'standard_smooth',
  ap_royale_glitz: 'standard_smooth',
  bp_silk_glamor_matt: 'standard_smooth',
  bp_silk_glamor_soft_sheen: 'standard_smooth',
  bp_silk_glamor_high_sheen: 'standard_smooth',
  fx_high_gloss_pu: 'standard_smooth',
  // Legacy textures -> Real Asian Paints / Berger Paints IDs
  venetian_stucco: 'ap_royale_play_stucco',
  safari_dune: 'ap_royale_play_dune',
  royal_velvet: 'bp_glamart_velluto',
  exposed_concrete: 'ap_royale_play_archi_concrete',
  ext_sandstone: 'bp_florentina_sandstone',
  ext_travertine: 'ap_duracast_dholpurtex',
  ext_duracast_grit: 'ap_duracast_finetex',
  fx_metallic: 'ap_royale_play_metallics',
  fx_pearl: 'ap_nilaya_pearlescent',
  fx_glitter: 'bp_florentina_glitteratti',
};

// Deterministic hash & seamless 2D value noise for repeating PBR tile generation
function hash2(ix: number, iy: number, period: number, seed: number): number {
  const x = ((ix % period) + period) % period;
  const y = ((iy % period) + period) % period;
  let n = x * 374761393 + y * 668265263 + seed * 1442695041;
  n = (n ^ (n >> 13)) * 1274126177;
  return ((n ^ (n >> 16)) >>> 0) / 4294967295;
}

function seamlessNoise(u: number, v: number, freq: number, seed: number): number {
  const x = u * freq;
  const y = v * freq;
  const x0 = Math.floor(x);
  const y0 = Math.floor(y);
  const tx = x - x0;
  const ty = y - y0;
  const sx = tx * tx * (3 - 2 * tx);
  const sy = ty * ty * (3 - 2 * ty);

  const a = hash2(x0, y0, freq, seed);
  const b = hash2(x0 + 1, y0, freq, seed);
  const c = hash2(x0, y0 + 1, freq, seed);
  const d = hash2(x0 + 1, y0 + 1, freq, seed);

  const i1 = a + (b - a) * sx;
  const i2 = c + (d - c) * sx;
  return i1 + (i2 - i1) * sy;
}

function fbmTileable(u: number, v: number, baseFreq: number, octaves: number, seed: number): number {
  let val = 0;
  let amp = 0.5;
  let norm = 0;
  let freq = baseFreq;
  for (let o = 0; o < octaves; o++) {
    val += amp * seamlessNoise(u, v, freq, seed + o * 31);
    norm += amp;
    amp *= 0.5;
    freq *= 2;
  }
  return val / norm;
}

export interface GeneratedPBRPack {
  size: number;
  heightData: Float32Array;
  normalPixels: Uint8ClampedArray;    // RGB Tangent-space normal
  roughnessPixels: Uint8ClampedArray; // R=height, G=roughness, B=sparkle
  normalCanvas: HTMLCanvasElement;
  roughnessCanvas: HTMLCanvasElement;
}

const pbrPackCache = new Map<string, GeneratedPBRPack>();

export function getOrGeneratePBRPack(patternSeed: FinishMaterial['patternSeed'], size = 256): GeneratedPBRPack {
  const cacheKey = `${patternSeed}_${size}`;
  const existing = pbrPackCache.get(cacheKey);
  if (existing) return existing;

  const heightData = new Float32Array(size * size);
  const sparkleMask = new Float32Array(size * size);

  for (let y = 0; y < size; y++) {
    const v = y / size;
    for (let x = 0; x < size; x++) {
      const u = x / size;
      const idx = y * size + x;
      let h = 0.5;

      switch (patternSeed) {
        case 'stucco': {
          const warpX = fbmTileable(u, v, 4, 3, 11) * 0.25;
          const warpY = fbmTileable(u + 0.3, v + 0.7, 4, 3, 17) * 0.25;
          const swirl = fbmTileable(u + warpX, v + warpY, 5, 4, 23);
          const ridge = Math.abs(swirl - 0.5) * 2.0;
          h = 0.72 * (1 - ridge) + 0.28 * fbmTileable(u, v, 14, 2, 29);
          break;
        }
        case 'safari': {
          const angleU = u * 0.8 + v * 0.6;
          const wave = Math.sin(angleU * Math.PI * 10 + fbmTileable(u, v, 4, 3, 41) * 4.5) * 0.5 + 0.5;
          const grit = seamlessNoise(u, v, 64, 43);
          h = wave * 0.62 + grit * 0.38;
          sparkleMask[idx] = grit > 0.88 ? (grit - 0.88) / 0.12 : 0;
          break;
        }
        case 'velvet': {
          const brush = fbmTileable(u * 0.5 + v * 0.5, v, 8, 3, 53);
          const sheenNap = fbmTileable(u, v, 20, 2, 59);
          h = brush * 0.7 + sheenNap * 0.3;
          break;
        }
        case 'concrete': {
          const macro = fbmTileable(u, v, 4, 4, 71);
          const grain = fbmTileable(u, v, 24, 3, 73);
          const pits = seamlessNoise(u, v, 48, 79);
          h = macro * 0.55 + grain * 0.32 - (pits < 0.14 ? 0.35 : 0);
          break;
        }
        case 'sandstone': {
          const strata = fbmTileable(u * 0.35, v * 1.4, 8, 4, 83);
          const sand = fbmTileable(u, v, 40, 2, 89);
          h = strata * 0.55 + sand * 0.45;
          break;
        }
        case 'travertine': {
          const band = fbmTileable(u * 0.25, v * 2.5, 6, 4, 97);
          const fissureRaw = seamlessNoise(u, v * 4, 16, 101);
          const fissure = fissureRaw < 0.22 ? fissureRaw * 1.8 : 0.75;
          h = band * 0.5 + fissure * 0.5;
          break;
        }
        case 'duracast': {
          const coarse = seamlessNoise(u, v, 48, 107);
          const fine = seamlessNoise(u, v, 96, 113);
          const roll = fbmTileable(u, v, 12, 3, 127);
          h = coarse * 0.45 + fine * 0.30 + roll * 0.25;
          break;
        }
        case 'metallic': {
          const streak = fbmTileable(u, v * 0.15, 24, 3, 131);
          const flake = seamlessNoise(u, v, 64, 137);
          h = streak * 0.72 + flake * 0.28;
          sparkleMask[idx] = flake > 0.85 ? (flake - 0.85) / 0.15 : 0;
          break;
        }
        case 'pearl': {
          const wave = fbmTileable(u, v, 5, 3, 149);
          h = 0.5 + (wave - 0.5) * 0.65;
          sparkleMask[idx] = seamlessNoise(u, v, 56, 151) > 0.90 ? 0.8 : 0;
          break;
        }
        case 'glitter': {
          const fleck = seamlessNoise(u, v, 72, 163);
          const base = fbmTileable(u, v, 8, 2, 167);
          h = base * 0.4 + fleck * 0.6;
          sparkleMask[idx] = fleck > 0.86 ? (fleck - 0.86) / 0.14 : 0;
          break;
        }
        case 'high_gloss_pu': {
          h = 0.5 + (fbmTileable(u, v, 4, 2, 173) - 0.5) * 0.05;
          break;
        }
        default: {
          h = 0.5 + (seamlessNoise(u, v, 32, 181) - 0.5) * 0.12;
          break;
        }
      }

      heightData[idx] = Math.max(0, Math.min(1, h));
    }
  }

  const normalPixels = new Uint8ClampedArray(size * size * 4);
  const roughnessPixels = new Uint8ClampedArray(size * size * 4);
  const bumpScale = 3.2;

  for (let y = 0; y < size; y++) {
    const ym1 = (y - 1 + size) % size;
    const yp1 = (y + 1) % size;
    for (let x = 0; x < size; x++) {
      const xm1 = (x - 1 + size) % size;
      const xp1 = (x + 1) % size;
      const idx = y * size + x;

      const tl = heightData[ym1 * size + xm1];
      const t = heightData[ym1 * size + x];
      const tr = heightData[ym1 * size + xp1];
      const l = heightData[y * size + xm1];
      const r = heightData[y * size + xp1];
      const bl = heightData[yp1 * size + xm1];
      const b = heightData[yp1 * size + x];
      const br = heightData[yp1 * size + xp1];

      const dx = (tr + 2 * r + br) - (tl + 2 * l + bl);
      const dy = (bl + 2 * b + br) - (tl + 2 * t + tr);

      let nx = -dx * bumpScale;
      let ny = -dy * bumpScale;
      let nz = 1.0;
      const len = Math.hypot(nx, ny, nz);
      nx /= len;
      ny /= len;
      nz /= len;

      normalPixels[idx * 4] = Math.round((nx * 0.5 + 0.5) * 255);
      normalPixels[idx * 4 + 1] = Math.round((ny * 0.5 + 0.5) * 255);
      normalPixels[idx * 4 + 2] = Math.round((nz * 0.5 + 0.5) * 255);
      normalPixels[idx * 4 + 3] = 255;

      const hByte = Math.round(heightData[idx] * 255);
      const roughByte = Math.round((1 - heightData[idx] * 0.45) * 255);
      const spByte = Math.round(sparkleMask[idx] * 255);
      roughnessPixels[idx * 4] = hByte;
      roughnessPixels[idx * 4 + 1] = roughByte;
      roughnessPixels[idx * 4 + 2] = spByte;
      roughnessPixels[idx * 4 + 3] = 255;
    }
  }

  const normalCanvas = document.createElement('canvas');
  normalCanvas.width = size;
  normalCanvas.height = size;
  normalCanvas.getContext('2d')!.putImageData(new ImageData(normalPixels, size, size), 0, 0);

  const roughnessCanvas = document.createElement('canvas');
  roughnessCanvas.width = size;
  roughnessCanvas.height = size;
  roughnessCanvas.getContext('2d')!.putImageData(new ImageData(roughnessPixels, size, size), 0, 0);

  const pack: GeneratedPBRPack = {
    size,
    heightData,
    normalPixels,
    roughnessPixels,
    normalCanvas,
    roughnessCanvas,
  };
  pbrPackCache.set(cacheKey, pack);
  return pack;
}

const swatchPreviewCache = new Map<string, string>();

/**
 * Renders a realistic lit 2D texture swatch preview (like British Paints / Royale Play texture cards)
 * using the procedural heightmap, normal lighting, metallic specular ribbon, and sparkle flecks.
 */
export function renderTexturePreviewDataUrl(
  mat: FinishMaterial,
  baseHex = '#D8CFC2',
  width = 240,
  height = 144
): string {
  const key = `${mat.id}_${baseHex.toLowerCase()}_${width}x${height}`;
  const existing = swatchPreviewCache.get(key);
  if (existing) return existing;

  if (typeof document === 'undefined') return '';
  const pack = getOrGeneratePBRPack(mat.patternSeed, 256);
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  const clean = baseHex.replace('#', '');
  const baseR = parseInt(clean.slice(0, 2), 16) || 216;
  const baseG = parseInt(clean.slice(2, 4), 16) || 207;
  const baseB = parseInt(clean.slice(4, 6), 16) || 194;

  const img = ctx.createImageData(width, height);
  const out = img.data;
  const size = pack.size;

  // Normalized angled key light vector for crisp 3D relief reading
  const lx = 0.56;
  const ly = -0.52;
  const lz = 0.64;
  const repeatScale = Math.max(1.0, mat.tileRepeat * 0.45);
  const reliefGain = Math.min(2.2, mat.reliefStrength * 0.85);

  for (let y = 0; y < height; y++) {
    const nyCoord = Math.floor(((y / height) * repeatScale * size) % size);
    const vy = (y / height) - 0.5;
    for (let x = 0; x < width; x++) {
      const nxCoord = Math.floor(((x / width) * repeatScale * size) % size);
      const vx = (x / width) - 0.5;
      const pIdx = (nyCoord * size + nxCoord) * 4;

      const nx = ((pack.normalPixels[pIdx] / 255) - 0.5) * 2.0 * reliefGain;
      const ny = ((pack.normalPixels[pIdx + 1] / 255) - 0.5) * 2.0 * reliefGain;
      const nz = (pack.normalPixels[pIdx + 2] / 255) * 1.0;
      const nLen = Math.hypot(nx, ny, nz) || 1;
      const nnx = nx / nLen;
      const nny = ny / nLen;
      const nnz = nz / nLen;

      const ndotl = Math.max(0.2, nnx * lx + nny * ly + nnz * lz);
      const heightVal = pack.roughnessPixels[pIdx] / 255;
      const sparkle = pack.roughnessPixels[pIdx + 2] / 255;

      // Specular sheen for metallic / pearl / stucco
      const hx = lx - vx * 0.25;
      const hy = ly - vy * 0.25;
      const hz = lz + 0.85;
      const hLen = Math.hypot(hx, hy, hz) || 1;
      const ndoth = Math.max(0, (nnx * hx + nny * hy + nnz * hz) / hLen);
      const shininess = mat.metalness > 0.4 ? 18 : mat.clearcoat > 0.35 ? 28 : 10;
      const spec = Math.pow(ndoth, shininess) * (mat.metalness * 0.62 + mat.clearcoat * 0.42 + mat.sheen * 0.18);

      // Subtle pearlescent / velvet dual-tone shift
      const pearlShiftR = mat.iridescence * (vx * 24 + 12);
      const pearlShiftB = mat.iridescence * (-vx * 26 + 18);

      const shade = 0.72 + ndotl * 0.42 + (heightVal - 0.5) * 0.16 * reliefGain;
      const sparkBoost = sparkle * mat.sparkleIntensity * 145;

      const oIdx = (y * width + x) * 4;
      out[oIdx] = Math.min(255, Math.max(0, Math.round(baseR * shade + spec * 255 + pearlShiftR + sparkBoost)));
      out[oIdx + 1] = Math.min(255, Math.max(0, Math.round(baseG * shade + spec * 245 + sparkBoost)));
      out[oIdx + 2] = Math.min(255, Math.max(0, Math.round(baseB * shade + spec * 235 + pearlShiftB + sparkBoost)));
      out[oIdx + 3] = 255;
    }
  }

  ctx.putImageData(img, 0, 0);
  const url = canvas.toDataURL('image/jpeg', 0.88);
  swatchPreviewCache.set(key, url);
  return url;
}

const threeTexCache = new Map<string, { normalMap: THREE.CanvasTexture; roughnessMap: THREE.CanvasTexture }>();

export function getThreePBRMaps(material: FinishMaterial, repeat = material.tileRepeat): {
  normalMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
} {
  const key = `${material.id}_${repeat}`;
  const cached = threeTexCache.get(key);
  if (cached) return cached;

  const pack = getOrGeneratePBRPack(material.patternSeed, 256);

  const normalMap = new THREE.CanvasTexture(pack.normalCanvas);
  normalMap.wrapS = THREE.RepeatWrapping;
  normalMap.wrapT = THREE.RepeatWrapping;
  normalMap.repeat.set(repeat, repeat);
  normalMap.needsUpdate = true;

  const roughnessMap = new THREE.CanvasTexture(pack.roughnessCanvas);
  roughnessMap.wrapS = THREE.RepeatWrapping;
  roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.repeat.set(repeat, repeat);
  roughnessMap.needsUpdate = true;

  const entry = { normalMap, roughnessMap };
  threeTexCache.set(key, entry);
  return entry;
}
