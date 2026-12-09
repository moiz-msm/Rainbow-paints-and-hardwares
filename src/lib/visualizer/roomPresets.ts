import {
  FINISH_CATALOG,
  STANDARD_FLAT_FINISH,
  type FinishMaterial,
} from './pbrTextures';
import type { SurfaceDefinition } from './semanticMaskLoader';

export type PreviewCategoryId =
  | 'all'
  | 'living'
  | 'bedroom'
  | 'kitchen'
  | 'other_interiors'
  | 'exterior'
  | 'commercial';

export type SceneCategory = Exclude<PreviewCategoryId, 'all'>;

export interface PreviewCategoryTab {
  id: PreviewCategoryId;
  label: string;
}

export const PREVIEW_CATEGORIES: PreviewCategoryTab[] = [
  { id: 'all', label: 'All' },
  { id: 'living', label: 'Living Room' },
  { id: 'bedroom', label: 'Bedroom' },
  { id: 'kitchen', label: 'Kitchen' },
  { id: 'other_interiors', label: 'Other Interiors' },
  { id: 'exterior', label: 'Exterior' },
  { id: 'commercial', label: 'Commercial' },
];

export interface CuratedRoomPairing {
  name: string;
  desc: string;
  /** [Accent / Hero Colour, Main / Body Colour, Secondary / Pillar / Trim Colour] */
  zoneColors: [string, string, string];
  zoneFinishes?: [string, string, string];
}

export interface RoomPreset {
  id: string;
  name: string;
  subtitle: string;
  category: SceneCategory;
  categoryLabel: string;
  isExterior: boolean;
  /** Desktop 16:9 photorealistic neutral scene */
  baseUrl: string;
  /** Pixel-aligned lossless multi-class semantic mask PNG for desktop 16:9 */
  maskUrl: string;
  /** Optimized lazy-loaded landscape thumbnail */
  thumbUrl: string;
  /** Optional native 4:5 (1600x2000) portrait scene & mask for mobile */
  portraitUrl?: string;
  portraitMaskUrl?: string;
  /** Professional categorized architectural surface definitions mapped to mask class IDs */
  surfaceDefs: SurfaceDefinition[];
  portraitSurfaceDefs?: SurfaceDefinition[];
  curatedPairings: CuratedRoomPairing[];
}

export type RoomId = string;

interface SceneSeed {
  id: string;
  name: string;
  subtitle: string;
  category: SceneCategory;
  isExterior: boolean;
  pairingPack: 'living' | 'bedroom' | 'kitchen' | 'other' | 'exterior' | 'commercial';
  surfaceDefs: SurfaceDefinition[];
  hasNativePortrait?: boolean;
  portraitSurfaceDefs?: SurfaceDefinition[];
}

const CATEGORY_LABELS: Record<SceneCategory, string> = {
  living: 'Living Room',
  bedroom: 'Bedroom',
  kitchen: 'Kitchen',
  other_interiors: 'Other Interiors',
  exterior: 'Exterior',
  commercial: 'Commercial',
};

const PAIRING_PACKS: Record<SceneSeed['pairingPack'], CuratedRoomPairing[]> = {
  living: [
    {
      name: 'Olive Accent & Warm Beige',
      desc: 'Botanical olive accent wall balanced with sunlit warm beige walls and crisp white ceiling.',
      zoneColors: ['#6E7C64', '#DDD0BC', '#ECE6DC'],
      zoneFinishes: ['smooth_matte', 'smooth_matte', 'smooth_matte'],
    },
    {
      name: 'Royal Navy & Limestone',
      desc: 'Deep architectural indigo feature wall balanced with warm gallery ivory & sage accents.',
      zoneColors: ['#274156', '#ECE5D9', '#DFD7C9'],
      zoneFinishes: ['smooth_matte', 'smooth_matte', 'smooth_matte'],
    },
    {
      name: 'Jaipur Terracotta Clay',
      desc: 'Sun-baked earthen terracotta focal wall contrasted with alabaster structural pillars.',
      zoneColors: ['#B66E56', '#F2EBE0', '#DFD5C5'],
      zoneFinishes: ['bp_silk_glamor_dune', 'smooth_matte', 'smooth_matte'],
    },
    {
      name: 'Quiet Greige Luxury',
      desc: 'Layered architectural stone greige with warm cashmere depth across connecting walls.',
      zoneColors: ['#B8AFA2', '#EDEAE3', '#D9D3C8'],
      zoneFinishes: ['ap_royale_play_metallics', 'smooth_matte', 'smooth_matte'],
    },
  ],
  bedroom: [
    {
      name: 'Deep Blue & Light Grey',
      desc: 'Tailored deep slate-blue headboard accent paired with soft light grey walls and pure white ceiling.',
      zoneColors: ['#2C4359', '#D6D9DC', '#EFEBE3'],
      zoneFinishes: ['smooth_matte', 'smooth_matte', 'smooth_matte'],
    },
    {
      name: 'Misty Eucalyptus Calm',
      desc: 'Restful pale grey-green headboard backdrop with breathable off-white walls.',
      zoneColors: ['#879B8E', '#F2EFE9', '#E6E2D8'],
      zoneFinishes: ['smooth_matte', 'smooth_matte', 'smooth_matte'],
    },
    {
      name: 'Warm Cashmere & Blush Clay',
      desc: 'Cocooning desert rose-beige feature wall paired with soft ivory adjoining walls.',
      zoneColors: ['#C8A596', '#F4EDE5', '#E9DFD3'],
      zoneFinishes: ['ap_royale_play_velvet', 'smooth_matte', 'smooth_matte'],
    },
    {
      name: 'Sandstone & Linen',
      desc: 'Layered tonal neutrals for calm daylight diffusion across every corner.',
      zoneColors: ['#CBBCA8', '#F2ECE2', '#E5DDD0'],
      zoneFinishes: ['smooth_matte', 'smooth_matte', 'smooth_matte'],
    },
  ],
  kitchen: [
    {
      name: 'Crisp Chalk & Olive Mist',
      desc: 'Organic herb-green feature surface paired with bright chalk-white surrounding walls.',
      zoneColors: ['#8E9C84', '#F5F3EC', '#E7E3D9'],
      zoneFinishes: ['smooth_matte', 'smooth_matte', 'smooth_matte'],
    },
    {
      name: 'Coastal Slate & Cream',
      desc: 'Clean muted coastal blue-grey accent balanced by luminous warm cream walls.',
      zoneColors: ['#667F8F', '#F4F0E7', '#EAE3D7'],
      zoneFinishes: ['smooth_matte', 'smooth_matte', 'smooth_matte'],
    },
    {
      name: 'Warm Oat & Almond',
      desc: 'Inviting oat plaster paired with subtle roasted almond secondary planes.',
      zoneColors: ['#C7A98E', '#F3ECE2', '#EAE1D4'],
      zoneFinishes: ['smooth_matte', 'smooth_matte', 'smooth_matte'],
    },
  ],
  other: [
    {
      name: 'Heritage Forest & Ivory',
      desc: 'Rich architectural deep green focal wall softened by luminous parchment ivory.',
      zoneColors: ['#3D564A', '#F2EDE3', '#E4DCCE'],
      zoneFinishes: ['smooth_matte', 'smooth_matte', 'smooth_matte'],
    },
    {
      name: 'Gallery Ivory & Warm Taupe',
      desc: 'Timeless architectural poise across corridors, studies, and dining walls.',
      zoneColors: ['#B6A999', '#F2EEE6', '#E6E0D6'],
      zoneFinishes: ['smooth_matte', 'smooth_matte', 'smooth_matte'],
    },
    {
      name: 'Sandalwood Serenity',
      desc: 'Warm meditative sandalwood neutrals suited to sunlit spaces.',
      zoneColors: ['#D2B692', '#F4EBDC', '#EADCC7'],
      zoneFinishes: ['smooth_matte', 'smooth_matte', 'smooth_matte'],
    },
  ],
  exterior: [
    {
      name: 'Warm Ivory & Charcoal Villa',
      desc: 'Classic warm ivory body walls, pure white cantilevered borders, charcoal accent & light beige pillars.',
      zoneColors: ['#454A50', '#EDE4D4', '#D9CBB6'],
      zoneFinishes: ['ap_apex_duracast_fine', 'smooth_matte', 'smooth_matte'],
    },
    {
      name: 'Coastal White & Graphite',
      desc: 'Sun-reflective architectural white body walls contrasted with slate-grey recessed accents.',
      zoneColors: ['#575F68', '#F0EEE9', '#DDD7CC'],
      zoneFinishes: ['ap_apex_duracast_fine', 'smooth_matte', 'smooth_matte'],
    },
    {
      name: 'Tropical Limestone & Mocha',
      desc: 'Warm sandstone stucco body paired with deep espresso accents and crisp limestone pillars.',
      zoneColors: ['#6E5C4E', '#ECE2D2', '#DFD3C1'],
      zoneFinishes: ['bp_weathercoat_ruff_tuff', 'smooth_matte', 'smooth_matte'],
    },
    {
      name: 'Mediterranean Clay & Cream',
      desc: 'Timeless warm ivory exterior walls with terracotta accent bays and sandstone boundary walls.',
      zoneColors: ['#B9785B', '#F2EBE0', '#E3D7C5'],
      zoneFinishes: ['smooth_matte', 'smooth_matte', 'smooth_matte'],
    },
  ],
  commercial: [
    {
      name: 'Architectural Stone & Navy',
      desc: 'Authoritative corporate neutral facade accented with tailored deep navy.',
      zoneColors: ['#25394E', '#ECEBE8', '#D4D6DA'],
      zoneFinishes: ['smooth_matte', 'smooth_matte', 'smooth_matte'],
    },
    {
      name: 'Boutique Linen & Olive',
      desc: 'Inviting hospitality warmth for cafes, showrooms, and retail facades.',
      zoneColors: ['#6B7A65', '#EFE9DF', '#DFD5C5'],
      zoneFinishes: ['smooth_matte', 'smooth_matte', 'smooth_matte'],
    },
    {
      name: 'Concrete Slate & Warm White',
      desc: 'Contemporary gallery-grade minimalism with crisp architectural contrast.',
      zoneColors: ['#5E646A', '#F3F2EE', '#DFDFDD'],
      zoneFinishes: ['ap_apex_duracast_fine', 'smooth_matte', 'smooth_matte'],
    },
  ],
};

const SCENE_SEEDS: SceneSeed[] = [
  // Interior – Living Rooms (7)
  {
    id: 'living_indian_luxury',
    name: 'Modern Indian Luxury Living Room',
    subtitle: 'Primed fluted credenza, framed wall moulding, ceilings & architectural pillars',
    category: 'living',
    isExterior: false,
    pairingPack: 'living',
    surfaceDefs: [
      { id: 1, label: 'Living Room Outer Wall Surround', category: 'main_wall', exact: true },
      { id: 2, label: 'Dining Room Back Wall', category: 'main_wall', exact: true },
      { id: 3, label: 'Far-Right Gallery Wall', category: 'main_wall', exact: true },
      { id: 4, label: 'Credenza Framed Feature Panel', category: 'accent_wall', exact: true },
      { id: 5, label: 'Left Window Return & Header', category: 'secondary_wall', exact: true },
      { id: 6, label: 'Dining Archway Inner Return', category: 'secondary_wall', exact: true },
      { id: 7, label: 'Main Living Room Ceiling', category: 'ceiling', exact: true },
      { id: 8, label: 'Dining Recessed False Ceiling', category: 'ceiling', exact: true },
      { id: 9, label: 'Structural Column Front & Beam', category: 'pillar', exact: true },
      { id: 10, label: 'Structural Column Side Face', category: 'pillar', exact: true },
      { id: 11, label: 'Fluted Credenza, Window Frames & Millwork', category: 'woodwork', exact: true },
    ],
    hasNativePortrait: true,
    portraitSurfaceDefs: [
      { id: 2, label: 'Left Gallery Wall', category: 'main_wall', exact: true },
      { id: 1, label: 'Double-Height Sofa Feature Wall', category: 'accent_wall', exact: true },
      { id: 4, label: 'Recessed False Ceiling', category: 'ceiling', exact: true },
      { id: 3, label: 'Window-Side Structural Pillar', category: 'pillar', exact: true },
    ],
  },
  {
    id: 'living_minimalist',
    name: 'Contemporary Minimalist Living Room',
    subtitle: 'Clean architectural planes, oak flooring & linen seating',
    category: 'living',
    isExterior: false,
    pairingPack: 'living',
    surfaceDefs: [
      { id: 1, label: 'Main Sofa Wall', category: 'main_wall' },
      { id: 3, label: 'Right Feature Wall', category: 'accent_wall' },
      { id: 2, label: 'Window-Side Wall', category: 'secondary_wall' },
      { id: 4, label: 'Main Ceiling', category: 'ceiling', exact: true },
    ],
  },
  {
    id: 'living_apartment',
    name: 'Luxury Apartment Living Room',
    subtitle: 'High-rise daylight, sleek columns, primed millwork & open-plan walls',
    category: 'living',
    isExterior: false,
    pairingPack: 'living',
    surfaceDefs: [
      { id: 2, label: 'Open-Plan Alcove Wall', category: 'main_wall' },
      { id: 1, label: 'TV Feature Wall', category: 'accent_wall' },
      { id: 3, label: 'Structural Column', category: 'pillar' },
      { id: 4, label: 'Main Ceiling', category: 'ceiling', exact: true },
      { id: 5, label: 'Balcony Door Frames & TV Console Woodwork', category: 'woodwork', exact: true },
    ],
  },
  {
    id: 'living_double_height',
    name: 'Double-Height Living Room',
    subtitle: 'Soaring two-storey wall expanse, mezzanine shelving & fireplace wall',
    category: 'living',
    isExterior: false,
    pairingPack: 'living',
    surfaceDefs: [
      { id: 1, label: 'Double-Height Main Wall', category: 'main_wall' },
      { id: 3, label: 'Fireplace Feature Wall', category: 'accent_wall' },
      { id: 2, label: 'Mezzanine & Left Pillar', category: 'pillar' },
      { id: 4, label: 'Double-Height Ceiling', category: 'ceiling', exact: true },
      { id: 5, label: 'Mezzanine Shelving, Sideboards & Millwork', category: 'woodwork', exact: true },
    ],
  },
  {
    id: 'living_traditional_indian',
    name: 'Traditional Indian Living Room',
    subtitle: 'Primed carved pillars, shuttered doors, recessed wall niches & brass accents',
    category: 'living',
    isExterior: false,
    pairingPack: 'living',
    surfaceDefs: [
      { id: 2, label: 'Gallery Side Wall', category: 'main_wall' },
      { id: 1, label: 'Niche Feature Wall', category: 'accent_wall' },
      { id: 3, label: 'Archway Wall', category: 'secondary_wall' },
      { id: 4, label: 'Carved Pillars, Shuttered Doors & Timber Beams', category: 'woodwork', exact: true },
    ],
  },
  {
    id: 'living_modern_villa',
    name: 'Modern Villa Living Room',
    subtitle: 'Indoor-outdoor courtyard view, primed vaulted timber ceiling & expansive wall bays',
    category: 'living',
    isExterior: false,
    pairingPack: 'living',
    surfaceDefs: [
      { id: 2, label: 'Entryway Main Wall', category: 'main_wall' },
      { id: 1, label: 'Villa Feature Wall', category: 'accent_wall' },
      { id: 3, label: 'Courtyard Structural Pillar', category: 'pillar' },
      { id: 4, label: 'Plaster Ceiling Soffit', category: 'ceiling', exact: true },
      { id: 5, label: 'Vaulted Timber Ceiling & Console Woodwork', category: 'woodwork', exact: true },
    ],
  },
  {
    id: 'living_scandinavian',
    name: 'Scandinavian-Inspired Living Room',
    subtitle: 'Soft daylight & serene matte plaster geometry',
    category: 'living',
    isExterior: false,
    pairingPack: 'living',
    surfaceDefs: [
      { id: 1, label: 'Main Sofa Wall', category: 'main_wall' },
      { id: 3, label: 'Right Feature Wall', category: 'accent_wall' },
      { id: 2, label: 'Window-Side Wall', category: 'secondary_wall' },
      { id: 4, label: 'Main Ceiling', category: 'ceiling', exact: true },
    ],
  },

  // Interior – Bedrooms (6)
  {
    id: 'bedroom_luxury_master',
    name: 'Luxury Master Bedroom',
    subtitle: 'Framed headboard panel, stepped tray ceiling, primed woodwork & corridor walls',
    category: 'bedroom',
    isExterior: false,
    pairingPack: 'bedroom',
    surfaceDefs: [
      { id: 1, label: 'Headboard Wall Outer Surround', category: 'main_wall', exact: true },
      { id: 2, label: 'Corridor & Dressing Wall', category: 'main_wall', exact: true },
      { id: 3, label: 'Headboard Framed Feature Panel', category: 'accent_wall', exact: true },
      { id: 4, label: 'Left Window Pier & Header', category: 'secondary_wall', exact: true },
      { id: 5, label: 'Center Window Pier', category: 'secondary_wall', exact: true },
      { id: 6, label: 'Corner Window Return', category: 'secondary_wall', exact: true },
      { id: 7, label: 'Main Recessed Tray Ceiling', category: 'ceiling', exact: true },
      { id: 8, label: 'False Ceiling Perimeter & Cove', category: 'ceiling', exact: true },
      { id: 9, label: 'Corridor Door, Nightstands & Window Woodwork', category: 'woodwork', exact: true },
    ],
  },
  {
    id: 'bedroom_indian',
    name: 'Contemporary Indian Bedroom',
    subtitle: 'Primed woodwork & wardrobe, calm neutral plaster walls & natural daylight',
    category: 'bedroom',
    isExterior: false,
    pairingPack: 'bedroom',
    surfaceDefs: [
      { id: 3, label: 'Main Side Wall', category: 'main_wall' },
      { id: 1, label: 'Headboard Accent Wall', category: 'accent_wall' },
      { id: 2, label: 'Window-Side Wall', category: 'secondary_wall' },
      { id: 4, label: 'Main Ceiling', category: 'ceiling', exact: true },
      { id: 5, label: 'Balcony Door Frames, Wardrobe & Bed Woodwork', category: 'woodwork', exact: true },
    ],
  },
  {
    id: 'bedroom_minimalist',
    name: 'Minimalist Bedroom',
    subtitle: 'Architectural clarity with broad uninterrupted paintable walls',
    category: 'bedroom',
    isExterior: false,
    pairingPack: 'bedroom',
    surfaceDefs: [
      { id: 2, label: 'Left Main Wall', category: 'main_wall' },
      { id: 1, label: 'Headboard Accent Wall', category: 'accent_wall' },
      { id: 3, label: 'Right Connecting Wall', category: 'secondary_wall' },
      { id: 4, label: 'Main Ceiling', category: 'ceiling', exact: true },
    ],
  },
  {
    id: 'bedroom_childrens',
    name: "Children's Bedroom",
    subtitle: 'Bright play & study corner with primed desk, shelving & neutral canvas walls',
    category: 'bedroom',
    isExterior: false,
    pairingPack: 'bedroom',
    surfaceDefs: [
      { id: 3, label: 'Main Room Wall', category: 'main_wall' },
      { id: 1, label: 'Bed Feature Wall', category: 'accent_wall' },
      { id: 2, label: 'Study Desk Wall', category: 'secondary_wall' },
      { id: 4, label: 'Main Ceiling', category: 'ceiling', exact: true },
      { id: 5, label: 'Study Desk, Shelving & Bed Woodwork', category: 'woodwork', exact: true },
    ],
  },
  {
    id: 'bedroom_hotel_suite',
    name: 'Premium Hotel-Style Bedroom',
    subtitle: 'Refined suite architecture, primed headboard millwork & soft cove light',
    category: 'bedroom',
    isExterior: false,
    pairingPack: 'bedroom',
    surfaceDefs: [
      { id: 3, label: 'Lounge Side Wall', category: 'main_wall' },
      { id: 1, label: 'Suite Headboard Wall', category: 'accent_wall' },
      { id: 2, label: 'Window Bay Wall', category: 'secondary_wall' },
      { id: 4, label: 'Recessed Cove Ceiling', category: 'ceiling', exact: true },
      { id: 5, label: 'Headboard Panel, Desk & Window Woodwork', category: 'woodwork', exact: true },
    ],
  },
  {
    id: 'bedroom_guest',
    name: 'Modern Guest Bedroom',
    subtitle: 'Airy sunlit corner walls with primed door & window frames',
    category: 'bedroom',
    isExterior: false,
    pairingPack: 'bedroom',
    surfaceDefs: [
      { id: 3, label: 'Main Side Wall', category: 'main_wall' },
      { id: 1, label: 'Headboard Accent Wall', category: 'accent_wall' },
      { id: 2, label: 'Window-Side Wall', category: 'secondary_wall' },
      { id: 4, label: 'Main Ceiling', category: 'ceiling', exact: true },
      { id: 5, label: 'Door Frame, Window Frames & Bed Woodwork', category: 'woodwork', exact: true },
    ],
  },

  // Interior – Kitchens (2)
  {
    id: 'kitchen_indian',
    name: 'Modern Indian Kitchen',
    subtitle: 'Primed modular cabinetry & island with bright neutral backsplash & side walls',
    category: 'kitchen',
    isExterior: false,
    pairingPack: 'kitchen',
    surfaceDefs: [
      { id: 1, label: 'Main Kitchen Wall', category: 'main_wall' },
      { id: 2, label: 'Dining Accent Wall', category: 'accent_wall' },
      { id: 3, label: 'Entrance Connecting Wall', category: 'secondary_wall' },
      { id: 4, label: 'Kitchen Ceiling & Soffit', category: 'ceiling', exact: true },
      { id: 5, label: 'Modular Kitchen Cabinetry & Island Woodwork', category: 'woodwork', exact: true },
    ],
  },
  {
    id: 'kitchen_island',
    name: 'Contemporary Island Kitchen',
    subtitle: 'Open-plan stone island framed by primed full-height cabinetry & matte walls',
    category: 'kitchen',
    isExterior: false,
    pairingPack: 'kitchen',
    surfaceDefs: [
      { id: 1, label: 'Main Kitchen Wall', category: 'main_wall' },
      { id: 3, label: 'Dining Feature Wall', category: 'accent_wall' },
      { id: 2, label: 'Structural Pillar', category: 'pillar' },
      { id: 4, label: 'Main Ceiling', category: 'ceiling', exact: true },
      { id: 5, label: 'Full-Height Kitchen Cabinetry Woodwork', category: 'woodwork', exact: true },
    ],
  },

  // Interior – Other Spaces (4)
  {
    id: 'interior_dining',
    name: 'Architectural Dining Room',
    subtitle: 'Primed French doors, sideboard & dining woodwork against clean gallery walls',
    category: 'other_interiors',
    isExterior: false,
    pairingPack: 'other',
    surfaceDefs: [
      { id: 1, label: 'Main Dining Wall', category: 'main_wall' },
      { id: 3, label: 'Archway Feature Wall', category: 'accent_wall' },
      { id: 2, label: 'Window-Side Wall', category: 'secondary_wall' },
      { id: 4, label: 'Main Dining Ceiling', category: 'ceiling', exact: true },
      { id: 5, label: 'Door Frames, Sideboard & Dining Woodwork', category: 'woodwork', exact: true },
    ],
  },
  {
    id: 'interior_office',
    name: 'Executive Home Office',
    subtitle: 'Primed built-in bookcase & study millwork with tailored accent wall',
    category: 'other_interiors',
    isExterior: false,
    pairingPack: 'other',
    surfaceDefs: [
      { id: 2, label: 'Main Study Wall', category: 'main_wall' },
      { id: 1, label: 'Desk Feature Wall', category: 'accent_wall' },
      { id: 3, label: 'Entry Side Wall', category: 'secondary_wall' },
      { id: 4, label: 'Main Study Ceiling', category: 'ceiling', exact: true },
      { id: 5, label: 'Built-In Bookcase & Executive Desk Woodwork', category: 'woodwork', exact: true },
    ],
  },
  {
    id: 'interior_staircase',
    name: 'Staircase & Hallway',
    subtitle: 'Primed floating treads & carved double doors with multi-level stairwell planes',
    category: 'other_interiors',
    isExterior: false,
    pairingPack: 'other',
    surfaceDefs: [
      { id: 1, label: 'Main Stairwell Wall', category: 'main_wall' },
      { id: 2, label: 'Hallway Feature Wall', category: 'accent_wall' },
      { id: 3, label: 'Foyer Connecting Wall', category: 'secondary_wall' },
      { id: 4, label: 'Stairwell Ceiling', category: 'ceiling', exact: true },
      { id: 5, label: 'Staircase Treads, Double Doors & Console', category: 'woodwork', exact: true },
    ],
  },
  {
    id: 'interior_prayer',
    name: 'Prayer & Meditation Room',
    subtitle: 'Tranquil recessed mandir sanctuary with primed altar, jali screen & matte walls',
    category: 'other_interiors',
    isExterior: false,
    pairingPack: 'other',
    surfaceDefs: [
      { id: 2, label: 'Main Sanctuary Wall', category: 'main_wall' },
      { id: 1, label: 'Mandir Recessed Wall', category: 'accent_wall' },
      { id: 3, label: 'Window-Side Wall', category: 'secondary_wall' },
      { id: 4, label: 'Sanctuary Ceiling Coffers', category: 'ceiling', exact: true },
      { id: 5, label: 'Mandir Altar, Jali Screen & Timber Door', category: 'woodwork', exact: true },
    ],
  },

  // Exterior – Residential (8)
  {
    id: 'ext_indian_villa',
    name: 'Contemporary Indian Villa',
    subtitle: 'Multi-wing elevation, cantilevered borders, primed fluted cladding, carport columns & courtyard wall',
    category: 'exterior',
    isExterior: true,
    pairingPack: 'exterior',
    surfaceDefs: [
      { id: 1, label: 'Main Front Ground Elevation', category: 'body_wall', exact: true },
      { id: 2, label: 'Left Ground Elevation', category: 'body_wall', exact: true },
      { id: 3, label: 'Left Poolside Wing Body', category: 'body_wall', exact: true },
      { id: 4, label: 'Right Rear Upper Elevation', category: 'body_wall', exact: true },
      { id: 5, label: 'Upper Cantilevered Roof Fascia', category: 'trim_border', exact: true },
      { id: 6, label: 'Lower Cantilevered Balcony Border', category: 'trim_border', exact: true },
      { id: 7, label: 'Rear Wing Roof Parapet Trim', category: 'trim_border', exact: true },
      { id: 8, label: 'Recessed Entrance Accent Wall', category: 'accent_wall', exact: true },
      { id: 9, label: 'Upper Balcony Left Accent Bay', category: 'accent_wall', exact: true },
      { id: 10, label: 'Carport Front Pillar', category: 'pillar', exact: true },
      { id: 11, label: 'Carport Portal Beam & Inner Pillar', category: 'pillar', exact: true },
      { id: 12, label: 'Poolside Verandah Pillars', category: 'pillar', exact: true },
      { id: 13, label: 'Front Courtyard Wall Panel', category: 'compound_wall', exact: true },
      { id: 14, label: 'Courtyard Wall Cap & End Pier', category: 'compound_wall', exact: true },
      { id: 15, label: 'Right Perimeter Compound Wall', category: 'compound_wall', exact: true },
      { id: 16, label: 'Carport Right Side Elevation', category: 'architectural_detail', exact: true },
      { id: 17, label: 'Cantilever Timber Cladding & Porch Soffits', category: 'woodwork', exact: true },
    ],
  },
  {
    id: 'ext_two_storey',
    name: 'Modern Two-Storey Independent House',
    subtitle: 'Distinct architectural volumes, primed porch cladding, portico columns & compound wall',
    category: 'exterior',
    isExterior: true,
    pairingPack: 'exterior',
    surfaceDefs: [
      { id: 1, label: 'Main Elevation Body Wall', category: 'body_wall' },
      { id: 2, label: 'Recessed Porch Accent Wall', category: 'accent_wall' },
      { id: 3, label: 'Portico Pillars & Compound Wall', category: 'compound_wall' },
      { id: 4, label: 'Porch Timber Soffit & Cladding', category: 'woodwork', exact: true },
    ],
  },
  {
    id: 'ext_bungalow',
    name: 'Premium Single-Storey Bungalow',
    subtitle: 'Wide verandah columns, primed roof eaves soffit & crisp compound wall',
    category: 'exterior',
    isExterior: true,
    pairingPack: 'exterior',
    surfaceDefs: [
      { id: 1, label: 'Main Bungalow Body Wall', category: 'body_wall' },
      { id: 2, label: 'Verandah & Porch Pillars', category: 'pillar' },
      { id: 3, label: 'Roof Fascia & Boundary Wall', category: 'compound_wall' },
      { id: 4, label: 'Roof Eaves Soffit, Verandah Timber & Frames', category: 'woodwork', exact: true },
    ],
  },
  {
    id: 'ext_duplex',
    name: 'Modern Duplex Residence',
    subtitle: 'Geometric recessed facade planes, primed soffit cladding & crisp balcony projections',
    category: 'exterior',
    isExterior: true,
    pairingPack: 'exterior',
    surfaceDefs: [
      { id: 1, label: 'Main Elevation Body Wall', category: 'body_wall' },
      { id: 2, label: 'Recessed Balcony Accent Wall', category: 'accent_wall' },
      { id: 3, label: 'Parapet & Compound Boundary Wall', category: 'compound_wall' },
      { id: 4, label: 'Balcony Soffit & Entrance Timber Cladding', category: 'woodwork', exact: true },
    ],
  },
  {
    id: 'ext_minimalist_urban',
    name: 'Minimalist Urban House',
    subtitle: 'Monolithic contemporary white volumes, primed slatted entrance door & parapet geometry',
    category: 'exterior',
    isExterior: true,
    pairingPack: 'exterior',
    surfaceDefs: [
      { id: 1, label: 'Primary Facade Body Volume', category: 'body_wall' },
      { id: 2, label: 'Side Elevation Body Wall', category: 'body_wall' },
      { id: 3, label: 'Recessed Bay & Compound Wall', category: 'accent_wall' },
      { id: 4, label: 'Slatted Timber Entrance Door', category: 'woodwork', exact: true },
    ],
  },
  {
    id: 'ext_traditional_indian',
    name: 'Traditional Indian Courtyard Home',
    subtitle: 'Mangalore-tile roofline, verandah pillars, primed timber railings & boundary wall',
    category: 'exterior',
    isExterior: true,
    pairingPack: 'exterior',
    surfaceDefs: [
      { id: 1, label: 'Heritage Elevation Body Wall', category: 'body_wall' },
      { id: 2, label: 'Verandah Columns', category: 'pillar' },
      { id: 3, label: 'Perimeter Compound Wall', category: 'compound_wall' },
      { id: 4, label: 'Upper Main Roof Tiles', category: 'roof_tiles', exact: true },
      { id: 5, label: 'Lower Verandah Roof Tiles', category: 'roof_tiles', exact: true },
      { id: 6, label: 'Verandah Railings, Timber Shutters & Doors', category: 'woodwork', exact: true },
    ],
  },
  {
    id: 'ext_villa_compound',
    name: 'Luxury Villa with Compound Wall',
    subtitle: 'Grand entrance boundary wall, primed timber gate & layered villa elevation',
    category: 'exterior',
    isExterior: true,
    pairingPack: 'exterior',
    surfaceDefs: [
      { id: 1, label: 'Main Villa Body Wall', category: 'body_wall' },
      { id: 2, label: 'Entrance Recessed Accent Wall', category: 'accent_wall' },
      { id: 3, label: 'Front Compound Wall & Piers', category: 'compound_wall' },
      { id: 4, label: 'Compound Timber Gate & Porch Woodwork', category: 'woodwork', exact: true },
    ],
  },
  {
    id: 'ext_apartment_facade',
    name: 'Apartment Building Facade',
    subtitle: 'Multi-storey residential elevation with primed balcony soffits & recessed bays',
    category: 'exterior',
    isExterior: true,
    pairingPack: 'exterior',
    surfaceDefs: [
      { id: 1, label: 'Outer Elevation Body Wall', category: 'body_wall' },
      { id: 2, label: 'Recessed Balcony Accent Bays', category: 'accent_wall' },
      { id: 3, label: 'Podium & Compound Wall', category: 'compound_wall' },
      { id: 4, label: 'Balcony Timber Soffits & Entrance Woodwork', category: 'woodwork', exact: true },
    ],
  },

  // Commercial (5)
  {
    id: 'comm_retail_storefront',
    name: 'Modern Retail Storefront',
    subtitle: 'Double-height street facade, fascia band & entrance columns',
    category: 'commercial',
    isExterior: true,
    pairingPack: 'commercial',
    surfaceDefs: [
      { id: 1, label: 'Upper Signage Fascia & Trim', category: 'trim_border' },
      { id: 2, label: 'Storefront Entrance Columns', category: 'pillar' },
      { id: 3, label: 'Side Body & Plinth Wall', category: 'body_wall' },
    ],
  },
  {
    id: 'comm_office_exterior',
    name: 'Office Building Exterior',
    subtitle: 'Architectural concrete-plaster fins, primed canopy soffit & facade bays',
    category: 'commercial',
    isExterior: true,
    pairingPack: 'commercial',
    surfaceDefs: [
      { id: 1, label: 'Upper Parapet Fascia Band', category: 'trim_border' },
      { id: 2, label: 'Structural Fins & Columns', category: 'pillar' },
      { id: 3, label: 'Plaza Boundary Wall', category: 'compound_wall' },
      { id: 4, label: 'Entrance Canopy Timber Soffit', category: 'woodwork', exact: true },
    ],
  },
  {
    id: 'comm_complex',
    name: 'Contemporary Commercial Complex',
    subtitle: 'Plaza arcade columns, primed cantilever soffit & clean side elevations',
    category: 'commercial',
    isExterior: true,
    pairingPack: 'commercial',
    surfaceDefs: [
      { id: 1, label: 'Main Elevation Body Volumes', category: 'body_wall' },
      { id: 2, label: 'Ground Arcade Columns', category: 'pillar' },
      { id: 3, label: 'Side Tower & Plaza Wall', category: 'architectural_detail' },
      { id: 4, label: 'Cantilever Timber Soffit & Canopy Woodwork', category: 'woodwork', exact: true },
    ],
  },
  {
    id: 'comm_cafe_exterior',
    name: 'Boutique Cafe Exterior',
    subtitle: 'Inviting corner street plaster walls, canopy & courtyard framing',
    category: 'commercial',
    isExterior: true,
    pairingPack: 'commercial',
    surfaceDefs: [
      { id: 1, label: 'Main Street Body Facade', category: 'body_wall' },
      { id: 2, label: 'Courtyard Accent Wall', category: 'accent_wall' },
      { id: 3, label: 'Upper Parapet & Planter Trim', category: 'trim_border' },
    ],
  },
  {
    id: 'comm_showroom_interior',
    name: 'Architectural Showroom Interior',
    subtitle: 'Gallery-scale matte wall bays, columns & primed display plinths',
    category: 'commercial',
    isExterior: false,
    pairingPack: 'commercial',
    surfaceDefs: [
      { id: 2, label: 'Main Gallery Wall', category: 'main_wall' },
      { id: 1, label: 'Center Display Feature Wall', category: 'accent_wall' },
      { id: 3, label: 'Structural Columns', category: 'pillar' },
      { id: 4, label: 'Showroom Ceiling & Soffit', category: 'ceiling', exact: true },
      { id: 5, label: 'Showroom Display Plinths & Millwork', category: 'woodwork', exact: true },
    ],
  },
];

export const ROOM_PRESETS: RoomPreset[] = SCENE_SEEDS.map((seed) => ({
  id: seed.id,
  name: seed.name,
  subtitle: seed.subtitle,
  category: seed.category,
  categoryLabel: CATEGORY_LABELS[seed.category],
  isExterior: seed.isExterior,
  baseUrl: `/rooms/scenes/${seed.id}.webp`,
  maskUrl: `/rooms/masks/${seed.id}.png`,
  thumbUrl: `/rooms/thumbs/${seed.id}.webp`,
  ...(seed.hasNativePortrait
    ? {
        portraitUrl: `/rooms/portrait/${seed.id}.webp`,
        portraitMaskUrl: `/rooms/portrait_masks/${seed.id}.png`,
        portraitSurfaceDefs: seed.portraitSurfaceDefs,
      }
    : {}),
  surfaceDefs: seed.surfaceDefs,
  curatedPairings: PAIRING_PACKS[seed.pairingPack],
}));

const LEGACY_ROOM_ID_MAP: Record<string, string> = {
  living_modern: 'living_indian_luxury',
  bedroom_serene: 'bedroom_luxury_master',
  study_executive: 'interior_office',
  ext_modern_bungalow: 'ext_bungalow',
  ext_indian_villa: 'ext_indian_villa',
};

export function resolveRoomId(rawId?: string | null): string {
  if (!rawId) return ROOM_PRESETS[0].id;
  const mapped = LEGACY_ROOM_ID_MAP[rawId] || rawId;
  return ROOM_PRESETS.some((r) => r.id === mapped) ? mapped : ROOM_PRESETS[0].id;
}

export function getRoomById(id?: string | null): RoomPreset {
  const resolved = resolveRoomId(id);
  return ROOM_PRESETS.find((r) => r.id === resolved) || ROOM_PRESETS[0];
}

export function getFinishById(id?: string): FinishMaterial {
  if (!id || id === 'smooth_matte') return STANDARD_FLAT_FINISH;
  return FINISH_CATALOG.find((f) => f.id === id) || STANDARD_FLAT_FINISH;
}
