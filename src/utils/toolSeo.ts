/**
 * Lightweight Shared SEO Registry for Visualizer, Textures, Colours & Utility Tools
 * Safe for both client React components and Node.js build/SSR scripts (zero Three.js or DOM imports).
 */

export const SITE_ORIGIN = 'https://www.rainbowpaint.in';

export interface SeoFaqItem {
  question: string;
  answer: string;
}

export interface TextureSeoMeta {
  id: string;
  productSlug: string;
  name: string;
  brand: 'Asian Paints' | 'Berger Paints';
  brandLine: string;
  category: 'interior_texture' | 'metallic_special' | 'exterior_texture';
  textureGroup: string;
  subtitle: string;
  previewImage: string;
  desc: string;
}

export const TEXTURE_CATEGORY_META = [
  {
    id: 'interior_texture' as const,
    slug: 'interior-wall-textures',
    label: 'Interior Wall Textures',
    shortLabel: 'Interior Textures',
    title: 'Interior Wall Texture Paint Designs | Living Room | Rainbow',
    description:
      'Browse texture paint designs for interior walls & living rooms. Compare Asian Paints Royale Play Stucco, Rustic Vintage, Safari & Berger finishes online.',
    keywords:
      'texture design for wall, texture paint designs for interior walls, wall texture design for living room, rustic texture design for wall, colour texture design for wall, royale play stucco, texture wall paint',
    h1: 'Interior Wall Texture Designs',
    intro:
      'Explore lime-plaster stucco, living room accent textures, rustic vintage relief, combed sand dunes, and raw architectural concrete finishes from Asian Paints Royale Play and Berger Silk GlamArt.',
  },
  {
    id: 'metallic_special' as const,
    slug: 'metallic-pearl-finishes',
    label: 'Metallic & Pearl Finishes',
    shortLabel: 'Metallic & Pearl',
    title: 'Metallic & Pearlescent Wall Texture Paint | Rainbow Paints',
    description:
      'Explore metallic & pearl wall paint finishes from Asian Paints Royale Play Metallics, Ironic & Berger Silk Metallica. Preview shimmer textures in our visualizer.',
    keywords:
      'metallic wall texture paint, colour texture design for wall, asian paints royale play metallics, berger silk metallics, pearlescent wall paint, liquid metal texture paint',
    h1: 'Metallic & Pearlescent Wall Finishes',
    intro:
      'Discover luminous molten-metal weaves, oxidized patina effects, pearlescent limestone coats, and mica-sparkle wall finishes crafted for statement living room walls and architectural trims.',
  },
  {
    id: 'exterior_texture' as const,
    slug: 'exterior-wall-textures',
    label: 'Exterior Stone & Grit',
    shortLabel: 'Exterior Textures',
    title: 'Outdoor & Exterior Wall Texture Paint | Duracast | Rainbow',
    description:
      'Shop weatherproof exterior & outdoor wall texture paint. Compare Asian Paints Apex Duracast, DholpurTex, PebbleTex & Berger Sandstone finishes & colour shades.',
    keywords:
      'texture paint outdoor, exterior wall texture paint, asian paints apex duracast, dholpurtex, pebbletex, sandstone exterior texture, texture paint designs for exterior walls',
    h1: 'Outdoor & Exterior Texture Paints',
    intro:
      'High-build exterior wall textures designed to hide masonry undulations, bridge hairline plaster cracks, and resist heavy Indian monsoon and UV exposure across villas and compound walls.',
  },
] as const;

export const TEXTURE_FINISH_SEO_LIST: TextureSeoMeta[] = [
  {
    id: 'ap_royale_play_stucco',
    productSlug: 'royale-play-stucco-mirror',
    name: 'Royale Play Stucco Mirror',
    brand: 'Asian Paints',
    brandLine: 'Asian Paints Royale Play',
    category: 'interior_texture',
    textureGroup: 'Stucco & Marble',
    subtitle: 'Lime Mineral Plaster • Mirror-Burnished Marble',
    previewImage: '/textures/ap_royale_play_stucco/v-1.jpg',
    desc: 'Slaked-lime mineral plaster burnished with a steel trowel for high-gloss mirror marble movement.',
  },
  {
    id: 'ap_royale_play_stucco_marble',
    productSlug: 'royale-play-stucco-marble',
    name: 'Royale Play Stucco Marble',
    brand: 'Asian Paints',
    brandLine: 'Asian Paints Royale Play',
    category: 'interior_texture',
    textureGroup: 'Stucco & Marble',
    subtitle: 'Polished Mineral Plaster • Veined Marble Effect',
    previewImage: '/textures/ap_royale_play_stucco_marble/v-1.jpg',
    desc: 'Natural lime putty finish layered to replicate veined marble slabs and artisanal European stone walls.',
  },
  {
    id: 'ap_royale_play_marmorino',
    productSlug: 'royale-play-marmorino',
    name: 'Royale Play Marmorino',
    brand: 'Asian Paints',
    brandLine: 'Asian Paints Royale Play',
    category: 'interior_texture',
    textureGroup: 'Stucco & Marble',
    subtitle: 'Italian Lime Plaster • Classic Marble Stone Feel',
    previewImage: '/textures/ap_royale_play_marmorino/v-1.jpg',
    desc: 'Authentic breathable mineral plaster creating layered travertine-and-marble depth on living room walls.',
  },
  {
    id: 'ap_royale_play_calcecruda',
    productSlug: 'royale-play-calcecruda',
    name: 'Royale Play Calcecruda',
    brand: 'Asian Paints',
    brandLine: 'Asian Paints Royale Play',
    category: 'interior_texture',
    textureGroup: 'Stucco & Marble',
    subtitle: 'Natural Lime & Clay Plaster • Artisanal Relief',
    previewImage: '/textures/ap_royale_play_calcecruda/v-1.jpg',
    desc: 'Microporous decorative coat crafted with lime hydrate, clay, and marbles for organic warm-toned feature walls.',
  },
  {
    id: 'bp_silk_glamart_stucco',
    productSlug: 'silk-glamart-stucco',
    name: 'Silk GlamArt Stucco',
    brand: 'Berger Paints',
    brandLine: 'Berger Silk GlamArt',
    category: 'interior_texture',
    textureGroup: 'Stucco & Marble',
    subtitle: 'Marbled Italian Stucco • Frosted & Vein Patterns',
    previewImage: '/textures/bp_silk_glamart_stucco/v-1.jpg',
    desc: 'Multi-layered Berger decorative stucco finish producing sculpted marble and crystalline patterns.',
  },
  {
    id: 'ap_royale_play_dune',
    productSlug: 'royale-play-dune',
    name: 'Royale Play Dune',
    brand: 'Asian Paints',
    brandLine: 'Asian Paints Royale Play',
    category: 'interior_texture',
    textureGroup: 'Sand & Dune',
    subtitle: 'Swept Desert Sand • Soft Metallic Shimmer',
    previewImage: '/textures/ap_royale_play_dune/v-1.jpg',
    desc: 'Troweled designer wall texture inspired by wind-swept desert dunes with subtle metallic highlights.',
  },
  {
    id: 'ap_royale_play_safari',
    productSlug: 'royale-play-safari',
    name: 'Royale Play Safari',
    brand: 'Asian Paints',
    brandLine: 'Asian Paints Royale Play',
    category: 'interior_texture',
    textureGroup: 'Sand & Dune',
    subtitle: 'Granular Desert Ridge • Dual-Tone Mineral Grain',
    previewImage: '/textures/ap_royale_play_safari/v-1.jpg',
    desc: 'Iconic water-based granular quartz topcoat creating sculpted sand streaks and rich dual-tone depth.',
  },
  {
    id: 'ap_royale_play_infinitex',
    productSlug: 'royale-play-infinitex',
    name: 'Royale Play Infinitex',
    brand: 'Asian Paints',
    brandLine: 'Asian Paints Royale Play',
    category: 'interior_texture',
    textureGroup: 'Sand & Dune',
    subtitle: 'Textured Plaster Coat • Terra, Weaving & Lattice',
    previewImage: '/textures/ap_royale_play_infinitex/v-1.jpg',
    desc: 'Architectural high-build interior texture combed and sculpted into Terra waves, linen ribs, and custom reliefs.',
  },
  {
    id: 'ap_royale_play_special_effects',
    productSlug: 'royale-play-special-effects',
    name: 'Royale Play Special Effects',
    brand: 'Asian Paints',
    brandLine: 'Asian Paints Royale Play',
    category: 'interior_texture',
    textureGroup: 'Velvet & Vintage',
    subtitle: 'Brush, Ragging, Spatula & Combing Designer Effects',
    previewImage: '/textures/ap_royale_play_special_effects/v-1.jpg',
    desc: 'Classic Asian Paints water-based decorative medium engineered for spatula, ragging, brushing, and colour-wash patterns.',
  },
  {
    id: 'ap_royale_play_velour',
    productSlug: 'royale-play-velour',
    name: 'Royale Play Velour',
    brand: 'Asian Paints',
    brandLine: 'Asian Paints Royale Play',
    category: 'interior_texture',
    textureGroup: 'Velvet & Vintage',
    subtitle: 'Silk-Velvet Decorative Finish • Damask & Mandala Motifs',
    previewImage: '/textures/ap_royale_play_velour/v-1.jpg',
    desc: 'Silky tactile fabric-feel decorative paint delivering delicate damask sheen and directional velvet softness.',
  },
  {
    id: 'bp_glamart_velluto',
    productSlug: 'glamart-italian-collection-velluto',
    name: 'GlamArt Italian Velluto',
    brand: 'Berger Paints',
    brandLine: 'Berger GlamArt Italian',
    category: 'interior_texture',
    textureGroup: 'Velvet & Vintage',
    subtitle: 'Italian Suede Velvet • Directional Light Play',
    previewImage: '/textures/bp_glamart_velluto/v-1.jpg',
    desc: 'Italian suede-velvet decorative wall texture where soft brushed strokes shift tone as light moves.',
  },
  {
    id: 'bp_silk_glamart_vintage',
    productSlug: 'silk-glamart-vintage',
    name: 'Silk GlamArt Vintage',
    brand: 'Berger Paints',
    brandLine: 'Berger Silk GlamArt',
    category: 'interior_texture',
    textureGroup: 'Velvet & Vintage',
    subtitle: 'Tactile Trowel Texture • Rustic Artisan Relief',
    previewImage: '/textures/bp_silk_glamart_vintage/v-1.jpg',
    desc: 'High-build decorative wall texture sculpted with trowels and motif rollers for warm heritage character.',
  },
  {
    id: 'ap_royale_play_archi_concrete',
    productSlug: 'royale-play-archi-concrete',
    name: 'Royale Play Archi Concrete',
    brand: 'Asian Paints',
    brandLine: 'Asian Paints Royale Play',
    category: 'interior_texture',
    textureGroup: 'Concrete & Stone',
    subtitle: 'Architectural Raw Concrete • Urban Loft Texture',
    previewImage: '/textures/ap_royale_play_archi_concrete/v-1.jpg',
    desc: 'Mineral architectural concrete texture recreating raw shuttered cement and authentic micro-pitting.',
  },
  {
    id: 'ap_royale_play_lithos',
    productSlug: 'royale-play-lithos',
    name: 'Royale Play Lithos',
    brand: 'Asian Paints',
    brandLine: 'Asian Paints Royale Play',
    category: 'interior_texture',
    textureGroup: 'Concrete & Stone',
    subtitle: 'Natural Stone Relief • Chiseled Architectural Look',
    previewImage: '/textures/ap_royale_play_lithos/v-1.jpg',
    desc: 'Real stone-inspired interior texture bringing rugged earthy solidity and sculpted mineral grooves.',
  },
  {
    id: 'ap_royale_play_antico',
    productSlug: 'royale-play-antico',
    name: 'Royale Play Antico',
    brand: 'Asian Paints',
    brandLine: 'Asian Paints Royale Play',
    category: 'interior_texture',
    textureGroup: 'Concrete & Stone',
    subtitle: 'Heritage Aged Lime • Mottled Patina Relief',
    previewImage: '/textures/ap_royale_play_antico/v-1.jpg',
    desc: 'Authentic antique mineral finish evoking sun-weathered Tuscan limestone and heirloom wall character.',
  },
  {
    id: 'bp_silk_glamart_stones',
    productSlug: 'silk-glamart-stones-tones',
    name: 'Silk GlamArt Stones & Tones',
    brand: 'Berger Paints',
    brandLine: 'Berger Silk GlamArt',
    category: 'interior_texture',
    textureGroup: 'Concrete & Stone',
    subtitle: 'Mineral Stone Finish • Textured Feature Walls',
    previewImage: '/textures/bp_silk_glamart_stones/v-1.jpg',
    desc: 'Layered natural stone decorative coat designed for rich tactile feature walls in living rooms and foyers.',
  },
  {
    id: 'ap_nilaya_pearlescent',
    productSlug: 'nilaya-arc-pearlescent',
    name: 'Nilaya Arc Pearlescent',
    brand: 'Asian Paints',
    brandLine: 'Asian Paints Nilaya Arc',
    category: 'metallic_special',
    textureGroup: 'Metallic & Pearl',
    subtitle: 'Smooth Limestone Paint • Soft Pearlescent Sheen',
    previewImage: '/textures/ap_nilaya_pearlescent/v-1.jpg',
    desc: 'Smooth organic mineral limestone paint with a silky mother-of-pearl sheen (no rough grit or heavy texture).',
  },
  {
    id: 'ap_royale_play_metallics',
    productSlug: 'royale-play-metallics',
    name: 'Royale Play Metallics',
    brand: 'Asian Paints',
    brandLine: 'Asian Paints Royale Play',
    category: 'metallic_special',
    textureGroup: 'Metallic & Pearl',
    subtitle: 'Metallic Special Effect • Combed, Ragged & Brushed',
    previewImage: '/textures/ap_royale_play_metallics/v-1.jpg',
    desc: 'Water-based metallic pigment finish catching indoor light in brushed, combed, or patina effects.',
  },
  {
    id: 'ap_royale_play_fuso',
    productSlug: 'royale-play-metallo-fuso',
    name: 'Royale Play Metallo Fuso',
    brand: 'Asian Paints',
    brandLine: 'Asian Paints Royale Play',
    category: 'metallic_special',
    textureGroup: 'Metallic & Pearl',
    subtitle: 'Molten Liquid Metal • Burnished Bronze & Ripple',
    previewImage: '/textures/ap_royale_play_fuso/v-1.jpg',
    desc: 'Liquid-metal designer finish producing sculptural bronze ripples, molten weaves, and high-contrast metallic sheen.',
  },
  {
    id: 'ap_royale_play_ironic',
    productSlug: 'royale-play-ironic',
    name: 'Royale Play Ironic',
    brand: 'Asian Paints',
    brandLine: 'Asian Paints Royale Play',
    category: 'metallic_special',
    textureGroup: 'Metallic & Pearl',
    subtitle: 'Oxidized Rust & Patina • Industrial Metallic Paint',
    previewImage: '/textures/ap_royale_play_ironic/v-1.jpg',
    desc: 'Genuine metallic iron-oxide decorative finish recreating natural Corten rust, copper patina, and weathered industrial charm.',
  },
  {
    id: 'bp_glamart_metallica',
    productSlug: 'silk-glamart-metallica',
    name: 'Silk GlamArt Metallica',
    brand: 'Berger Paints',
    brandLine: 'Berger Silk GlamArt',
    category: 'metallic_special',
    textureGroup: 'Metallic & Pearl',
    subtitle: 'Metallic Designer Medium • High-Lustre Accents',
    previewImage: '/textures/bp_glamart_metallica/v-1.jpg',
    desc: 'Slow-drying metallic special-effect glaze creating shimmering foil strokes, veins, and geometric designs.',
  },
  {
    id: 'bp_silk_metallics',
    productSlug: 'silk-metallics',
    name: 'Silk Metallics',
    brand: 'Berger Paints',
    brandLine: 'Berger Silk',
    category: 'metallic_special',
    textureGroup: 'Metallic & Pearl',
    subtitle: 'Pure Metallic Wall Coat • Smooth Lustre Finish',
    previewImage: '/textures/bp_silk_metallics/v-1.jpg',
    desc: 'Ready-to-roll smooth metallic finish offering bold luminous reflections on interior walls and trims.',
  },
  {
    id: 'bp_florentina_glitteratti',
    productSlug: 'florentina-glitteratti',
    name: 'Florentina Glitteratti',
    brand: 'Berger Paints',
    brandLine: 'Berger Florentina',
    category: 'metallic_special',
    textureGroup: 'Metallic & Pearl',
    subtitle: 'Sparkling Mica Mineral Coat • Shimmer Texture',
    previewImage: '/textures/bp_florentina_glitteratti/v-1.jpg',
    desc: 'Decorative mineral texture embedded with sparkling mica flakes that catch bright sunlight and evening lights.',
  },
  {
    id: 'bp_ruff_tuff_pearl',
    productSlug: 'ruff-tuff-pearl',
    name: 'Ruff & Tuff Pearl',
    brand: 'Berger Paints',
    brandLine: 'Berger Ruff & Tuff',
    category: 'metallic_special',
    textureGroup: 'Metallic & Pearl',
    subtitle: 'Pearlescent Exterior Texture • Sunlit Shimmer',
    previewImage: '/textures/bp_ruff_tuff_pearl/v-1.jpg',
    desc: 'Exterior mineral texture finish blending heavy weather protection with subtle pearlescent reflection.',
  },
  {
    id: 'ap_duracast_finetex',
    productSlug: 'apex-duracast-fine-tex',
    name: 'Apex Duracast FineTex',
    brand: 'Asian Paints',
    brandLine: 'Asian Paints Apex Duracast',
    category: 'exterior_texture',
    textureGroup: 'Exterior Stone & Grit',
    subtitle: 'Fine Acrylic Exterior Texture • Roller Stipple',
    previewImage: '/textures/ap_duracast_finetex/v-1.jpg',
    desc: 'Roller-applied silica exterior texture that conceals masonry waves and bridges fine hairline cracks.',
  },
  {
    id: 'ap_duracast_pebbletex',
    productSlug: 'apex-duracast-pebble-tex',
    name: 'Apex Duracast PebbleTex',
    brand: 'Asian Paints',
    brandLine: 'Asian Paints Apex Duracast',
    category: 'exterior_texture',
    textureGroup: 'Exterior Stone & Grit',
    subtitle: 'Pebble Aggregate Exterior • Bubble & Granular Texture',
    previewImage: '/textures/ap_duracast_pebbletex/v-1.jpg',
    desc: 'High-build natural pebble aggregate exterior coating creating rugged bubble-grain relief with extreme crack-bridging.',
  },
  {
    id: 'ap_duracast_dholpurtex',
    productSlug: 'apex-duracast-dholpur-tex',
    name: 'Apex Duracast DholpurTex',
    brand: 'Asian Paints',
    brandLine: 'Asian Paints Apex Duracast',
    category: 'exterior_texture',
    textureGroup: 'Exterior Stone & Grit',
    subtitle: 'Dholpur Stone Relief • Carved Exterior Cladding',
    previewImage: '/textures/ap_duracast_dholpurtex/v-1.jpg',
    desc: 'Acrylic-modified exterior texture recreating dressed Dholpur stone masonry with crisp carved lines.',
  },
  {
    id: 'ap_duracast_swirltex',
    productSlug: 'apex-duracast-swirl-tex',
    name: 'Apex Duracast SwirlTex',
    brand: 'Asian Paints',
    brandLine: 'Asian Paints Apex Duracast',
    category: 'exterior_texture',
    textureGroup: 'Exterior Stone & Grit',
    subtitle: 'Trowel-Engraved Swirl • High-Build Exterior',
    previewImage: '/textures/ap_duracast_swirltex/v-1.jpg',
    desc: 'Heavy exterior silica texture finished with a trowel into circular swirls or directional scratch grooves.',
  },
  {
    id: 'ap_duracast_crosstex',
    productSlug: 'apex-duracast-cross-tex',
    name: 'Apex Duracast CrossTex',
    brand: 'Asian Paints',
    brandLine: 'Asian Paints Apex Duracast',
    category: 'exterior_texture',
    textureGroup: 'Exterior Stone & Grit',
    subtitle: 'Cross-Comb Groove Texture • Architectural Exterior',
    previewImage: '/textures/ap_duracast_crosstex/v-1.jpg',
    desc: 'Quartz-enriched exterior scratch plaster combed diagonally or criss-crossed for crisp geometric facade shadows.',
  },
  {
    id: 'ap_duracast_roughtex',
    productSlug: 'apex-duracast-rough-tex',
    name: 'Apex Duracast RoughTex',
    brand: 'Asian Paints',
    brandLine: 'Asian Paints Apex Duracast',
    category: 'exterior_texture',
    textureGroup: 'Exterior Stone & Grit',
    subtitle: 'Coarse Exterior Plaster • Monsoon & Impact Guard',
    previewImage: '/textures/ap_duracast_roughtex/v-1.jpg',
    desc: 'High-strength coarse mineral aggregate exterior texture built for harsh monsoon facades and boundary walls.',
  },
  {
    id: 'ap_apex_createx',
    productSlug: 'apex-createx-roller-finish',
    name: 'Apex Createx',
    brand: 'Asian Paints',
    brandLine: 'Asian Paints Apex Createx',
    category: 'exterior_texture',
    textureGroup: 'Exterior Stone & Grit',
    subtitle: 'Designer Exterior Patterns • Roller, Dholpur & Scratch',
    previewImage: '/textures/ap_apex_createx/v-1.jpg',
    desc: 'Acrylic polymer-modified exterior texture offering architectural wave grooves, scratch lines, and dressed elevation patterns.',
  },
  {
    id: 'ap_ultima_allura',
    productSlug: 'ultima-allura-torino',
    name: 'Ultima Allura Torino & Venezio',
    brand: 'Asian Paints',
    brandLine: 'Asian Paints Ultima Allura',
    category: 'exterior_texture',
    textureGroup: 'Exterior Stone & Grit',
    subtitle: 'Luxury Italian Exterior Stones • Torino, Venezio & Graniza',
    previewImage: '/textures/ap_ultima_allura/v-1.jpg',
    desc: 'Ultra-durable Italian stone facade system creating Torino brickstone, Venezio trowel finish, and natural Graniza stone elevations.',
  },
  {
    id: 'bp_florentina_sandstone',
    productSlug: 'florentina-sandstone',
    name: 'Florentina Sandstone',
    brand: 'Berger Paints',
    brandLine: 'Berger WeatherCoat Florentina',
    category: 'exterior_texture',
    textureGroup: 'Exterior Stone & Grit',
    subtitle: 'Dressed Sandstone Elevation • UV Exterior Texture',
    previewImage: '/textures/bp_florentina_sandstone/v-1.jpg',
    desc: 'Berger exterior sandstone finish engineered for villa elevations and durable rain-resistant facades.',
  },
  {
    id: 'bp_solitaire_stone',
    productSlug: 'solitaire-stone',
    name: 'Solitaire Stone',
    brand: 'Berger Paints',
    brandLine: 'Berger Solitaire',
    category: 'exterior_texture',
    textureGroup: 'Exterior Stone & Grit',
    subtitle: 'Granite & Natural Stone Coat • High-Build Exterior',
    previewImage: '/textures/bp_solitaire_stone/v-1.jpg',
    desc: 'Berger decorative natural stone coating giving exterior columns and boundary walls a solid masonry finish.',
  },
  {
    id: 'bp_ruff_tuff_scratch',
    productSlug: 'ruff-tuff-scratch',
    name: 'Ruff & Tuff Scratch',
    brand: 'Berger Paints',
    brandLine: 'Berger Ruff & Tuff',
    category: 'exterior_texture',
    textureGroup: 'Exterior Stone & Grit',
    subtitle: 'Coarse Scratch Coat • Coastal Weather Shield',
    previewImage: '/textures/bp_ruff_tuff_scratch/v-1.jpg',
    desc: 'High-build coarse quartz aggregate plaster hiding uneven surfaces and protecting against tropical weather.',
  },
];

export const VISUALIZER_FAQS: SeoFaqItem[] = [
  {
    question: 'Can I upload my own room or house photo in this free paint visualiser?',
    answer:
      'Yes. Switch to the Upload Photo studio inside the Rainbow Paints colour visualiser to upload a photo of your living room, bedroom, kitchen, or exterior facade. One-tap AI wall detection automatically masks walls, ceilings, pillars, trims, and woodwork while excluding windows, furniture, and floors—and you can add unlimited custom surfaces to preview paint shades or textures online free.',
  },
  {
    question: 'How do I use this colour visualizer from a HEX code?',
    answer:
      'Open the Colour & Texture tab inside the visualiser, type or paste any custom #HEX colour code (for example #EAE0D5 or #4F6354), and click any selected wall, ceiling, pillar, trim, woodwork, or roof tile surface to preview it instantly.',
  },
  {
    question: 'Can I try Asian Paints and Berger wall colours online free without downloading an app?',
    answer:
      'Yes. Our browser-based AI home paint visualiser runs 100% free online with no app install or login required. You can test 5,850+ official Asian Paints, Berger Paints, MRF, and RAL shades plus 35+ wall textures directly in your browser.',
  },
  {
    question: 'Can I paint multi-surface exteriors, woodwork, and roof tiles online?',
    answer:
      'Yes. Every architectural scene includes individual surface masks for main body walls, accent walls, ceilings, borders and trims, pillars, compound walls, woodwork doors/cabinetry, and pitched roof tiles so you can build complete designer palettes.',
  },
  {
    question: 'Does the AI paint color visualizer preserve wall shadows and natural lighting?',
    answer:
      'Yes. Our photorealistic blending engine preserves original wall shadows, sunlight highlights, plaster texture grain, and ambient colour temperature (Warm, Daylight, or Cool LED) so colours look natural instead of flat overlays.',
  },
];

export const TEXTURES_CATALOGUE_FAQS: SeoFaqItem[] = [
  {
    question: 'Which wall texture design is best for a modern living room wall?',
    answer:
      'For modern living room feature walls, Asian Paints Royale Play Stucco Marble, Marmorino, Dune, Safari, and Berger GlamArt Italian Velluto are the most popular choices because they create subtle movement under cove lighting without overpowering furniture.',
  },
  {
    question: 'What rustic texture designs work well for interior and outdoor walls?',
    answer:
      'For an earthy rustic texture design on interior walls, Royale Play Calcecruda, Antico, Archi Concrete, and Silk GlamArt Vintage deliver hand-troweled lime and concrete depth. For outdoor walls, Apex Duracast DholpurTex, PebbleTex, and Florentina Sandstone resist monsoon rain and UV fading.',
  },
  {
    question: 'What is the typical texture paint price per square foot in India?',
    answer:
      'Interior texture paint designs like Asian Paints Royale Play or Berger Silk GlamArt typically range from ₹45 to ₹120 per sq. ft. (material plus application), while heavy exterior stone textures like Apex Duracast or Ultima Allura range from ₹35 to ₹160 per sq. ft. depending on thickness and number of coats. Use our Paint Cost Calculator or contact Rainbow Paints Coimbatore for exact wholesale material rates.',
  },
  {
    question: 'Where can I browse the Asian Paints and Berger wall texture catalogue and shades online?',
    answer:
      'Right on this page. Select any finish across Royale Play, Nilaya Arc, Apex Duracast, Berger Silk GlamArt, and WeatherCoat Florentina to inspect official shade combinations, coating build instructions, and open any colour texture design directly in our free Wall Visualizer.',
  },
  {
    question: 'Do texture paints require an emulsion base coat or top coat?',
    answer:
      'It depends on the finish system. Self-tinted lime plasters (like Stucco Mirror and Marmorino) require no emulsion top coat; metallic and dune glazes apply over an emulsion base coat; while exterior relief textures like Apex Duracast FineTex or PebbleTex are over-coated with two coats of any Asian Paints or Berger exterior emulsion shade.',
  },
];

export const COLOURS_CATALOGUE_FAQS: SeoFaqItem[] = [
  {
    question: 'How many paint shades are available in the Rainbow Paints colour catalogue?',
    answer:
      'Our digital shade card includes 5,850+ authentic colours across Asian Paints, Berger Paints, MRF Vapocure, and RAL Classic industrial standards, organized harmoniously by whites, creams, greys, blues, greens, yellows, terracottas, reds, and earth tones.',
  },
  {
    question: 'How can I check an Asian Paints or Berger shade code and test it on my wall?',
    answer:
      'Search any shade name (like Ivory or Morning Glory) or shade code (like L152, 8442, or 8P0201) above, click the swatch tile to view its HEX value and complementary harmonies, or open it directly in our free AI Paint Colour Visualizer.',
  },
  {
    question: 'Can I preview any shade from this catalogue with a HEX code on my own home photo?',
    answer:
      'Yes. Click Visualizer on any colour swatch to launch the Rainbow Paints visualiser pre-loaded with that exact shade HEX and brand code on sample architectural scenes or your own uploaded photo.',
  },
];

export function getVisualizerSeoData() {
  const canonical = `${SITE_ORIGIN}/visualizer`;
  const title = 'Free AI Paint Colour Visualizer – Upload Photo | Rainbow';
  const description =
    'Free AI home paint & colour visualiser. Upload your photo for one-tap AI wall detection, unlimited named surfaces, #HEX codes & 5,850+ Asian Paints & Berger shades.';
  const keywords =
    'paint visualiser, color visualiser, paint color visualizer free, free paint visualiser, paint visualiser AI, AI paint color visualizer, home paint visualiser, paint visualizer upload photo, AI wall detection paint visualizer, color visualizer from hex, Asian Paints colour visualizer online free, paint my house online free, color visualizer app';

  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: 'Rainbow Paints Free AI Home Paint & Colour Visualiser',
      url: canonical,
      applicationCategory: 'DesignApplication',
      operatingSystem: 'Any',
      browserRequirements: 'Requires HTML5 & WebGL support',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'INR',
      },
      featureList: [
        'One-tap AI wall detection on uploaded room or exterior photos (automatically excluding windows, furniture & floors)',
        'Unlimited named surfaces for walls, ceilings, pillars, trims, woodwork & roof tiles',
        'Preview any paint shade directly from a custom #HEX colour code',
        'Test 5,850+ Asian Paints, Berger Paints, MRF & RAL colours online free',
        'Apply 35+ interior & exterior wall texture paint designs with realistic sheen & lighting',
      ],
      description,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` },
        { '@type': 'ListItem', position: 2, name: 'Colour Visualiser', item: canonical },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: VISUALIZER_FAQS.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: { '@type': 'Answer', text: faq.answer },
      })),
    },
  ];

  return { title, description, keywords, canonical, schemas, faqs: VISUALIZER_FAQS };
}

export function getTexturesMainSeoData(categorySlug?: string) {
  const catMeta = categorySlug
    ? TEXTURE_CATEGORY_META.find((c) => c.slug === categorySlug)
    : undefined;

  const canonical = catMeta ? `${SITE_ORIGIN}/textures/${catMeta.slug}` : `${SITE_ORIGIN}/textures`;
  const title = catMeta
    ? catMeta.title
    : 'Wall Texture Paint Designs & Catalogue | Rainbow Paints';
  const description = catMeta
    ? catMeta.description
    : 'Explore 35+ wall texture paint designs for living room & exterior walls. Browse Asian Paints Royale Play & Berger textures, shades & prices online.';
  const keywords = catMeta
    ? catMeta.keywords
    : 'texture for wall, texture paint, texture design for wall, colour texture design for wall, texture paint designs for interior walls, wall texture design for living room, rustic texture design for wall, texture paint outdoor, texture paint price, Asian Paints wall texture catalogue, Berger Silk GlamArt';

  const matchingFinishes = catMeta
    ? TEXTURE_FINISH_SEO_LIST.filter((f) => f.category === catMeta.id)
    : TEXTURE_FINISH_SEO_LIST;

  const breadcrumbItems = [
    { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` },
    { '@type': 'ListItem', position: 2, name: 'Textures & Metallic', item: `${SITE_ORIGIN}/textures` },
  ];
  if (catMeta) {
    breadcrumbItems.push({
      '@type': 'ListItem',
      position: 3,
      name: catMeta.label,
      item: canonical,
    });
  }

  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: catMeta ? catMeta.h1 : 'Wall Texture Paint Catalogue & Designs',
      url: canonical,
      description,
      mainEntity: {
        '@type': 'ItemList',
        numberOfItems: matchingFinishes.length,
        itemListElement: matchingFinishes.slice(0, 20).map((f, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: f.name,
          url: `${SITE_ORIGIN}/textures/${f.productSlug}`,
          image: f.previewImage.startsWith('http') ? f.previewImage : `${SITE_ORIGIN}${f.previewImage}`,
        })),
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbItems,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: TEXTURES_CATALOGUE_FAQS.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: { '@type': 'Answer', text: faq.answer },
      })),
    },
  ];

  return {
    title,
    description,
    keywords,
    canonical,
    catMeta,
    schemas,
    faqs: TEXTURES_CATALOGUE_FAQS,
  };
}

export function findTextureMetaBySlugOrId(slugOrId?: string | null): TextureSeoMeta | undefined {
  if (!slugOrId) return undefined;
  const clean = decodeURIComponent(slugOrId).trim().toLowerCase();
  return TEXTURE_FINISH_SEO_LIST.find(
    (f) => f.productSlug.toLowerCase() === clean || f.id.toLowerCase() === clean
  );
}

export function getTextureFinishSeoData(meta: TextureSeoMeta) {
  const catMeta = TEXTURE_CATEGORY_META.find((c) => c.id === meta.category)!;
  const canonical = `${SITE_ORIGIN}/textures/${meta.productSlug}`;
  const isOutdoor = meta.category === 'exterior_texture';
  const title = `${meta.name} Wall Texture & Shades | Rainbow Paints`;
  const rawDesc = `Explore ${meta.brand} ${meta.name} (${meta.textureGroup}) wall texture designs, coating guide & shade swatches. Preview free on your walls.`;
  const description = rawDesc.length > 158 ? rawDesc.slice(0, 155).trimEnd() + '...' : rawDesc;
  const keywords = `${meta.name}, ${meta.brand} ${meta.name}, ${meta.textureGroup} wall texture, ${
    isOutdoor ? 'texture paint outdoor, exterior wall texture paint' : 'texture design for wall, texture paint designs for interior walls, wall texture design for living room'
  }, colour texture design for wall, texture paint price, ${meta.brand} texture catalogue`;

  const faqs: SeoFaqItem[] = [
    {
      question: `Where is ${meta.name} best applied?`,
      answer: isOutdoor
        ? `${meta.name} by ${meta.brand} is engineered for outdoor elevations, compound walls, balconies, and weather-exposed facades requiring crack-bridging and monsoon resistance.`
        : `${meta.name} by ${meta.brand} (${meta.textureGroup}) is ideal for living room feature walls, TV backdrop walls, bedrooms, dining areas, and decorative interior alcoves.`,
    },
    {
      question: `Can I preview ${meta.name} in different wall colours online before buying?`,
      answer: `Yes. Click "Preview in Visualizer" on this page to test ${meta.name} across neutral room scenes or your own uploaded room photo with Asian Paints, Berger, or custom HEX shades.`,
    },
    {
      question: `How much does ${meta.name} cost with material & application?`,
      answer: `${meta.name} pricing depends on wall square footage, putty base prep, and coat count. Visit Rainbow Paints Coimbatore or use our Paint Calculator to check genuine wholesale material pack pricing.`,
    },
  ];

  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` },
        { '@type': 'ListItem', position: 2, name: 'Textures & Metallic', item: `${SITE_ORIGIN}/textures` },
        { '@type': 'ListItem', position: 3, name: catMeta.label, item: `${SITE_ORIGIN}/textures/${catMeta.slug}` },
        { '@type': 'ListItem', position: 4, name: meta.name, item: canonical },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: { '@type': 'Answer', text: faq.answer },
      })),
    },
  ];

  const image = meta.previewImage.startsWith('http') ? meta.previewImage : `${SITE_ORIGIN}${meta.previewImage}`;
  return { title, description, keywords, canonical, image, catMeta, schemas, faqs };
}

export function getColoursSeoData(params: {
  brandSlug?: string;
  brandName?: string;
  familySlug?: string;
  familyLabel?: string;
  isRootIndex?: boolean;
  isFamilyOnly?: boolean;
  shadeCount?: number;
}) {
  const { brandSlug, brandName, familySlug, familyLabel, isRootIndex, isFamilyOnly, shadeCount } = params;
  const countStr = typeof shadeCount === 'number' && shadeCount > 0 ? shadeCount.toLocaleString() : '5,850+';

  let canonical = `${SITE_ORIGIN}/colours`;
  let title = 'Paint Colour Catalogue – 5,850+ Shades & HEX | Rainbow Paints';
  let description =
    'Browse 5,850+ Asian Paints, Berger, MRF & RAL wall colour shades by family or HEX code. Check shade numbers and preview colours live on your walls free.';
  let keywords =
    'paint colour catalogue, asian paints shade card, berger colour bank, wall paint colours india, hex colour chart, home paint colour visualizer, room wall paint shades, pastel wall colours';

  const breadcrumbItems: { '@type': string; position: number; name: string; item: string }[] = [
    { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` },
    { '@type': 'ListItem', position: 2, name: 'Browse Colours', item: `${SITE_ORIGIN}/colours` },
  ];

  if (isFamilyOnly && familySlug && familyLabel) {
    canonical = `${SITE_ORIGIN}/colours/family/${familySlug}`;
    title = `${familyLabel} Wall Paint Colours & Codes | Rainbow Paints`;
    description = `Explore ${familyLabel.toLowerCase()} paint colours with official shade codes & HEX numbers. Compare Asian Paints, Berger & RAL hues and preview on your walls free.`;
    keywords = `${familyLabel.toLowerCase()} paint colours, ${familyLabel.toLowerCase()} wall paint shades, asian paints ${familySlug}, berger ${familySlug}, shade code hex, wall colour visualizer`;
    breadcrumbItems.push({
      '@type': 'ListItem',
      position: 3,
      name: familyLabel,
      item: canonical,
    });
  } else if (!isRootIndex && brandSlug && brandName) {
    if (familySlug && familyLabel) {
      canonical = `${SITE_ORIGIN}/colours/${brandSlug}/${familySlug}`;
      title = `${brandName} ${familyLabel} (${shadeCount ? `${countStr} Shades` : 'Shade Card'}) | Rainbow`;
      description = `Browse ${countStr} ${brandName} ${familyLabel.toLowerCase()} shades with official codes and HEX values. Preview every shade online free in our room colour visualiser.`;
      keywords = `${brandName} ${familyLabel.toLowerCase()}, ${brandName} shade card, ${brandName} ${familySlug} paint colour codes, ${brandName} wall colours, hex colour visualizer`;
      breadcrumbItems.push({
        '@type': 'ListItem',
        position: 3,
        name: brandName,
        item: `${SITE_ORIGIN}/colours/${brandSlug}`,
      });
      breadcrumbItems.push({
        '@type': 'ListItem',
        position: 4,
        name: familyLabel,
        item: canonical,
      });
    } else {
      canonical = `${SITE_ORIGIN}/colours/${brandSlug}`;
      title = `${brandName} Colour Catalogue & Shade Card | Rainbow Paints`;
      description = `Explore ${countStr} ${brandName} wall colour shades with official codes and HEX lookup. Filter by tonal family and preview free in our AI colour visualiser.`;
      keywords = `${brandName} colour catalogue, ${brandName} shade card, ${brandName} paint colour codes, ${brandName} colour visualizer, wall paint shades`;
      breadcrumbItems.push({
        '@type': 'ListItem',
        position: 3,
        name: brandName,
        item: canonical,
      });
    }
  }

  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: title.replace(/\s*\|.*$/, ''),
      url: canonical,
      description,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbItems,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: COLOURS_CATALOGUE_FAQS.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: { '@type': 'Answer', text: faq.answer },
      })),
    },
  ];

  return { title, description, keywords, canonical, schemas, faqs: COLOURS_CATALOGUE_FAQS };
}

export const COLOR_PICKER_FAQS: SeoFaqItem[] = [
  {
    question: 'How do I find the exact Asian Paints equivalent of a Berger, MRF, or RAL shade?',
    answer:
      'Select the Brand Shade tab above, search any Berger, Asian Paints, MRF, or RAL shade by name or code, and our CIEDE2000 perceptual colour engine immediately shows the closest matching shades in every other brand with side-by-side comparison swatches and match percentage.',
  },
  {
    question: 'Can I upload a photo of my room, sofa, tile, or wall to match paint colours across all brands?',
    answer:
      'Yes. Switch to the Upload Photo tab to upload any image from your phone or computer. Tap or drag anywhere on the photo—or click any of the auto-detected palette swatches—to see the closest Asian Paints, Berger Paints, MRF, and RAL Classic paint matches instantly.',
  },
  {
    question: 'Does the photo colour picker upload my personal photos to a server?',
    answer:
      'No. All photo colour sampling, pixel averaging, and dominant palette extraction run 100% privately inside your browser with zero image uploads or wait times.',
  },
  {
    question: 'How accurate are cross-brand paint colour matches (Delta-E / CIEDE2000)?',
    answer:
      'We calculate true perceptual colour distance using the industry-standard CIEDE2000 (ΔE₀₀) formula. A ΔE under 1.6 is virtually indistinguishable to the human eye, and under 3.6 is a very close match. Because screen lighting varies, always confirm critical shades against a physical fan deck or computerized tinting at Rainbow Paints.',
  },
];

export function getColorPickerSeoData() {
  const canonical = `${SITE_ORIGIN}/color-picker`;
  const title = 'Paint Colour Picker & Cross-Brand Matcher – Upload Photo | Rainbow';
  const description =
    'Free paint colour picker & cross-brand shade matcher. Match any Asian Paints, Berger, MRF or RAL shade across brands or upload a photo to find exact paint matches.';
  const keywords =
    'paint color picker, cross brand paint matcher, asian paints to berger shade converter, berger to asian paints equivalent, upload photo color picker paint, match wall color from photo, RAL to asian paints converter, hex to asian paints shade finder, color matcher from image';

  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: 'Rainbow Paints Cross-Brand Colour Picker & Photo Shade Matcher',
      url: canonical,
      applicationCategory: 'DesignApplication',
      operatingSystem: 'Any',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'INR',
      },
      featureList: [
        'Cross-brand paint shade conversion across Asian Paints, Berger Paints, MRF Paints & RAL Classic',
        'Upload any room or inspiration photo with live tap/drag eyedropper & automatic palette extraction',
        'Perceptual CIEDE2000 (Delta-E) colour accuracy scoring with side-by-side split swatch comparisons',
        'Custom HEX, RGB & 2D colour wheel picker with direct Room Visualizer launch',
      ],
      description,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` },
        { '@type': 'ListItem', position: 2, name: 'Browse Colours', item: `${SITE_ORIGIN}/colours` },
        { '@type': 'ListItem', position: 3, name: 'Colour Picker & Matcher', item: canonical },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: COLOR_PICKER_FAQS.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: { '@type': 'Answer', text: faq.answer },
      })),
    },
  ];

  return { title, description, keywords, canonical, schemas, faqs: COLOR_PICKER_FAQS };
}

export interface HyperLocalNeighborhood {
  slug: string;
  label: string;
  fullName: string;
  postalCode: string;
  localContext: string;
}

export const TEXTURE_SERVICE_NEIGHBORHOODS: HyperLocalNeighborhood[] = [
  {
    slug: 'coimbatore',
    label: 'Coimbatore',
    fullName: 'Coimbatore',
    postalCode: '641009',
    localContext: 'homes, luxury villas, apartments, and commercial showrooms across Coimbatore',
  },
  {
    slug: 'rs-puram-coimbatore',
    label: 'RS Puram',
    fullName: 'RS Puram, Coimbatore',
    postalCode: '641002',
    localContext: 'heritage bungalows, luxury residences, and boutique showrooms in RS Puram',
  },
  {
    slug: 'race-course-coimbatore',
    label: 'Race Course',
    fullName: 'Race Course, Coimbatore',
    postalCode: '641018',
    localContext: 'architectural villas, premium penthouses, and executive spaces along Race Course Road',
  },
  {
    slug: 'peelamedu-coimbatore',
    label: 'Peelamedu',
    fullName: 'Peelamedu, Coimbatore',
    postalCode: '641004',
    localContext: 'modern high-rise apartments, designer homes, and offices in Peelamedu & Hopes',
  },
  {
    slug: 'saravanampatti-coimbatore',
    label: 'Saravanampatti',
    fullName: 'Saravanampatti, Coimbatore',
    postalCode: '641035',
    localContext: 'gated community villas, IT corridor apartments, and contemporary interiors in Saravanampatti',
  },
  {
    slug: 'saibaba-colony-coimbatore',
    label: 'Saibaba Colony',
    fullName: 'Saibaba Colony, Coimbatore',
    postalCode: '641011',
    localContext: 'independent houses, renovated living rooms, and duplex homes in Saibaba Colony',
  },
  {
    slug: 'gandhipuram-coimbatore',
    label: 'Gandhipuram',
    fullName: 'Gandhipuram, Coimbatore',
    postalCode: '641012',
    localContext: 'central Coimbatore residences, retail studios, and commercial offices around Gandhipuram & Kattoor',
  },
  {
    slug: 'vadavalli-coimbatore',
    label: 'Vadavalli',
    fullName: 'Vadavalli, Coimbatore',
    postalCode: '641041',
    localContext: 'foothill independent villas, courtyard homes, and weather-exposed exteriors in Vadavalli',
  },
  {
    slug: 'ramanathapuram-coimbatore',
    label: 'Ramanathapuram',
    fullName: 'Ramanathapuram, Coimbatore',
    postalCode: '641045',
    localContext: 'family homes, modern apartments, and commercial fronts across Ramanathapuram & Trichy Road',
  },
  {
    slug: 'singanallur-coimbatore',
    label: 'Singanallur',
    fullName: 'Singanallur, Coimbatore',
    postalCode: '641005',
    localContext: 'residential communities, new builds, and renovated apartments in Singanallur',
  },
  {
    slug: 'thudiyalur-coimbatore',
    label: 'Thudiyalur',
    fullName: 'Thudiyalur, Coimbatore',
    postalCode: '641034',
    localContext: 'newly built villas, gated layouts, and duplex homes along Mettupalayam Road & Thudiyalur',
  },
  {
    slug: 'kovaipudur-coimbatore',
    label: 'Kovaipudur',
    fullName: 'Kovaipudur, Coimbatore',
    postalCode: '641042',
    localContext: 'breezy hillside villas, retirement homes, and weatherproof facades in Kovaipudur',
  },
  {
    slug: 'avinashi-road-coimbatore',
    label: 'Avinashi Road',
    fullName: 'Avinashi Road, Coimbatore',
    postalCode: '641014',
    localContext: 'flagship showrooms, corporate offices, and luxury residential towers on Avinashi Road',
  },
  {
    slug: 'pollachi',
    label: 'Pollachi',
    fullName: 'Pollachi, Coimbatore',
    postalCode: '642001',
    localContext: 'farmhouse villas, heritage bungalows, and modern residences across Pollachi',
  },
  {
    slug: 'mettupalayam',
    label: 'Mettupalayam',
    fullName: 'Mettupalayam, Coimbatore',
    postalCode: '641301',
    localContext: 'independent houses, resort estates, and exterior villa elevations in Mettupalayam',
  },
  {
    slug: 'tiruppur',
    label: 'Tiruppur',
    fullName: 'Tiruppur',
    postalCode: '641601',
    localContext: 'designer residences, export offices, and luxury bungalows across Tiruppur',
  },
];

export function resolveTextureServiceLocation(locationSlug?: string): {
  slug?: string;
  shortLabel: string;
  locationName: string;
  postalCode: string;
  localContext: string;
} {
  if (!locationSlug) {
    const def = TEXTURE_SERVICE_NEIGHBORHOODS[0];
    return {
      slug: undefined,
      shortLabel: def.label,
      locationName: def.fullName,
      postalCode: def.postalCode,
      localContext: def.localContext,
    };
  }
  const cleanSlug = locationSlug.toLowerCase().trim();
  const matched = TEXTURE_SERVICE_NEIGHBORHOODS.find((n) => n.slug === cleanSlug);
  if (matched) {
    return {
      slug: matched.slug,
      shortLabel: matched.label,
      locationName: matched.fullName,
      postalCode: matched.postalCode,
      localContext: matched.localContext,
    };
  }
  const rawName = cleanSlug.replace(/-/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase());
  const shortLabel = rawName.replace(/\s*Coimbatore$/i, '').trim() || 'Coimbatore';
  const locationName = rawName.toLowerCase().includes('coimbatore')
    ? rawName
    : `${rawName}, Coimbatore`;
  return {
    slug: cleanSlug,
    shortLabel,
    locationName,
    postalCode: '641009',
    localContext: `homes, villas, apartments, and offices in ${locationName}`,
  };
}

export function getTextureServiceSeoData(locationSlug?: string) {
  const loc = resolveTextureServiceLocation(locationSlug);
  const canonical = loc.slug
    ? `${SITE_ORIGIN}/services/texture-design-painting/${loc.slug}`
    : `${SITE_ORIGIN}/services/texture-design-painting`;

  const title =
    loc.shortLabel === 'Coimbatore'
      ? 'Texture Design Painting Services in Coimbatore | Rainbow'
      : `Wall Texture Painters in ${loc.shortLabel}, Coimbatore | Rainbow`;

  const rawDesc = `Expert wall texture painting services in ${loc.locationName}. Limewash, Venetian stucco, Royale Play, raw concrete & exterior textures from ₹45/sq.ft. Free visit!`;
  const description = rawDesc.length > 160 ? rawDesc.slice(0, 157).trimEnd() + '...' : rawDesc;

  const keywords = [
    `wall texture painting services in ${loc.locationName}`,
    `texture design painting ${loc.shortLabel}`,
    `wall texture painters near me ${loc.shortLabel}`,
    `Asian Paints Royale Play painters ${loc.shortLabel}`,
    `limewash wall texture ${loc.shortLabel}`,
    `Venetian stucco marble texture painters Coimbatore`,
    `concrete finish accent wall ${loc.shortLabel}`,
    `wabi sabi lime plaster wall paint Coimbatore`,
    `living room TV unit accent wall texture design`,
    `Berger Silk GlamArt applicators Coimbatore`,
    `exterior wall texture DholpurTex Apex Duracast Coimbatore`,
    `texture painting price per sq ft Coimbatore`,
  ].join(', ');

  const faqs: SeoFaqItem[] = [
    {
      question: `What is the wall texture painting cost per sq.ft in ${loc.locationName}?`,
      answer: `In ${loc.locationName}, standard interior texture designs and Asian Paints Royale Play effects start at ₹45–₹110 per sq.ft, trending Limewash & Wabi-Sabi matte finishes range from ₹70–₹120 per sq.ft, Raw Concrete & Velvet Suede finishes cost ₹65–₹130 per sq.ft, and multi-layer Italian Venetian Stucco / Mirror Marble finishes range from ₹95–₹160 per sq.ft (including genuine dealer materials and certified artisan labor).`,
    },
    {
      question: `Which wall texture designs are trending for living rooms and bedrooms in ${loc.shortLabel}?`,
      answer: `For living room TV unit backdrops and main sofa accent walls in ${loc.shortLabel}, Raw Architectural Concrete, Royale Play Dune/Safari Metallics, and Italian Stucco Marble are the top choices. For calm, breathable bedrooms, organic Limewash (Calcecruda & Nilaya Arc Pearlescent) and Velvet Suede textures in warm beige, greige, and sage tones are heavily preferred.`,
    },
    {
      question: `Do you provide trained Asian Paints Royale Play and Berger Silk GlamArt applicators in ${loc.locationName}?`,
      answer: `Yes. Rainbow Paints & Hardwares connects you with brand-trained texture artisans who specialize in trowel stucco, limewash brushwork, metallic glazing, and exterior stone relief—backed by 100% genuine factory-sealed materials supplied directly from our Kattoor, Coimbatore dealership.`,
    },
    {
      question: `Can I see physical texture sample swatches or preview designs on my room wall before starting?`,
      answer: `Yes. During our free on-site visit in ${loc.locationName}, our supervisor brings physical texture boards and fan decks, and can also arrange a sample wall patch. You can also preview 35+ Royale Play, Nilaya Arc, and Berger textures live on your own photo using our free online Room Visualiser.`,
    },
    {
      question: `Which exterior texture paints resist Coimbatore sun and monsoon rain best?`,
      answer: `For exterior villa elevations, pillars, and compound walls in ${loc.locationName}, we recommend high-build acrylic quartz systems such as Asian Paints Apex Duracast (FineTex, DholpurTex, PebbleTex, SwirlTex), Ultima Allura Italian stone finishes, and Berger WeatherCoat Florentina Sandstone—over-coated with weatherproof exterior emulsion for crack-bridging and 7–10 year UV durability.`,
    },
    {
      question: `How long does it take to paint a living room accent wall or full villa texture project?`,
      answer: `A single living room or bedroom accent wall (100–250 sq.ft) is typically completed in 2 to 3 days, including dust-free putty leveling, primer drying, multi-coat trowel/brush texture application, and protective topcoat curing. Larger villa exteriors or multi-room texture projects take 4 to 7 days.`,
    },
  ];

  const breadcrumbItems = [
    { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` },
    { '@type': 'ListItem', position: 2, name: 'Painting Services', item: `${SITE_ORIGIN}/painting-services` },
    {
      '@type': 'ListItem',
      position: 3,
      name: 'Texture Design Painting',
      item: `${SITE_ORIGIN}/services/texture-design-painting`,
    },
  ];
  if (loc.slug) {
    breadcrumbItems.push({
      '@type': 'ListItem',
      position: 4,
      name: loc.locationName,
      item: canonical,
    });
  }

  const image = `${SITE_ORIGIN}/textures/ap_royale_play_stucco/v-1.jpg`;

  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: `Wall Texture Design Painting Services in ${loc.locationName}`,
      serviceType: 'Wall Texture Design & Decorative Painting Service',
      url: canonical,
      image,
      description,
      provider: {
        '@type': ['LocalBusiness', 'HomeAndConstructionBusiness', 'PaintStore'],
        '@id': `${SITE_ORIGIN}/#organization`,
        name: 'Rainbow Paints & Hardwares',
        image: `${SITE_ORIGIN}/store-front.webp`,
        telephone: '+918072442930',
        priceRange: '₹₹',
        address: {
          '@type': 'PostalAddress',
          streetAddress: '54 Cox Street, Kattoor',
          addressLocality: 'Coimbatore',
          addressRegion: 'Tamil Nadu',
          postalCode: '641009',
          addressCountry: 'IN',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: 11.0168,
          longitude: 76.9558,
        },
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
            opens: '08:30',
            closes: '20:30',
          },
        ],
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: '4.8',
          reviewCount: '284',
        },
      },
      areaServed: [
        { '@type': 'Place', name: loc.locationName },
        { '@type': 'City', name: 'Coimbatore' },
      ],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: `Trending Wall Texture Finishes in ${loc.locationName}`,
        itemListElement: [
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Asian Paints Royale Play & Metallic Accent Wall Texture',
            },
            priceSpecification: {
              '@type': 'UnitPriceSpecification',
              priceCurrency: 'INR',
              minPrice: 55,
              maxPrice: 115,
              unitText: 'sq.ft',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Organic Limewash & Wabi-Sabi Mineral Plaster Wall Finish',
            },
            priceSpecification: {
              '@type': 'UnitPriceSpecification',
              priceCurrency: 'INR',
              minPrice: 70,
              maxPrice: 120,
              unitText: 'sq.ft',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Italian Venetian Stucco & Mirror Marble Wall Texture',
            },
            priceSpecification: {
              '@type': 'UnitPriceSpecification',
              priceCurrency: 'INR',
              minPrice: 95,
              maxPrice: 160,
              unitText: 'sq.ft',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Raw Architectural Concrete & Micro-Cement Accent Wall',
            },
            priceSpecification: {
              '@type': 'UnitPriceSpecification',
              priceCurrency: 'INR',
              minPrice: 75,
              maxPrice: 130,
              unitText: 'sq.ft',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Exterior Elevation Stone, DholpurTex & Rustic Grit Texture',
            },
            priceSpecification: {
              '@type': 'UnitPriceSpecification',
              priceCurrency: 'INR',
              minPrice: 45,
              maxPrice: 140,
              unitText: 'sq.ft',
            },
          },
        ],
      },
      offers: {
        '@type': 'AggregateOffer',
        priceCurrency: 'INR',
        lowPrice: '45',
        highPrice: '160',
        offerCount: '6',
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbItems,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: { '@type': 'Answer', text: faq.answer },
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'HowTo',
      name: `How Our Wall Texture Painting Process Works in ${loc.locationName}`,
      description: `Five-step professional texture wall painting workflow in ${loc.locationName} with genuine Asian Paints and Berger materials.`,
      step: [
        {
          '@type': 'HowToStep',
          position: 1,
          name: 'Free Laser Site Visit & Physical Swatch Selection',
          text: `Our Coimbatore supervisor visits your site in ${loc.locationName} for exact laser measurement, dampness check, and physical texture board & shade consultation.`,
        },
        {
          '@type': 'HowToStep',
          position: 2,
          name: 'Furniture Masking & Dust-Free Wall Preparation',
          text: 'Full floor and furniture protection followed by mechanized dust-free sanding, 2 coats of Birla/Asian Paints wall putty, and alkali-resistant primer.',
        },
        {
          '@type': 'HowToStep',
          position: 3,
          name: 'Artisan Base Coat & Handcrafted Texture Layering',
          text: 'Brand-trained texture applicators apply precision Venetian steel-trowel stucco, cross-brushed limewash, concrete relief, or Royale Play metallic weaves.',
        },
        {
          '@type': 'HowToStep',
          position: 4,
          name: 'Protective Topcoat, Burnishing & Glaze',
          text: 'Optional metallic glaze, beeswax/clear sealer burnishing, or weatherproof exterior emulsion topcoat to lock in sheen, stain resistance, and UV durability.',
        },
        {
          '@type': 'HowToStep',
          position: 5,
          name: 'Lighting Inspection & Spotless Handover',
          text: 'Final finish check under natural and warm cove lighting followed by complete unmasking and post-painting cleanup.',
        },
      ],
    },
  ];

  return {
    loc,
    title,
    description,
    keywords,
    canonical,
    image,
    schemas,
    faqs,
  };
}


