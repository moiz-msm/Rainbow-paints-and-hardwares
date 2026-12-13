import { applyStandardEnamelIndustrialShades } from "./constants/industrialEnamelShades";

export const topCategories = ["All Categories", "Home Paint", "Industrial", "Adhesives", "Power Tools"];

export const subCategories: Record<string, string[]> = {
  "Home Paint": [
    "All Home Paint",
    "Interior Paint",
    "Interior Texture",
    "Exterior Paint",
    "Exterior Texture",
    "Primers",
    "Waterproofing",
    "Wood Finishes",
    "Enamel Paint",
    "Painting Tools",
    "Thinners & Solvents",
    "Tile Adhesives"
  ],
  "Power Tools": [
    "All Power Tools",
    "Power Tools"
  ],
  Industrial: [
    "Industrial Paint and Coatings",
    "PU Paint",
    "Epoxy Paint",
    "Synthetic Enamels"
  ],
  Adhesives: [
    "All Adhesives",
    "Wood Adhesives",
    "Synthetic Resin",
    "Contact Adhesives"
  ]
};

export const brands = [
  "All Brands",
  "Asian Paints",
  "Berger Paints",
  "Dr. Fixit",
  "Fosroc",
  "MRF Vapocure",
  "PPG Asian Paints",
  "Astral Gem",
  "Duco",
  "Indigo Paints",
  "Sheenlac",
  "Fevicol",
  "Just Spray",
  "Birla White",
  "Ajax",
  "Bawa",
  "Jaya",
  "Gorila",
  "Local"
];

export interface BrandDetail {
  name: string;
  logo: string;
  description: string;
  tags: string[];
  isAuthorised: boolean;
}

export const brandDetails: BrandDetail[] = [
  {
    name: "Asian Paints",
    logo: "https://upload.wikimedia.org/wikipedia/en/e/e2/Asian_paints_logo.svg",
    description:
      "India's #1 paint brand — Royale luxury emulsions, Apex exterior & Teflon technology trusted by millions of homes.",
    tags: ["Interior", "Exterior", "Primer"],
    isAuthorised: true
  },

  {
    name: "Berger Paints",
    logo: "https://upload.wikimedia.org/wikipedia/commons/3/31/Berger.png",
    description:
      "Premium Silk luxury emulsions & WeatherCoat exterior series. Value leader in India's premium paint segment.",
    tags: ["Silk Range", "Weathercoat", "Distemper"],
    isAuthorised: true
  },

  {
    name: "Dr. Fixit",
    logo: "https://www.drfixit.co.in/web/images/web-logo.png",
    description:
      "The trusted name in structural waterproofing and construction chemicals for permanent protection against water damage.",
    tags: ["Waterproofing", "Roofseal", "Bathseal"],
    isAuthorised: true
  },

  {
    name: "Fosroc",
    logo: "https://www.fosroc.com/_resources/themes/fosroc/assets/img/header-logo.svg",
    description:
      "World-leading construction chemicals — Brushbond waterproofing, Conplast admixtures, Conbextra non-shrink grouts, Renderoc repair mortars, Nitotile adhesives & Nitoflor industrial epoxy floorings.",
    tags: ["Waterproofing", "Grouts", "Tile Adhesives", "Epoxy Flooring", "Admixtures"],
    isAuthorised: true
  },

  {
    name: "MRF Vapocure",
    logo: "https://www.mrfpaint.com/wp-content/uploads/2024/11/mrf-logo-1.png",
    description:
      "Engineering-grade high-performance polyurethane (PU) wood, metal, wall, and specialty coatings by MRF for ultimate protection and durability.",
    tags: ["WoodCoat", "MetalCoat", "WallCoat", "Polyurethane"],
    isAuthorised: true
  },

  {
    name: "PPG Asian Paints",
    logo: "/assets/aistudio/apppg_logo_1x_abef9859.webp",
    description:
      "Joint venture between PPG Industries USA and Asian Paints offering world-class industrial, protective, automotive, and specialized wood/metal coatings.",
    tags: ["Industrial", "Protective", "Putty", "Coatings"],
    isAuthorised: true
  },

  {
    name: "Astral Gem",
    logo: "/assets/aistudio/blackLogo_697c8554.svg",
    description:
      "Astral Gem (by Astral Paints) offers high-performance industrial coatings, synthetic primers, hammertone finishes, floorcoat enamels, and heavy-duty protective paints for superior durability.",
    tags: ["Industrial", "Hammertone", "Floorcoat", "Primers"],
    isAuthorised: true
  },

  {
    name: "Duco",
    logo: "/assets/aistudio/7a3f9380-55d1-4f63-b73a-3bbdfd48b1c5_e61adfe1.webp",
    description:
      "Legendary nitrocellulose (NC) automotive lacquers, enamels, thinners, and surfacer primers by Duco for mirror-gloss automotive and industrial finishing.",
    tags: ["Automotive", "NC Lacquer", "Enamel", "Thinner", "Primer"],
    isAuthorised: true
  },

  {
    name: "Indigo Paints",
    logo: "/assets/aistudio/images_020822f5.webp",
    description:
      "One of India's fastest growing decorative paint brands offering innovative specialty products including metallic emulsions, floor coats, ceiling coats, and unique differentiators.",
    tags: ["Specialty", "Metallic", "Floor Coat", "Ceiling Coat", "Innovative"],
    isAuthorised: true
  },

  {
    name: "Sheenlac",
    logo: "https://sheenlac.com/assets/images/sheenlac_logo.png",
    description:
      "India's wood-finishing pioneer — premium wood coatings, stains, NC thinners, wood polish, and paint removers of exceptional grade.",
    tags: ["Wood Polish", "NC Thinner", "Stainer", "Paint Remover"],
    isAuthorised: true
  },

  {
    name: "Fevicol",
    logo: "https://upload.wikimedia.org/wikipedia/en/0/05/Fevicol_brand_logo.png",
    description:
      "India's most trusted adhesive brand. High-performance synthetic resin and contact adhesives for woodworking, laminates, and general purposes.",
    tags: ["Adhesives", "Wood Glue", "Synthetic Resin", "Pidilite"],
    isAuthorised: true
  },

  {
    name: "Just Spray",
    logo: "https://justspray.in/wp-content/uploads/2024/10/JustSpray-logo-a-1024x518.png",
    description:
      "Premium JS1 aerosol spray paint. High-performance quick-drying formula offering professional finish in classic, metallic, fluorescent, and primer variations.",
    tags: ["JS1", "Spray Paint", "Aerosol"],
    isAuthorised: true
  },

  {
    name: "Birla White",
    logo: "https://www.birlawhite.com/logo.svg",
    description:
      "India's largest manufacturer of White Cement and WallCare Putty, providing the whitest white cement for beautiful and enduring structures.",
    tags: ["Putty", "White Cement", "Primers"],
    isAuthorised: true
  },

  {
    name: "Ajax",
    logo: "https://m.media-amazon.com/images/I/71DPemfY7hL.jpg",
    description:
      "Superior quality abrasive materials — waterproof water emery papers and red dry emery papers for smooth surface preparation.",
    tags: ["Emery Paper", "Abrasives", "Sanding Paper", "Rolls"],
    isAuthorised: true
  },

  {
    name: "Bawa",
    logo: "https://placehold.co/400x400/1976D2/FFFFFF/png?text=Bawa",
    description:
      "Premium painter-grade paint brushes including Joker, Prince, Touchwood and Snowcem series built for absolute application control.",
    tags: ["Joker Brush", "Prince Brush", "Touchwood Brush", "Snowcem Brush"],
    isAuthorised: true
  },

  {
    name: "Jaya",
    logo: "https://placehold.co/400x400/388E3C/FFFFFF/png?text=Jaya",
    description:
      "High-density Diamond series painting brushes crafted for even distribution, zero hair loss, and beautiful streak-free coat results.",
    tags: ["Diamond Brush", "Painting Brushes", "Brushes"],
    isAuthorised: true
  },

  {
    name: "Gorila",
    logo: "https://placehold.co/400x400/795548/FFFFFF/png?text=Gorila",
    description:
      "Vibrant high-pigmentation cement color oxide powders. Superior UV stability and perfect shade formulation for all architectural mixes.",
    tags: ["Cement Oxide", "Oxide Powder", "Color Powder"],
    isAuthorised: true
  },

  {
    name: "Local",
    logo: "https://placehold.co/400x400/9E9E9E/FFFFFF/png?text=Local",
    description:
      "Distributor-selected general hardware essentials, pure unbranded mineral solvents, rollers, and painting trays of trade quality.",
    tags: ["Turpentine Oil", "Cotton Waste", "Masking Tape", "Painting Rollers"],
    isAuthorised: false
  }
];

const rawMockProducts = [

  {
    "id": 9005,
    "name": "Fevicol Hi Per",
    "description": "Fevicol Hi Per is a high performance, waterproof synthetic resin adhesive with advanced Anti-Bubble Technology. Ideal for premium woodworking and boiling water resistance.",
    "brand": "Fevicol",
    "topCategory": "Adhesives",
    "subCategory": "Wood Adhesives",
    "price": "₹ 420.00",
    "properties": [
      "Advanced Anti-Bubble Technology",
      "Superior Waterproofing (BWR grade)",
      "High grab and fast setting",
      "Premium woodworking"
    ],
    "sizes": [1, 2, 5, 10, 20, 50],
    "unit": "kg",
    "popular": true,
    "image": "https://m.media-amazon.com/images/I/51MP76opUDL.jpg"
  },
  {
    "id": 9006,
    "name": "Fevicol Probond",
    "description": "Fevicol Probond is a specialized adhesive designed for bonding PVC and acrylic laminates to wood and plywood. Ensures zero bubbling and strong permanent bonds for difficult surfaces.",
    "brand": "Fevicol",
    "topCategory": "Adhesives",
    "subCategory": "Wood Adhesives",
    "price": "₹ 350.00",
    "properties": [
      "Bonds PVC/Acrylic to wood",
      "Zero bubbling guaranteed",
      "No clamping required",
      "High temperature resistance"
    ],
    "sizes": [1, 2, 5, 10, 20],
    "unit": "kg",
    "popular": false,
    "image": "https://m.media-amazon.com/images/I/51MY-e7aD1L.jpg"
  },
  {
    "id": 9007,
    "name": "Fevicol Speedx",
    "description": "Fevicol Speedx is a fast-setting synthetic resin adhesive for rapid woodworking. It grips fast and reduces clamping time, making it ideal for quick furniture manufacturing.",
    "brand": "Fevicol",
    "topCategory": "Adhesives",
    "subCategory": "Wood Adhesives",
    "price": "₹ 320.00",
    "properties": [
      "Fast setting in 2 hours",
      "High initial grab",
      "Reduces clamping time",
      "High strength wood bonding"
    ],
    "sizes": [1, 5, 10, 20, 50],
    "unit": "kg",
    "popular": false,
    "image": "https://m.media-amazon.com/images/I/51XQHc4lYLL.jpg"
  },

  {
    "id": 9001,
    "name": "Fevicol SH",
    "description": "Fevicol SH is a synthetic resin adhesive intended for woodworking and various materials where one of the surfaces to be bonded is porous. SH strongly binds wood, plywood, laminate, veneers, MDF and all types of boards.",
    "brand": "Fevicol",
    "topCategory": "Adhesives",
    "subCategory": "Wood Adhesives",
    "price": "₹ 290.00",
    "properties": [
      "Unsurpassed bonding strength",
      "Resistant to water and heat",
      "Economical in long run",
      "Suitable for woodworking"
    ],
    "sizes": [1, 2, 5, 10, 20, 50],
    "unit": "kg",
    "popular": true,
    "image": "https://m.media-amazon.com/images/I/51T6-pkLNNL._SL1000_.jpg"
  },
  {
    "id": 9002,
    "name": "Fevicol Marine",
    "description": "Fevicol Marine is a waterproof synthetic resin adhesive tailored for plywood to plywood bonding. Provides excellent water resistance (up to 48 hours of boiling water) and sets in a short time.",
    "brand": "Fevicol",
    "topCategory": "Adhesives",
    "subCategory": "Wood Adhesives",
    "price": "₹ 380.00",
    "properties": [
      "Waterproof Adhesive",
      "Marine grade",
      "Termite and Borer resistant",
      "Fast setting"
    ],
    "sizes": [1, 2, 5, 10, 20, 50],
    "unit": "kg",
    "popular": true,
    "image": "https://m.media-amazon.com/images/I/41M-Avc4IoL.jpg"
  },
  {
    "id": 9003,
    "name": "Fevicol SR 998",
    "description": "Fevicol SR 998 is a premium quality synthetic rubber based contact adhesive. Provides high initial grab, fast drying and excellent heat resistance. Ideal for vertical lamination.",
    "brand": "Fevicol",
    "topCategory": "Adhesives",
    "subCategory": "Contact Adhesives",
    "price": "₹ 350.00",
    "properties": [
      "High initial grab",
      "Heat resistant up to 120°C",
      "Fast drying",
      "Toluene free"
    ],
    "sizes": [1, 5, 25],
    "unit": "L",
    "popular": false,
    "image": "https://m.media-amazon.com/images/I/51uSaM1pXOL.jpg"
  },
  {
    "id": 9004,
    "name": "Fevicol HeatX",
    "description": "Fevicol HeatX is a heat resistant contact adhesive. It offers excellent resistance to heat and is very quick to bond, requiring no sustained pressure.",
    "brand": "Fevicol",
    "topCategory": "Adhesives",
    "subCategory": "Contact Adhesives",
    "price": "₹ 395.00",
    "properties": [
      "High heat resistance",
      "Fast setting",
      "Ideal for curved surfaces",
      "High coverage"
    ],
    "sizes": [1, 5, 25],
    "unit": "L",
    "popular": false,
    "image": "https://m.media-amazon.com/images/I/61KB34kxuSL.jpg"
  },
  {
    "id": 1023,
    "name": "Apex Ezytex",
    "description": "Apex Ezytex is a modified acrylic, dolomite-based product used to create innovative trowel-based patterns for interior and exterior walls. It hides fine cracks and features an anti-algal formula.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Exterior Texture",
    "price": "₹ 60.00",
    "properties": [
      "Dolomite Based",
      "Innovative Patterns",
      "Anti-Algal Formula"
    ],
    "sizes": [25],
    "unit": "kg",
    "popular": false,
    "image": "https://static.asianpaints.com/content/dam/asian_paints/products/packshots/Apex-ezytex-new-packshot.png"
  },
  {
    "id": 1020,
    "name": "Apex Createx Scratch Finish",
    "description": "Apex Createx Scratch Finish is an intermediate texture coating that provides a unique scratched pattern. It offers superior adhesion and is designed to hide fine cracks and protect exterior walls.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Exterior Texture",
    "price": "₹ 106.25",
    "properties": [
      "Scratched Pattern",
      "Superior Adhesion",
      "Hides Fine Cracks"
    ],
    "sizes": [25],
    "unit": "kg",
    "popular": false,
    "image": "https://static.asianpaints.com/content/dam/asian_paints/products/packshots/Apex-Createx-Sack.png"
  },
  {
    "id": 1021,
    "name": "Apex Createx Roller Finish",
    "description": "Apex Createx Roller Finish is a high-quality exterior texture that creates a distinctive rolled pattern. It acts as an intermediate finish, offering excellent protection, hiding surface undulations, and ensuring long-lasting durability.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Exterior Texture",
    "price": "₹ 179.25",
    "properties": [
      "Rolled Pattern",
      "Hides Undulations",
      "Long Lasting Durability"
    ],
    "sizes": [20],
    "unit": "kg",
    "popular": false,
    "image": "https://static.asianpaints.com/content/dam/asian_paints/products/packshots/Apex-Createx-Sack.png"
  },
  {
    "id": 1022,
    "name": "Apex Createx Dholpur",
    "description": "Apex Createx Dholpur gives your exterior walls the timeless and premium look of Dholpur stone. It is a highly durable intermediate texture that masks fine cracks and provides excellent weather resistance.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Exterior Texture",
    "price": "₹ 142.50",
    "properties": [
      "Premium Dholpur Look",
      "Weather Resistance",
      "Highly Durable"
    ],
    "sizes": [5, 25],
    "unit": "kg",
    "popular": false,
    "image": "https://static.asianpaints.com/content/dam/asian_paints/products/packshots/Apex-Createx-Sack.png"
  },
  {
    "id": 1016,
    "name": "Apex Duracast Swirl Tex",
    "description": "A premium textured finish designed with a unique engraved swirl pattern. It provides style and strength, ensuring long-term protection for your exterior walls.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Exterior Texture",
    "price": "₹ 55.00",
    "properties": [
      "Engraved Swirl Pattern",
      "Superior Adhesion",
      "Hides Fine Cracks"
    ],
    "sizes": [25],
    "unit": "kg",
    "popular": false,
    "image": "https://static.asianpaints.com/content/dam/asian_paints/products/packshots/Apex_Duracast_Swirltex.png"
  },
  {
    "id": 1017,
    "name": "Apex Duracast Cross Tex",
    "description": "A high-performance silica-based acrylic texture that creates striking trowel-based cross patterns. It adds depth and dimension while protecting surfaces from harsh weather.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Exterior Texture",
    "price": "₹ 55.00",
    "properties": [
      "Striking Trowel Patterns",
      "Weather Resistant",
      "High Durability"
    ],
    "sizes": [25],
    "unit": "kg",
    "popular": false,
    "image": "https://static.asianpaints.com/content/dam/asian_paints/products/packshots/Apex_Duracast_Crosstex.png"
  },
  {
    "id": 1018,
    "name": "Apex Duracast Dholpur Tex",
    "description": "Inspired by classic Dholpur stone, this acrylic-modified resin texture delivers a rugged stone-brick brushing effect, elevating the architectural appeal of any building.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Exterior Texture",
    "price": "₹ 67.25",
    "properties": [
      "Dholpur Stone Finish",
      "Modified Acrylic Resin",
      "Architectural Appeal"
    ],
    "sizes": [25],
    "unit": "kg",
    "popular": false,
    "image": "https://static.asianpaints.com/content/dam/asian_paints/products/packshots/Apex_Duracast_Dholpurtex.png"
  },
  {
    "id": 1019,
    "name": "Apex Duracast Fine Tex",
    "description": "A modified acrylic, water-based exterior texture offering a subtle yet distinctive finish. It enhances topcoat adhesion and can be styled into Cane Weave, Honeycomb, or Ripple patterns.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Exterior Texture",
    "price": "₹ 133.96",
    "properties": [
      "Subtle Fine Texture",
      "Versatile Styling",
      "Enhances Topcoat"
    ],
    "sizes": [5, 20],
    "unit": "kg",
    "popular": false,
    "image": "https://static.asianpaints.com/content/dam/asian_paints/products/packshots/Apex_Duracast_Finetex.png"
  },
  {
    "id": 1011,
    "name": "Royale Play Safari",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Interior Paint",
    "price": "₹ 365.00",
    "properties": [
      "Special Effects Paint",
      "Metallic & Non-Metallic Tones",
      "Desert Safari Inspired Finish"
    ],
    "sizes": [1, 5],
    "popular": false,
    "image": "/assets/aistudio/royale_play_safari_packshot_hd.webp"
  },
  {
    "id": 1012,
    "name": "Apex Duracast Pebble Tex",
    "description": "An acrylic, water-based texture finish that creates a unique bubble or headcut pattern via spray application. It combines aesthetic appeal with robust weather performance.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Exterior Texture",
    "price": "₹ 50.67",
    "properties": [
      "Bubble/Headcut Pattern",
      "Spray Application",
      "Robust Performance"
    ],
    "sizes": [5, 30],
    "unit": "kg",
    "popular": false,
    "image": "https://static.asianpaints.com/content/dam/asian_paints/products/packshots/Apex_Duracast_Pebbletex.png"
  },
  
  
  
  
  
  {
    "id": 9009,
    "name": "Royale Play Stucco",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Interior Paint",
    "price": "₹ 175.80",
    "properties": [
      "Marble-like Finish",
      "Highly Durable",
      "Special Effects Paint"
    ],
    "sizes": [1, 5],
    "popular": false,
    "image": "/assets/aistudio/royale_play_stucco_packshot_hd.webp"
  },
  {
    "id": 1010,
    "name": "Apex Duracast Rough Tex",
    "description": "Designed to give buildings a unique, bold look, Rough Tex withstands harsh weather conditions, offering long-lasting protection and character to exterior masonry.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Exterior Texture",
    "price": "₹ 57.50",
    "properties": [
      "Bold Unique Look",
      "Harsh Weather Protection",
      "Long Lasting"
    ],
    "sizes": [25],
    "unit": "kg",
    "popular": false,
    "image": "https://static.asianpaints.com/content/dam/asian_paints/products/packshots/Roughtex-packshot.png"
  },
  {
    "id": 1002,
    "name": "Royale Glitz Reserve",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Interior Paint",
    "price": "₹ 1100.00",
    "properties": [
      "Ultra Luxury Interior Paint",
      "Stain Repellent",
      "Crème Finish"
    ],
    "sizes": [
      1,
      4,
      10,
      20
    ],
    "popular": true,
    "image": "/assets/aistudio/royale_glitz_reserve_packshot_hd.webp"
  },
  {
    "id": 1003,
    "name": "Royale Glitz Ultra Matt",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Interior Paint",
    "price": "₹ 1050.00",
    "properties": [
      "Ultra Matt Finish",
      "Teflon Surface Protector",
      "Washable"
    ],
    "sizes": [
      1,
      4,
      10,
      20
    ],
    "popular": false,
    "image": "/assets/aistudio/royale_glitz_ultra_matt_packshot_hd.webp"
  },
  {
    "id": 1004,
    "name": "Apcolite All Protek Matt",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Interior Paint",
    "price": "₹ 550.00",
    "properties": [
      "Flame Retardant",
      "Stain Washability",
      "Matt Finish"
    ],
    "sizes": [
      1,
      4,
      10,
      20
    ],
    "popular": false,
    "image": "/assets/aistudio/apcolite_all_protek_matt_packshot_hd.webp"
  },
  {
    "id": 1005,
    "name": "Apcolite All Protek Shyne",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Interior Paint",
    "price": "₹ 600.00",
    "properties": [
      "Flame Retardant",
      "Stain Washability",
      "Soft Sheen Finish"
    ],
    "sizes": [
      1,
      4,
      10,
      20
    ],
    "popular": true,
    "image": "/assets/aistudio/apcolite_all_protek_shyne_packshot_hd.webp"
  },
  {
    "id": 1006,
    "name": "Apex Ultima Stretch",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Exterior Paint",
    "price": "₹ 850.00",
    "properties": [
      "Elastomeric Film",
      "Crack Bridging",
      "7-Year Warranty"
    ],
    "sizes": [
      1,
      4,
      10,
      20
    ],
    "popular": false,
    "image": "https://static.asianpaints.com/content/dam/asian_paints/products/packshots/ultima-stretch-packshot-asian-paints.png"
  },
  {
    "id": 1007,
    "name": "Apex Floor Guard",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Exterior Paint",
    "price": "₹ 600.00",
    "properties": [
      "Terrace Floor Protection",
      "High Abrasion Resistance",
      "Washable"
    ],
    "sizes": [
      1,
      4,
      10,
      20
    ],
    "popular": false,
    "image": "/assets/aistudio/apex_floor_guard_packshot_hd.webp"
  },
  {
    "id": 1008,
    "name": "Apex Tile Guard",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Exterior Paint",
    "price": "₹ 700.00",
    "properties": [
      "Roof Tile Protection",
      "Anti-Algal",
      "Water Resistant"
    ],
    "sizes": [
      1,
      4,
      10,
      20
    ],
    "popular": false,
    "image": "/assets/aistudio/apex_tile_guard_packshot_hd.webp"
  },
  {
    "id": 1009,
    "name": "Apex Tile Guard Matt",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Exterior Paint",
    "price": "₹ 720.00",
    "properties": [
      "Matt Finish Roof Tile Protection",
      "Anti-Algal",
      "Excellent Adhesion"
    ],
    "sizes": [
      1,
      4,
      10,
      20
    ],
    "popular": false,
    "image": "/assets/aistudio/apex_tile_guard_packshot_hd.webp"
  },
  {
    "id": 1001,
    "name": "Apex Ultima",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Exterior Paint",
    "price": "₹ 550.00",
    "properties": [
      "Anti-Algal Weatherproof",
      "7 Years Performance Warranty",
      "Colour Stay Technology"
    ],
    "sizes": [
      1,
      4,
      10,
      20
    ],
    "popular": true,
    "image": "/assets/aistudio/apex_ultima_packshot_hd.webp"
  },
  {
    "id": 10,
    "name": "101 PIDIPROOF LW+",
    "brand": "Dr. Fixit",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 185.00",
    "sizes": [
      0.2,
      1,
      5,
      10,
      20,
      50,
      100
    ],
    "properties": [
      "Integral Liquid Waterproofing"
    ],
    "popular": true,
    "image": "https://drfixit-stg.s3.ap-south-1.amazonaws.com/assets/images/products/hdpi/16191739476082a23b4efc6.webp"
  },
  {
    "id": 100,
    "name": "100 PIDIPROOF LW+ SUPER",
    "brand": "Dr. Fixit",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 225.00",
    "sizes": [
      1,
      5,
      10,
      20,
      50
    ],
    "properties": [
      "Liquid Plasticizing Compound"
    ],
    "popular": true,
    "image": "https://m.media-amazon.com/images/I/31rojOLdl6L.jpg"
  },
  {
    "id": 58,
    "name": "W013 PLASTER MASTER",
    "brand": "Dr. Fixit",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 210.00",
    "sizes": [
      1,
      5,
      10,
      20
    ],
    "properties": [
      "Liquid Plasticing & Waterproofing"
    ],
    "popular": false,
    "image": "https://drfixit-stg.s3.ap-south-1.amazonaws.com/assets/images/products/xhdpi/16697148246385d38801458.webp"
  },
  {
    "id": 57,
    "name": "105 POWDER WATERPROOF",
    "brand": "Dr. Fixit",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 47.00",
    "sizes": [
      0.5,
      30
    ],
    "properties": [
      "Integral powder waterproofing"
    ],
    "popular": false,
    "image": "https://5.imimg.com/data5/SELLER/Default/2025/1/482154179/YQ/DH/SG/1774309/dr-fixit-pidifin-2k-waterproofing-chemical-1000x1000.jpg"
  },
  {
    "id": 11,
    "name": "301 PIDICRETE URP",
    "brand": "Dr. Fixit",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 430.00",
    "sizes": [
      0.2,
      0.5,
      1,
      5,
      10,
      20,
      50,
      225
    ],
    "properties": [
      "SBR Latex for waterproofing & repairs"
    ],
    "popular": true,
    "image": "https://drfixit-stg.s3.ap-south-1.amazonaws.com/assets/images/products/xhdpi/16191739266082a22686c0b.webp"
  },
  {
    "id": 47,
    "name": "302 SUPER LATEX",
    "brand": "Dr. Fixit",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 470.00",
    "sizes": [
      0.2,
      0.5,
      1,
      5,
      20
    ],
    "properties": [
      "SBR Latex for waterproofing & repairs"
    ],
    "popular": false,
    "image": "https://drfixit-stg.s3.ap-south-1.amazonaws.com/assets/images/products/xhdpi/16191734746082a06281358.webp"
  },
  {
    "id": 59,
    "name": "303 PIDICRETE MPB",
    "brand": "Dr. Fixit",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 405.00",
    "sizes": [
      1,
      10
    ],
    "properties": [
      "Acrylic multi-purpose binder"
    ],
    "popular": false,
    "image": "https://drfixit-stg.s3.ap-south-1.amazonaws.com/assets/images/products/xhdpi/16191734216082a02d1d2b8.webp"
  },
  {
    "id": 233,
    "name": "233 PIDICRETE WP",
    "brand": "Dr. Fixit",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 335.00",
    "sizes": [
      1,
      5,
      20
    ],
    "properties": [
      "Acrylic waterproof polymer"
    ],
    "popular": false,
    "image": "https://5.imimg.com/data5/SELLER/Default/2023/8/336094569/TV/WV/BG/11348985/dr-fixit-301-pidicrete-urp-waterproofing-chemical-1000x1000.jpeg"
  },
  {
    "id": 61,
    "name": "307 ALL SEAL",
    "brand": "Dr. Fixit",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 475.00",
    "sizes": [
      1,
      5,
      10,
      20,
      50
    ],
    "properties": [
      "High strength SI bond polymer"
    ],
    "popular": false,
    "image": "https://drfixit-stg.s3.ap-south-1.amazonaws.com/assets/images/products/xhdpi/167601991363e608c99558b.webp"
  },
  {
    "id": 54,
    "name": "304 POWERCRETE",
    "brand": "Dr. Fixit",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 4600.00",
    "sizes": [
      20,
      50,
      100
    ],
    "properties": [
      "Acrylic polymer for waterproofing & repairs"
    ],
    "popular": false,
    "image": "https://drfixit-stg.s3.ap-south-1.amazonaws.com/assets/images/products/xhdpi/16191734526082a04c67264.webp"
  },
  {
    "id": 55,
    "name": "604 PRIMESEAL Interior and Exterior Wall Primer",
    "slug": "604-primeseal",
    "brand": "Dr. Fixit",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 390.00",
    "sizes": [
      1,
      4,
      10,
      20
    ],
    "properties": [
      "Efflorescence resistant penetrating primer"
    ],
    "popular": true,
    "image": "https://drfixit-stg.s3.ap-south-1.amazonaws.com/assets/images/products/xhdpi/16191737746082a18e486b7.webp"
  },
  {
    "id": 12,
    "name": "601 RAINCOAT",
    "brand": "Dr. Fixit",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 610.00",
    "sizes": [
      1,
      4,
      10,
      20
    ],
    "properties": [
      "Acrylic elastomeric exterior waterproof coating"
    ],
    "popular": true,
    "image": "https://drfixit-stg.s3.ap-south-1.amazonaws.com/assets/images/products/xhdpi/1746689349681c5d4571c2f.webp"
  },
  {
    "id": 62,
    "name": "641 RAINCOAT CLASSIC",
    "brand": "Dr. Fixit",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 630.00",
    "sizes": [
      1,
      4,
      10,
      20
    ],
    "properties": [
      "High build durable exterior elastomeric coating"
    ],
    "popular": false,
    "image": "https://drfixit-stg.s3.ap-south-1.amazonaws.com/assets/images/products/xhdpi/1746689247681c5cdfdebbe.webp"
  },
  {
    "id": 63,
    "name": "642 RAINCOAT SELECT",
    "brand": "Dr. Fixit",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 730.00",
    "sizes": [
      1,
      4,
      10,
      20
    ],
    "properties": [
      "High performance exterior waterproof coating"
    ],
    "popular": false,
    "image": "https://drfixit-stg.s3.ap-south-1.amazonaws.com/assets/images/products/xhdpi/1746689349681c5d4571c2f.webp"
  },
  {
    "id": 65,
    "name": "643 RAINCOAT WATERPROOF COATING",
    "brand": "Dr. Fixit",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 500.00",
    "sizes": [
      1,
      4,
      10,
      20
    ],
    "properties": [
      "Universal elastomeric base coat"
    ],
    "popular": false,
    "image": "https://5.imimg.com/data5/SELLER/Default/2023/8/335815699/QT/GO/BG/11348985/dr-fixit-raincoat-neo-waterproofing-chemical-1000x1000.jpeg"
  },
  {
    "id": 64,
    "name": "651 RAINCOAT NEO",
    "brand": "Dr. Fixit",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 370.00",
    "sizes": [
      1,
      4,
      10,
      20
    ],
    "properties": [
      "Primeless high build waterproof acrylate coating"
    ],
    "popular": false,
    "image": "https://drfixit-stg.s3.ap-south-1.amazonaws.com/assets/images/products/xhdpi/1746689578681c5e2ab0ba2.webp"
  },
  {
    "id": 49,
    "name": "653 ROOFSEAL SELECT",
    "brand": "Dr. Fixit",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 1950.00",
    "sizes": [
      4,
      20
    ],
    "properties": [
      "Heavy duty reinforced trafficable waterproof coating"
    ],
    "popular": true,
    "image": "https://drfixit-stg.s3.ap-south-1.amazonaws.com/assets/images/products/xhdpi/17370110196788af4b163d1.webp"
  },
  {
    "id": 36,
    "name": "652 ROOFSEAL CLASSIC",
    "brand": "Dr. Fixit",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 465.00",
    "sizes": [
      1,
      4,
      10,
      20
    ],
    "properties": [
      "Unique heat reflecting roof waterproof coating"
    ],
    "popular": true,
    "image": "https://drfixit-stg.s3.ap-south-1.amazonaws.com/assets/images/products/xhdpi/174462271967fcd47f3b0a3.webp"
  },
  {
    "id": 56,
    "name": "654 ROOFSEAL ULTRA",
    "brand": "Dr. Fixit",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 11330.00",
    "sizes": [
      20
    ],
    "properties": [
      "Next generation PU based roof waterproofing coating"
    ],
    "popular": false,
    "image": "https://drfixit-stg.s3.ap-south-1.amazonaws.com/assets/images/products/xhdpi/17370904466789e58e64e3b.webp"
  },
  {
    "id": 610,
    "name": "610 SURESEAL",
    "brand": "Dr. Fixit",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 390.00",
    "sizes": [
      1,
      5,
      20
    ],
    "properties": [
      "Waterproof coating (waterproofing all rounder)"
    ],
    "popular": false,
    "image": "https://drfixit-stg.s3.ap-south-1.amazonaws.com/assets/images/products/xhdpi/162748296561016b5578d43.webp"
  },
  {
    "id": 66,
    "name": "112 PIDIFIN 2K",
    "brand": "Dr. Fixit",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 580.00",
    "sizes": [
      3,
      9,
      15,
      30
    ],
    "properties": [
      "Acrylic cementitious two component coating"
    ],
    "popular": false,
    "image": "https://drfixit-stg.s3.ap-south-1.amazonaws.com/assets/images/products/xhdpi/1715087528663a28a81cb0b.webp"
  },
  {
    "id": 46,
    "name": "113 FASTFLEX",
    "brand": "Dr. Fixit",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 2700.00",
    "sizes": [
      12
    ],
    "properties": [
      "High performance polymer modified cementitious coating"
    ],
    "popular": false,
    "image": "https://drfixit-stg.s3.ap-south-1.amazonaws.com/assets/images/products/xhdpi/1714383552662f6ac0da97e.webp"
  },
  {
    "id": 196,
    "name": "196 BITUFIX",
    "brand": "Dr. Fixit",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 970.00",
    "sizes": [
      5,
      20
    ],
    "properties": [
      "Bitumen emulsion paint for DPC"
    ],
    "popular": false,
    "image": "https://drfixit-stg.s3.ap-south-1.amazonaws.com/assets/images/products/xhdpi/16191737396082a16b80375.webp"
  },
  {
    "id": 33,
    "name": "135 BATHSEAL TAPE",
    "brand": "Dr. Fixit",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 1700.00",
    "sizes": [
      1
    ],
    "properties": [
      "Non-reinforced twin sided self adhesive bituminous membrane"
    ],
    "popular": false,
    "image": "https://5.imimg.com/data5/SELLER/Default/2025/3/494665028/MD/DL/EU/1774309/dr-fixit-bathseal-tape-1000x1000.png"
  },
  {
    "id": 67,
    "name": "103 REPELLIN WR",
    "brand": "Dr. Fixit",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 600.00",
    "sizes": [
      1,
      10
    ],
    "properties": [
      "Silicone based water repellent"
    ],
    "popular": false,
    "image": "https://5.imimg.com/data5/SELLER/Default/2025/9/542738527/HA/OH/DO/193587917/dr-fixit-103-repellent-wire-1000x1000.jpg"
  },
  {
    "id": 68,
    "name": "104 DAMPGUARD",
    "brand": "Dr. Fixit",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 360.00",
    "sizes": [
      0.5,
      1
    ],
    "properties": [
      "Damp-proof coating for internal walls"
    ],
    "popular": false,
    "image": "https://drfixit-stg.s3.ap-south-1.amazonaws.com/assets/images/products/xhdpi/16191734996082a07b2ba0d.webp"
  },
  {
    "id": 107,
    "name": "107 KRYSTALLINE",
    "brand": "Dr. Fixit",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 3025.00",
    "sizes": [
      25
    ],
    "properties": [
      "Cementitious concrete waterproofing"
    ],
    "popular": false,
    "image": "https://drfixit-stg.s3.ap-south-1.amazonaws.com/assets/images/products/xhdpi/161917334160829fdd9dbdb.webp"
  },
  {
    "id": 69,
    "name": "211 EPOXY BONDING AGENT",
    "brand": "Dr. Fixit",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 1150.00",
    "sizes": [
      1
    ],
    "properties": [
      "Two part solvent free epoxy resin"
    ],
    "popular": false,
    "image": "https://5.imimg.com/data5/DQ/RC/BH/SELLER-1774309/sikadur-32-bonding-agent-1000x1000.jpg"
  },
  {
    "id": 70,
    "name": "226 POLYMER MORTAR HB",
    "brand": "Dr. Fixit",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 1500.00",
    "sizes": [
      25
    ],
    "properties": [
      "Single component ready to use dual shrinkage"
    ],
    "popular": false,
    "image": "https://5.imimg.com/data5/SELLER/PDFImage/2025/3/496114877/HY/ME/EJ/1774309/fosroc-renderoc-sp40-1000x1000.png"
  },
  {
    "id": 71,
    "name": "204 RUST REMOVER",
    "brand": "Dr. Fixit",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 220.00",
    "sizes": [
      0.5,
      1
    ],
    "properties": [
      "Liquid for cleaning re-bars & steel surfaces"
    ],
    "popular": false,
    "image": "https://5.imimg.com/data5/SELLER/Default/2025/3/493746631/LT/GP/FI/1774309/dr-fixit-super-latex-1000x1000.webp"
  },
  {
    "id": 72,
    "name": "207 PIDICRETE AM",
    "brand": "Dr. Fixit",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 70.00",
    "sizes": [
      0.225
    ],
    "properties": [
      "Expansive plasticising admixture"
    ],
    "popular": false,
    "image": "https://5.imimg.com/data5/SELLER/Default/2023/8/336094569/TV/WV/BG/11348985/dr-fixit-301-pidicrete-urp-waterproofing-chemical-1000x1000.jpeg"
  },
  {
    "id": 73,
    "name": "257 REPAIR POLYMER MORTAR",
    "brand": "Dr. Fixit",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 670.00",
    "sizes": [
      25
    ],
    "properties": [
      "Fiber reinforced dual shrinkage repair mortars"
    ],
    "popular": false,
    "image": "https://5.imimg.com/data5/SELLER/PDFImage/2025/3/496114877/HY/ME/EJ/1774309/fosroc-renderoc-sp40-1000x1000.png"
  },
  {
    "id": 74,
    "name": "208 MICRO CONCRETE",
    "brand": "Dr. Fixit",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 550.00",
    "sizes": [
      25
    ],
    "properties": [
      "Flowable mortar for repairs to damaged reinforced concrete"
    ],
    "popular": false,
    "image": "https://5.imimg.com/data5/SELLER/Default/2025/3/493957549/OM/HM/AR/1774309/repair-pro-dr-fixit-micro-concrete-1000x1000.jpg"
  },
  {
    "id": 75,
    "name": "710 PIDIGROUT 10M",
    "brand": "Dr. Fixit",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 730.00",
    "sizes": [
      25
    ],
    "properties": [
      "Dual shrinkage cementitious flowable grout"
    ],
    "popular": false,
    "image": "https://5.imimg.com/data5/SELLER/Default/2025/3/496843324/TN/CS/DQ/1774309/dr-fixit-repellin-wr-1000x1000.jpg"
  },
  {
    "id": 76,
    "name": "202 CRACK-X POWDER",
    "brand": "Dr. Fixit",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 60.00",
    "sizes": [
      0.5,
      1,
      25
    ],
    "properties": [
      "A non-shrink, high strength powder crack filler"
    ],
    "popular": false,
    "image": "https://5.imimg.com/data5/SELLER/Default/2025/3/494854728/PG/YL/WQ/1774309/dr-fixit-crack-x-shrink-free-1000x1000.jpg"
  },
  {
    "id": 77,
    "name": "201 CRACK-X PASTE",
    "brand": "Dr. Fixit",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 205.00",
    "sizes": [
      0.3,
      0.5,
      1,
      5
    ],
    "properties": [
      "Ready to use high strength filler for cracks"
    ],
    "popular": false,
    "image": "https://5.imimg.com/data5/SELLER/PDFImage/2025/3/496857516/RK/QN/TT/1774309/dr-fixit-prebond-1000x1000.png"
  },
  {
    "id": 45,
    "name": "217 CRACK-X SHRINKFREE",
    "brand": "Dr. Fixit",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 205.00",
    "sizes": [
      0.35,
      0.75
    ],
    "properties": [
      "One time shrink-free filler for plaster cracks"
    ],
    "popular": false,
    "image": "https://drfixit-stg.s3.ap-south-1.amazonaws.com/assets/images/products/xhdpi/16191739126082a2185690e.webp"
  },
  {
    "id": 78,
    "name": "501 FEVISEAL GP PRO",
    "brand": "Dr. Fixit",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 325.00",
    "sizes": [
      0.28
    ],
    "properties": [
      "Acetic cure silicone sealant for windows"
    ],
    "popular": false,
    "image": "https://5.imimg.com/data5/SELLER/Default/2024/12/472986100/ZG/RQ/MA/7641714/feviseal-gp-pro-silicone-sealant-280ml-ultimate-glass-and-window-sealant-1000x1000.jpg"
  },
  {
    "id": 79,
    "name": "501 FEVISEAL NEUTRAL PRO",
    "brand": "Dr. Fixit",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 375.00",
    "sizes": [
      0.28
    ],
    "properties": [
      "Silicone Sealant"
    ],
    "popular": false,
    "image": "https://5.imimg.com/data5/SELLER/Default/2025/5/507339793/WP/WP/ZI/7641714/feviseal-neutral-pro-sealent-1000x1000.jpg"
  },
  {
    "id": 80,
    "name": "501 FEVISEAL WEATHERPROOF PRO",
    "brand": "Dr. Fixit",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 425.00",
    "sizes": [
      0.28
    ],
    "properties": [
      "Silicone Sealant"
    ],
    "popular": false,
    "image": "https://5.imimg.com/data5/SELLER/Default/2025/5/507340443/KX/SY/RT/7641714/feviseal-weatherproof-pro-sealent-1000x1000.jpg"
  },
  {
    "id": 81,
    "name": "FEVISEAL HY 100",
    "brand": "Dr. Fixit",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 450.00",
    "sizes": [
      0.6
    ],
    "sizePrices": {
      "0.6": 450
    },
    "properties": [
      "Low modulus hybrid sealant"
    ],
    "popular": false,
    "image": "https://5.imimg.com/data5/SELLER/Default/2025/9/544193440/HK/SV/BF/29232216/dr-fixit-feviseal-hy-100-hybrid-sealant-lm-1000x1000.png"
  },
  {
    "id": 82,
    "name": "FEVISEAL HY 300",
    "brand": "Dr. Fixit",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 950.00",
    "sizes": [
      0.6
    ],
    "properties": [
      "High modulus hybrid sealant"
    ],
    "popular": false,
    "image": "https://5.imimg.com/data5/SELLER/Default/2025/11/562885116/XJ/IR/GR/218152527/feviseal-hy-300-1000x1000.jpg"
  },
  {
    "id": 83,
    "name": "515 FEVISEAL MULTIPURPOSE",
    "brand": "Dr. Fixit",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 145.00",
    "sizes": [
      0.28
    ],
    "properties": [
      "One pack elastomeric acrylic sealant"
    ],
    "popular": false,
    "image": "https://5.imimg.com/data5/SELLER/Default/2025/5/507337619/GT/EV/CZ/7641714/feviseal-multipurpose-acrylic-sealent-1000x1000.jpg"
  },
  {
    "id": 84,
    "name": "501 FEVISEAL BATHROOM & KITCHEN",
    "brand": "Dr. Fixit",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 145.00",
    "sizes": [
      0.28
    ],
    "properties": [
      "Gap Filling Acrylic Sealant"
    ],
    "popular": false,
    "image": "https://5.imimg.com/data5/SELLER/Default/2025/5/507336028/YC/OJ/QE/7641714/feviseal-bathroom-kitchen-sealent-1000x1000.jpg"
  },
  {
    "id": 85,
    "name": "404 FEVIMATE TG",
    "brand": "Dr. Fixit",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 58.00",
    "sizes": [
      0.5
    ],
    "properties": [
      "One pack water resistant tile grout"
    ],
    "popular": false,
    "image": "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&q=90&w=1200"
  },
  {
    "id": 86,
    "name": "T16 ROFF CERA CLEAN",
    "brand": "Dr. Fixit",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 150.00",
    "sizes": [
      0.5,
      1,
      5
    ],
    "properties": [
      "High performance tile cleaner"
    ],
    "popular": false,
    "image": "https://images.unsplash.com/photo-1572224419992-698b6a3b2b8e?auto=format&fit=crop&q=90&w=1200"
  },
  {
    "id": 1,
    "name": "Apex Ultima Protek Duralife",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Exterior Paint",
    "price": "₹ 928.00",
    "properties": [
      "WALLS of S.T.E.E.L",
      "Advanced PUD Formula",
      "15 years warranty*"
    ],
    "popular": true,
    "image": "/assets/aistudio/apex_ultima_protek_duralife_packshot_hd.webp"
  },
  {
    "id": 3,
    "name": "Apex Ultima Protek",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Exterior Paint",
    "price": "₹ 692.00",
    "properties": [
      "Home Lamination powered by Graphene",
      "Elastomeric Armour",
      "12 years Warranty*"
    ],
    "popular": true,
    "image": "/assets/aistudio/apex_ultima_protek_packshot_hd.webp"
  },
  {
    "id": 5,
    "name": "Royale Glitz",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Interior Paint",
    "price": "₹ 892.00",
    "properties": [
      "Perfect Crème Finish in Ultra Sheen",
      "Teflon Surface Protector",
      "8 Years Performance Warranty"
    ],
    "popular": true,
    "image": "/assets/aistudio/royale_glitz_packshot_hd.webp"
  },
  {
    "id": 6,
    "name": "Royale Luxury Emulsion",
    "slug": "royale-luxury-emulsion",
    "seoTitle": "Royale Luxury Emulsion by Asian Paints - Buy Online",
    "seoDescription": "Give your interior walls a smooth, velvety soft sheen with Asian Paints Royale Luxury Emulsion. Washable Teflon™ stain guard, low odor & 8-year warranty.",
    "seoKeywords": "Asian Paints Royale Luxury Emulsion, Asian Paints Royale Luxury Emulsion price, Royale Luxury Emulsion 1L 4L 10L 20L price, Royale Luxury Emulsion Teflon Surface Protector, Royale Luxury Emulsion coverage per litre, Royale Luxury Emulsion 8 year warranty, soft sheen washable interior wall paint, Low VOC Green Assure interior emulsion, Asian Paints authorized dealer Coimbatore",
    "description": "Asian Paints Royale Luxury Emulsion is a luxury water-based interior emulsion featuring a smooth soft sheen, Teflon™ Surface Protector for easy removal of hydrophilic and hydrophobic stains, JIS Z-2801 anti-bacterial & anti-fungal protection, Low VOC (ASTM D 6886) Green Assure safety, and an official 8-Year Performance Warranty.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Interior Paint",
    "price": "₹ 780.00",
    "properties": [
      "Smooth, Silky Soft Sheen Luxury Interior Finish",
      "Teflon™ Surface Protector — Easy Removal of Coffee, Tea, Ketchup, Crayon & Lipstick Stains",
      "Green Assure Low VOC (LEED / ASTM D 6886), Low Odor & JIS Z-2801 Anti-Bacterial Shield",
      "Coverage: 140–160 sq.ft/L (2 Coats) | Surface Dry 30 Mins | Recoat 3–4 Hrs | 40–45% Dilution",
      "Official 8-Year Asian Paints Performance Warranty (Colour Retention & Film Integrity)"
    ],
    "popular": true,
    "image": "/assets/aistudio/royale_luxury_emulsion_packshot_hd.webp"
  },
  {
    "id": 7,
    "name": "Apcolite Premium Emulsion",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Interior Paint",
    "price": "₹ 450.00",
    "properties": [
      "Rich Flat Matt Finish",
      "Advanced Fungus & Mildew Shield",
      "Highly Washable (Resists Everyday Stains)",
      "Over 1600+ Gorgeous Shades",
      "5 Years Performance Warranty*"
    ],
    "popular": true,
    "image": "/assets/aistudio/apcolite_premium_emulsion_packshot_hd.webp"
  },
  {
    "id": 50,
    "name": "Royale Aspira",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Interior Paint",
    "price": "₹ 1011.00",
    "properties": [
      "Water Beading Technology",
      "Luxury with Teflon™",
      "8 Years Performance Warranty"
    ],
    "popular": true,
    "image": "/assets/aistudio/royale_aspira_packshot_hd.webp"
  },
  {
    "id": 51,
    "name": "Royale Shyne Luxury Emulsion",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Interior Paint",
    "price": "₹ 696.00",
    "sizes": [1, 4, 10, 20],
    "sizePrices": {
      "1": 696,
      "4": 2752,
      "10": 6843,
      "20": 13578
    },
    "unit": "L",
    "properties": [
      "High Intensity Lustre Sheen",
      "Excellent Stain Resistance with Teflon™",
      "Clean Air & Ultra-Low VOC",
      "Superb Scrub Resistance (Easy Cleaning)",
      "8 Years Performance Warranty"
    ],
    "popular": true,
    "image": "/assets/aistudio/royale_shyne_packshot_hd.webp"
  },
  {
    "id": 52,
    "name": "Royale Matt Emulsion",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Interior Paint",
    "price": "₹ 820.00",
    "properties": [
      "Pure Architectural Flat Matt Finish",
      "Excellent Light Diffusion (Hides Wall Flaws)",
      "Super Stain Resistance (Teflon™)",
      "High Washability & Smooth Feel",
      "8 Years Performance Warranty"
    ],
    "popular": false,
    "image": "/assets/aistudio/royale_matt_emulsion_packshot_hd.webp"
  },
  {
    "id": 53,
    "name": "Royale Health Shield",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Interior Paint",
    "price": "₹ 1,120.00",
    "properties": [
      "Kills 99.9% Bacteria & Virus (Silver Ion)",
      "Neutralizes Formaldehyde (Purifies Indoor Air)",
      "Exquisite Soft Sheen Surface",
      "Highly Washable & Asthma Friendly approved",
      "8 Years Performance Warranty"
    ],
    "popular": true,
    "image": "https://5.imimg.com/data5/SELLER/Default/2023/7/326440889/MP/SF/RA/22649264/asian-paints-royale-health-shield-1000x1000.jpg"
  },
  {
    "id": 14,
    "name": "Nilaya Arc Matt",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Interior Paint",
    "price": "₹ 841.00",
    "sizes": [1, 4, 10, 20],
    "sizePrices": {
      "1": 841,
      "4": 3311,
      "10": 8161,
      "20": 16050
    },
    "unit": "L",
    "properties": [
      "Lime-Based Finish",
      "Artisanal Matt Finish",
      "10 Years Warranty"
    ],
    "popular": true,
    "image": "/assets/aistudio/nilaya_arc_matt_packshot_hd.webp"
  },
  {
    "id": 60,
    "name": "Nilaya Arc Pearlescent",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Interior Paint",
    "price": "₹ 959.00",
    "sizes": [1, 4],
    "sizePrices": {
      "1": 959,
      "4": 3775
    },
    "unit": "L",
    "properties": [
      "Lime-Based Finish",
      "Alluring Pearl Finish",
      "10 Years Warranty"
    ],
    "popular": true,
    "image": "/assets/aistudio/nilaya_arc_pearlescent_packshot_hd.webp"
  },
  {
    "id": 17,
    "name": "Apex Dust Proof",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Exterior Paint",
    "price": "₹ 426.00",
    "properties": [
      "Nano Block",
      "Dust Proof Technology",
      "6-years Warranty*"
    ],
    "popular": true,
    "image": "/assets/aistudio/apex_dust_proof_packshot_hd.webp"
  },
  {
    "id": 21,
    "name": "RUCA Luxury Emulsion",
    "brand": "MRF Vapocure",
    "topCategory": "Home Paint",
    "subCategory": "Interior Paint",
    "price": "₹ 1,150.00",
    "properties": [
      "Luxury Finish",
      "High Washability",
      "Stain Resistant",
      "10 Years Warranty*"
    ],
    "popular": true,
    "image": "https://www.mrfpaint.com/wp-content/uploads/2024/11/ruca-copy.png"
  },
  {
    "id": 24,
    "name": "WoodCoat Italia PU Finish",
    "brand": "MRF Vapocure",
    "topCategory": "Home Paint",
    "subCategory": "Wood Finishes",
    "price": "₹ 820.00",
    "properties": [
      "Premium Italian Finish",
      "Excellent Clarity & Depth",
      "Scratch & Stain Resistant"
    ],
    "popular": true,
    "image": "https://www.mrfpaint.com/wp-content/uploads/2024/11/italia-copy.png"
  },
  {
    "id": 26,
    "name": "Visa Emulsion",
    "brand": "MRF Vapocure",
    "topCategory": "Home Paint",
    "subCategory": "Interior Paint",
    "price": "₹ 290.00",
    "properties": [
      "Value for Money",
      "Matt Finish",
      "Good Opacity",
      "4 Years Warranty*"
    ],
    "popular": true,
    "image": "https://www.mrfpaint.com/wp-content/uploads/2024/10/Untitled-design-16.png"
  },
  {
    "id": 27,
    "name": "AquaFresh PU Exterior",
    "brand": "MRF Vapocure",
    "topCategory": "Home Paint",
    "subCategory": "Exterior Paint",
    "price": "₹ 1,050.00",
    "properties": [
      "Weather Resistant",
      "PU Exterior Finish",
      "Anti-Fungal",
      "8 Years Warranty*"
    ],
    "popular": true,
    "image": "https://www.mrfpaint.com/wp-content/uploads/2024/11/Untitled-design-19.png"
  },
  {
    "id": 29,
    "name": "Tractor Emulsion",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Interior Paint",
    "price": "₹ 203.00",
    "sizes": [1, 4, 10, 20],
    "sizePrices": {
      "1": 203,
      "4": 774,
      "10": 1840,
      "20": 3560
    },
    "unit": "L",
    "properties": [
      "Smart Choice Economy Matt",
      "1.5x More Coverage than Distempers",
      "Smooth Elegant Leveling Surface",
      "Washable & Easy to Maintain",
      "Value For Money Smart Upgrade"
    ],
    "popular": true,
    "image": "/assets/aistudio/tractor_emulsion_packshot_hd.webp"
  },
  {
    "id": 30,
    "name": "Ace Exterior Emulsion",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Exterior Paint",
    "price": "₹ 240.00",
    "properties": [
      "Anti-Algal Performance",
      "Economy Exterior",
      "Water Resistance"
    ],
    "popular": false,
    "image": "/assets/aistudio/ace_exterior_emulsion_packshot_hd.webp"
  },
  {
    "id": 31,
    "name": "Luxol High Gloss Enamel Paint",
    "seoTitle": "Luxol High Gloss Enamel Paint by Berger Paints | Buy Online",
    "seoDescription": "Buy Berger Luxol High Gloss Enamel Paint online at wholesale prices. Mirror-like high-gloss solvent-based enamel for wood & metal surfaces in White, Black, Dark Grey, Smoke Grey, Golden Yellow, Signal Red, Blue, Green & custom RAL shades.",
    "seoKeywords": "Luxol High Gloss Enamel Paint, Berger Luxol Hi-Gloss Enamel, Luxol Enamel Paint, metal and wood enamel paint, high gloss synthetic enamel, RAL shade enamel paint",
    "brand": "Berger Paints",
    "topCategory": "Home Paint",
    "subCategory": "Enamel Paint",
    "price": "₹ 340.00",
    "properties": [
      "Mirror-Like High-Gloss Enamel Finish",
      "Tough, Stain & Scratch-Resistant Protective Film",
      "Anti-Corrosive Shield for Wood, Metal Grills & Doors",
      "Available in 8 Standard Colors & Custom RAL Shade Codes"
    ],
    "popular": true,
    "image": "/assets/aistudio/Lewis_Berger_LUXOL_Red_Paint_Can_98daa79b.webp"
  },
  {
    "id": 32,
    "name": "WoodCoat Exterior",
    "brand": "MRF Vapocure",
    "topCategory": "Home Paint",
    "subCategory": "Wood Finishes",
    "price": "₹ 1,180.00",
    "properties": [
      "Exterior Polish",
      "UV Resistance",
      "Gloss & Matt"
    ],
    "popular": true,
    "image": "https://www.mrfpaint.com/wp-content/uploads/2024/11/woodcoat-Ext-copy.png"
  },
  {
    "id": 35,
    "name": "Altura 2-in-1 Acrylic Emulsion",
    "brand": "MRF Vapocure",
    "topCategory": "Home Paint",
    "subCategory": "Interior Paint",
    "price": "₹ 1,450.00",
    "properties": [
      "Two-in-One Performance",
      "Excellent Washability",
      "Rich Soft-Sheen Finish"
    ],
    "popular": true,
    "image": "https://www.mrfpaint.com/wp-content/uploads/2024/11/altura-copy.png"
  },
  {
    "id": 37,
    "name": "Decoprime Interior Wall Primer",
    "slug": "decoprime-wall-primer",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Primers",
    "price": "₹ 180.00",
    "properties": [
      "Undercoat for Walls",
      "Excellent Opacity",
      "Strong Grip"
    ],
    "popular": false,
    "image": "https://static.asianpaints.com/content/dam/asian_paints/products/packshots/decoprime-wall-primer-new-packshot.png"
  },
  {
    "id": 38,
    "name": "Emporio PU Polish",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Wood Finishes",
    "price": "₹ 1,350.00",
    "properties": [
      "Premium Italian Wood Finish",
      "Mirror Like Gloss",
      "Excellent Scratch Resistance"
    ],
    "popular": true,
    "image": "https://static.asianpaints.com/content/dam/asian_paints/products/packshots/wood-finishes-italiano-emporio-pu-packshot-asian-paints.png"
  },
  {
    "id": 40,
    "name": "Specta PU Enamel",
    "brand": "MRF Vapocure",
    "topCategory": "Home Paint",
    "subCategory": "Enamel Paint",
    "price": "₹ 360.00",
    "properties": [
      "PU Enamel",
      "Excellent Leveling",
      "High Coverage"
    ],
    "popular": true,
    "image": "https://www.mrfpaint.com/wp-content/uploads/2024/10/specta-copy.png"
  },
  {
    "id": 41,
    "name": "AquaFresh DampGarde Exterior Primer",
    "slug": "aquafresh-dampgarde",
    "brand": "MRF Vapocure",
    "topCategory": "Home Paint",
    "subCategory": "Primers",
    "price": "₹ 450.00",
    "properties": [
      "Waterproofing Primer",
      "Excellent Adhesion",
      "Anti-Efflorescence"
    ],
    "popular": true,
    "image": "https://www.mrfpaint.com/wp-content/uploads/2024/11/dampgarde-copy.png"
  },
  {
    "id": 43,
    "name": "Epidec Anti-Corrosion Paint",
    "brand": "MRF Vapocure",
    "topCategory": "Industrial",
    "subCategory": "PU Paint",
    "price": "₹ 310.00",
    "properties": [
      "Exceptional Rust Prevention",
      "Two-Pack Epoxy Formulation",
      "Industrial Grade Protection"
    ],
    "popular": false,
    "image": "https://www.mrfpaint.com/wp-content/uploads/2024/10/Epidec.webp"
  },
  {
    "id": 1044,
    "name": "Birla White WallCare Putty",
    "brand": "Birla White",
    "topCategory": "Home Paint",
    "subCategory": "Primers",
    "price": "₹ 50.00",
    "sizes": [
      1,
      5,
      20,
      40
    ],
    "unit": "kg",
    "properties": [
      "Water Resistant",
      "Excellent Adhesion",
      "Extra Whiteness & Smooth Finish",
      "Prevents Paint Flaking",
      "HP Polymer Formula"
    ],
    "popular": true,
    "image": "https://cms.birlawhite.com/uploads/9_Putty_Products_340_494_84c21c909f.png"
  },
  {
    "id": 1045,
    "name": "Birla White Cement",
    "brand": "Birla White",
    "topCategory": "Home Paint",
    "subCategory": "Primers",
    "price": "₹ 38.00",
    "sizes": [
      1,
      5,
      25,
      50
    ],
    "unit": "kg",
    "properties": [
      "Highest Whiteness (90%+)",
      "High Compressive Strength",
      "Excellent Bonding & Smooth Finish",
      "Versatile application for walls & floors",
      "Resistant to Cracking"
    ],
    "popular": true,
    "image": "https://cms.birlawhite.com/uploads/V1_Ever_White_Cement_Product_340x494_e193fda9f9.png"
  },
  {
    "id": 2001,
    "name": "Acrylic Spray Paint Just Spray Classic Shades",
    "seoTitle": "Acrylic Spray Paint Just Spray Classic Shades | Buy Online",
    "seoDescription": "Buy Acrylic Spray Paint Just Spray Classic Shades (400ml Aerosol Can) online at wholesale prices. Fast-drying 100% pure acrylic spray paint in Glossy Black, Glossy White, Signal Red, Matt Black, Medium Yellow & Forest Green.",
    "seoKeywords": "Acrylic Spray Paint Just Spray Classic Shades, Just Spray Acrylic Spray Paint, Just Spray Thailand 400ml, aerosol spray paint, fast dry acrylic spray paint, classic shades spray paint",
    "brand": "Just Spray",
    "topCategory": "Home Paint",
    "subCategory": "Enamel Paint",
    "price": "₹ 240.00",
    "sizes": [
      0.4
    ],
    "properties": [
      "100% Pure Acrylic Resin Formula",
      "Quick Drying (Under 10 mins)",
      "High Gloss & Smooth Matte Options",
      "Interior/Exterior Multi-Surface Protection"
    ],
    "popular": true,
    "image": "/assets/aistudio/JUST_Thailand_Acrylic_Paint_Collection_72d74a65.webp",
    "shades": [
      {
        "name": "Glossy Black",
        "code": "No. 40",
        "hex": "#121212",
        "image": "/assets/aistudio/JUST_Thailand_Acrylic_Paint_Collection_72d74a65.webp",
        "price": "₹ 240.00"
      },
      {
        "name": "Glossy White",
        "code": "No. 39",
        "hex": "#FFFFFF",
        "image": "/assets/aistudio/JUST_Thailand_Acrylic_Paint_Collection_72d74a65.webp",
        "price": "₹ 240.00"
      },
      {
        "name": "Signal Red",
        "code": "No. 6",
        "hex": "#E60000",
        "image": "/assets/aistudio/JUST_Thailand_Acrylic_Paint_Collection_72d74a65.webp",
        "price": "₹ 240.00"
      },
      {
        "name": "Matt Black",
        "code": "No. 33",
        "hex": "#1C1C1C",
        "image": "/assets/aistudio/JUST_Thailand_Acrylic_Paint_Collection_72d74a65.webp",
        "price": "₹ 240.00"
      },
      {
        "name": "Medium Yellow",
        "code": "No. 15",
        "hex": "#FFCC00",
        "image": "/assets/aistudio/JUST_Thailand_Acrylic_Paint_Collection_72d74a65.webp",
        "price": "₹ 240.00"
      },
      {
        "name": "Forest Green",
        "code": "No. 36",
        "hex": "#1E3B20",
        "image": "/assets/aistudio/JUST_Thailand_Acrylic_Paint_Collection_72d74a65.webp",
        "price": "₹ 240.00"
      }
    ]
  },
  {
    "id": 2002,
    "name": "Just Spray JS1 Acrylic Spray Paint - Metallic Shades",
    "brand": "Just Spray",
    "topCategory": "Home Paint",
    "subCategory": "Enamel Paint",
    "price": "₹ 310.00",
    "sizes": [
      0.4
    ],
    "properties": [
      "Rich Premium Metallic Luster",
      "Reflective Foil-Like Sparkle Finish",
      "Heat Resistant Film (Up to 120°C)",
      "Excellent Levelling & Scratch Proof"
    ],
    "popular": true,
    "image": "https://m.media-amazon.com/images/I/51LQ4cQ3u1L._SL1080_.jpg",
    "shades": [
      {
        "name": "Metallic Gold",
        "code": "No. 400",
        "hex": "#D4AF37",
        "image": "https://m.media-amazon.com/images/I/51LQ4cQ3u1L._SL1080_.jpg",
        "price": "₹ 310.00"
      },
      {
        "name": "Sparkling Silver",
        "code": "No. 1580",
        "hex": "#C0C0C0",
        "image": "https://m.media-amazon.com/images/I/51LQ4cQ3u1L._SL1080_.jpg",
        "price": "₹ 290.00"
      },
      {
        "name": "Metallic Copper",
        "code": "No. 402",
        "hex": "#B87333",
        "image": "https://rukminim2.flixcart.com/image/1024/1024/xif0q/spray-paints/g/h/a/400-brown-metallic-brown-spray-paint-new-just-sprey-original-imahb8z8tfhnpcdn.jpeg?q=90",
        "price": "₹ 300.00"
      }
    ]
  },
  {
    "id": 2003,
    "name": "Just Spray JS1 Acrylic Spray Paint - Fluorescent Shades",
    "brand": "Just Spray",
    "topCategory": "Home Paint",
    "subCategory": "Enamel Paint",
    "price": "₹ 280.00",
    "sizes": [
      0.4
    ],
    "properties": [
      "Vivid High-Visibility Day-Glo Pigments",
      "Brilliant Blacklight & UV Reflective Glow",
      "Perfect for Safety Signs, Crafts & Decor",
      "Fast-Drying Non-Fading Acrylic Formula"
    ],
    "popular": true,
    "image": "https://m.media-amazon.com/images/I/61CQJQ-iQtL._SL1080_.jpg",
    "shades": [
      {
        "name": "Fluorescent Green",
        "code": "No. 1005",
        "hex": "#39FF14",
        "image": "https://m.media-amazon.com/images/I/61CQJQ-iQtL._SL1080_.jpg",
        "price": "₹ 280.00"
      },
      {
        "name": "Fluorescent Pink",
        "code": "No. 1006",
        "hex": "#FF007F",
        "image": "https://m.media-amazon.com/images/I/61CQJQ-iQtL._SL1080_.jpg",
        "price": "₹ 280.00"
      },
      {
        "name": "Fluorescent Orange",
        "code": "No. 1004",
        "hex": "#FF5F1F",
        "image": "https://m.media-amazon.com/images/I/61CQJQ-iQtL._SL1080_.jpg",
        "price": "₹ 280.00"
      }
    ]
  },
  {
    "id": 3001,
    "name": "Professional Putty Blade",
    "brand": "Local",
    "topCategory": "Home Paint",
    "subCategory": "Primers",
    "price": "₹ 35.00",
    "sizes": [
      2,
      3,
      4,
      6,
      8,
      10,
      12
    ],
    "unit": " inch",
    "properties": [
      "High-Carbon Tempered Steel Blade",
      "Excellent Flex and Bounce for Smooth Finishing",
      "Rust-Resistant Coating for Prolonged Life",
      "Ergonomically Balanced Non-Slip Grip"
    ],
    "popular": false,
    "image": "https://images.unsplash.com/photo-1563212068-0a75fcc6a72e?auto=format&fit=crop&q=90&w=1200"
  },
  {
    "id": 3002,
    "name": "Heavy Duty Handle Putty Scraper Blade",
    "brand": "Local",
    "topCategory": "Home Paint",
    "subCategory": "Primers",
    "price": "₹ 55.00",
    "sizes": [
      2,
      3,
      4,
      5,
      6
    ],
    "unit": " inch",
    "properties": [
      "Riveted Ergonomic Hardwood Handle",
      "Stiff Carbon Steel Scraper Blade Edge",
      "Ideal for Peeling Paint, Scraping Wall Cracks, and Heavy Putty Work",
      "Reinforced Brass Ferrule for Durability"
    ],
    "popular": false,
    "image": "https://images.unsplash.com/photo-1562259929-b4e1fd3aef09?auto=format&fit=crop&q=90&w=1200"
  },
  {
    "id": 3003,
    "name": "Sheenlac NC Thinner D-13X",
    "brand": "Sheenlac",
    "topCategory": "Home Paint",
    "subCategory": "Thinners & Solvents",
    "price": "₹ 200.00",
    "sizes": [
      0.5,
      1,
      3,
      5,
      20
    ],
    "unit": "L",
    "properties": [
      "Economy Nitrocellulose Lacquer Solubilizing Thinner",
      "Specifically suited for nitrocellulose-based undercoats, primers, and sealers",
      "Ensures rapid drying action and smooth application viscosity control",
      "Prevents paint film cloudiness and leaves a clean, blush-free finish"
    ],
    "popular": true,
    "image": "https://5.imimg.com/data5/HF/OJ/FE/SELLER-2814892/sheenlac-nc-thinner-1000x1000.jpg"
  },
  {
    "id": 3004,
    "name": "Sheenlac NC Thinner SP-58",
    "brand": "Sheenlac",
    "topCategory": "Home Paint",
    "subCategory": "Thinners & Solvents",
    "price": "₹ 240.00",
    "sizes": [
      0.5,
      1,
      3,
      5,
      20
    ],
    "unit": "L",
    "properties": [
      "Premium Gloss-Promoting Nitrocellulose Lacquer Thinner",
      "Specially formulated to dilute high-end lacquers and clear wood coats",
      "Improves leveling properties and vastly increases cured paint gloss levels",
      "Humidity-resistant formula that prevents whitening/blushing of clear finishes"
    ],
    "popular": true,
    "image": "https://5.imimg.com/data5/KT/SB/GLADMIN-2/sheenlac-paint-thinners-1000x1000.jpg"
  },
  {
    "id": 3005,
    "name": "Sheenlac Wood Stainer",
    "brand": "Sheenlac",
    "topCategory": "Home Paint",
    "subCategory": "Wood Finishes",
    "price": "₹ 75.00",
    "sizes": [
      0.1,
      0.2,
      1
    ],
    "unit": "L",
    "properties": [
      "Highlights Natural Wood Grain Patterns with Rich Colors",
      "Excellent Penetration and Color-Retention Properties",
      "Non-Fading & UV-Stable Organic Pigmentation Formulations",
      "Compatible with Spirit Polish, Lacquer, & PU Top Coats"
    ],
    "popular": false,
    "image": "https://5.imimg.com/data5/SELLER/Default/2025/8/538895496/UB/BI/NZ/4616531/wood-stains-manufacturer-1000x1000.jpg",
    "shades": [
      {
        "name": "Walnut",
        "code": "Stainer 1",
        "hex": "#483C32",
        "image": "https://5.imimg.com/data5/SELLER/Default/2025/8/538895496/UB/BI/NZ/4616531/wood-stains-manufacturer-1000x1000.jpg",
        "price": "₹ 55.00"
      },
      {
        "name": "Mahogany",
        "code": "Stainer 2",
        "hex": "#4C0013",
        "image": "https://5.imimg.com/data5/SELLER/Default/2025/8/538895496/UB/BI/NZ/4616531/wood-stains-manufacturer-1000x1000.jpg",
        "price": "₹ 55.00"
      },
      {
        "name": "Teak",
        "code": "Stainer 3",
        "hex": "#A9703E",
        "image": "https://5.imimg.com/data5/SELLER/Default/2025/8/538895496/UB/BI/NZ/4616531/wood-stains-manufacturer-1000x1000.jpg",
        "price": "₹ 55.00"
      },
      {
        "name": "Rosewood",
        "code": "Stainer 4",
        "hex": "#651A14",
        "image": "https://5.imimg.com/data5/SELLER/Default/2025/8/538895496/UB/BI/NZ/4616531/wood-stains-manufacturer-1000x1000.jpg",
        "price": "₹ 55.00"
      },
      {
        "name": "Charcoal Black",
        "code": "Stainer 5",
        "hex": "#36454F",
        "image": "https://5.imimg.com/data5/SELLER/Default/2025/8/538895496/UB/BI/NZ/4616531/wood-stains-manufacturer-1000x1000.jpg",
        "price": "₹ 55.00"
      }
    ]
  },
  {
    "id": 3006,
    "name": "Sheenlac Paint Remover",
    "brand": "Sheenlac",
    "topCategory": "Home Paint",
    "subCategory": "Thinners & Solvents",
    "price": "₹ 160.00",
    "sizes": [
      0.5,
      1
    ],
    "unit": "L",
    "properties": [
      "Quick Acting Paint Film Stripping Formula",
      "Softens Tough Synthetic Enamels, Oil Paints, & Wood Coatings in Minutes",
      "Non-Corrosive to Metals, Plasters, & Hardwoods",
      "Thick Viscous Gel Holds onto Vertical Surfaces"
    ],
    "popular": false,
    "image": "https://sheenlac.com/wp-content/uploads/2024/05/paint-remover3.jpg"
  },
  {
    "id": 3007,
    "name": "Sheenlac NC Sanding Sealer",
    "brand": "Sheenlac",
    "topCategory": "Home Paint",
    "subCategory": "Wood Finishes",
    "price": "₹ 220.00",
    "sizes": [
      0.5,
      1,
      4,
      20
    ],
    "unit": "L",
    "properties": [
      "Highly efficient nitrocellulose-based wood sanding sealer",
      "Quick-drying formula with superior pore-filling properties",
      "Easy to sand, creating a perfectly flat undercoat surface",
      "Prevents topcoat absorption, reducing lacquer consumption"
    ],
    "popular": false,
    "image": "https://5.imimg.com/data5/SELLER/Default/2025/8/538899378/LY/PK/UZ/4616531/nc-sanding-sealer-1000x1000.jpg"
  },
  {
    "id": 3010,
    "name": "Sheenlac Wood Polish (French Polish)",
    "brand": "Sheenlac",
    "topCategory": "Home Paint",
    "subCategory": "Wood Finishes",
    "price": "₹ 110.00",
    "sizes": [
      0.2,
      0.5,
      1,
      4
    ],
    "unit": "L",
    "properties": [
      "Traditional Premium Spirit French Polish for timber",
      "Produces rich, warm transparent amber tones on wood grain",
      "Builds up a beautiful, flat finish of cat-eye depth and luster",
      "Provides reliable protection against moisture, heat, and mild alcohol"
    ],
    "popular": false,
    "image": "https://5.imimg.com/data5/TA/FG/GLADMIN-2/sheenlac-surface-polish-1000x1000.jpg"
  },
  {
    "id": 3008,
    "name": "Turpentine Oil - For Thinning/Drying Oil Paints",
    "slug": "turpentine-oil-for-thinning-drying-oil-paints",
    "seoTitle": "Turpentine Oil - For Thinning/Drying Oil Paints",
    "seoDescription": "Buy Turpentine Oil - For Thinning/Drying Oil Paints online at wholesale prices. Pure mineral turpentine oil solvent for thinning synthetic enamels, oil paints, varnishes & cleaning painting brushes and rollers.",
    "seoKeywords": "Turpentine Oil, Turpentine Oil For Thinning Drying Oil Paints, Mineral Turpentine Oil, Oil Paint Thinner, Enamel Paint Thinner, Paint Brush Cleaner, Turpentine Thinner 500ml 1L 3L 5L",
    "brand": "Local",
    "topCategory": "Home Paint",
    "subCategory": "Thinners & Solvents",
    "price": "₹ 90.00",
    "sizes": [
      0.5,
      1,
      3,
      5
    ],
    "unit": "L",
    "properties": [
      "Genuine Mineral Turpentine Oil for Thinning & Drying Oil Paints",
      "Enhances Synthetic Enamel Wetting, Coverage & Brush Flow Control",
      "Effective for Cleansing Paint Brushes, Rollers & Spray Equipment",
      "Aromatic Hydrocarbon Solvent with Controlled Evaporation Rate"
    ],
    "popular": false,
    "image": "/assets/aistudio/Clear_Ribbed_Water_Bottle_52311ca2.webp"
  },
  {
    "id": 3009,
    "name": "Ajax Waterproof Emery Sandpaper",
    "brand": "Ajax",
    "topCategory": "Home Paint",
    "subCategory": "Painting Tools",
    "price": "₹ 15.00",
    "sizes": [
      80,
      120,
      150,
      180,
      220,
      320,
      400,
      600,
      800,
      1000,
      1200,
      1500,
      2000
    ],
    "unit": " Grit",
    "properties": [
      "Latex C-Weight Paper Backing Prevents Curling",
      "Electrostatic Silicon Carbide Grains",
      "Wet Sanding Prevents Dust Clogging and Heat Buildup",
      "Highly Flexible Backing Contours Comfortably in Hand"
    ],
    "popular": true,
    "image": "https://images.unsplash.com/photo-1572224419992-698b6a3b2b8e?auto=format&fit=crop&q=90&w=1200"
  },
  {
    "id": 9010,
    "name": "Ajax Red Dry Emery Sandpaper",
    "brand": "Ajax",
    "topCategory": "Home Paint",
    "subCategory": "Painting Tools",
    "price": "₹ 12.00",
    "sizes": [
      60,
      80,
      100,
      120,
      150,
      180,
      220
    ],
    "unit": " Grit",
    "properties": [
      "Rigid Heavy-Duty Kraft Paper Material",
      "High Grade Tough Fused Aluminum Oxide Grains",
      "Ideal for Iron Descaling, Wall Putty Leveling, & Wood Shaving",
      "High-Tension Bond Adhesion prevents premature grain shed"
    ],
    "popular": false,
    "image": "https://m.media-amazon.com/images/I/61CQJQ-iQtL._SL1080_.jpg"
  },
  {
    "id": 3011,
    "name": "Ajax Waterproof Emery Sanding Roll",
    "brand": "Ajax",
    "topCategory": "Home Paint",
    "subCategory": "Painting Tools",
    "price": "₹ 650.00",
    "sizes": [
      80,
      120,
      150,
      180,
      220,
      320,
      400
    ],
    "unit": " Grit",
    "properties": [
      "Premium Continuous Cloth-Backed Sander Roll format",
      "Resilient Silicon Carbide Bonds withstand heavy machine friction",
      "Highly adaptable width for hand blocks and profile sanders",
      "Saves cost compared to pre-cut sheet equivalents"
    ],
    "popular": false,
    "image": "https://images.unsplash.com/photo-1563212068-0a75fcc6a72e?auto=format&fit=crop&q=90&w=1200"
  },
  {
    "id": 3012,
    "name": "Ajax Red Dry Emery Sanding Roll",
    "brand": "Ajax",
    "topCategory": "Home Paint",
    "subCategory": "Painting Tools",
    "price": "₹ 550.00",
    "sizes": [
      60,
      80,
      100,
      120,
      150,
      180,
      220
    ],
    "unit": " Grit",
    "properties": [
      "Heavy J-Weight Flexible Cotton Cloth Backing",
      "Aggressive Aluminum Oxide Grain Formulation",
      "Designed for Rapid Rust Descaling and Metal Grinding",
      "Perfect tear-off utility roll for paint workshops"
    ],
    "popular": false,
    "image": "https://images.unsplash.com/photo-1562259929-b4e1fd3aef09?auto=format&fit=crop&q=90&w=1200"
  },
  {
    "id": 3013,
    "name": "Cotton Banian Waste (Cleaning Rag)",
    "brand": "Local",
    "topCategory": "Home Paint",
    "subCategory": "Painting Tools",
    "price": "₹ 80.00",
    "sizes": [
      1,
      5,
      10
    ],
    "unit": "kg",
    "properties": [
      "Super-Absorbent Pure Cotton Hosiery Waste Material",
      "Absolutely Lint-Free, Leaves Zero Hair or Strands behind",
      "Stitched & Pre-Sorted for Seamless Hand Polishing & Oil Wiping",
      "Highly economical and biodegradable cleaning solution"
    ],
    "popular": false,
    "image": "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&q=90&w=1200"
  },
  {
    "id": 3014,
    "name": "Jaya Diamond Paint Brush",
    "brand": "Jaya",
    "topCategory": "Home Paint",
    "subCategory": "Painting Tools",
    "price": "₹ 45.00",
    "sizes": [
      2,
      4
    ],
    "unit": " inch",
    "properties": [
      "Premium Pure Natural Black Pig Bristles",
      "Epoxy-Set Grains Prevent Hair Loss under Solvent Attacks",
      "Handmade contoured Birchwood handle for long shift comfort",
      "Heavy duty brass ferrule ensures stability"
    ],
    "popular": true,
    "image": "https://images.unsplash.com/photo-1572224419992-698b6a3b2b8e?auto=format&fit=crop&q=90&w=1200"
  },
  {
    "id": 3015,
    "name": "Bawa Joker Series Paint Brush",
    "brand": "Bawa",
    "topCategory": "Home Paint",
    "subCategory": "Painting Tools",
    "price": "₹ 30.00",
    "sizes": [
      1,
      1.5,
      2,
      2.5,
      3,
      4
    ],
    "unit": " inch",
    "properties": [
      "Economical Trade Range Joker Series",
      "Synthetic Soft-Taper bristles provide high paint pickup",
      "Ergonomically engineered composite grip",
      "Suitable for general touch-up work and utility cleaning"
    ],
    "popular": false,
    "image": "https://m.media-amazon.com/images/I/61CQJQ-iQtL._SL1080_.jpg"
  },
  {
    "id": 3016,
    "name": "Bawa Prince Series Paint Brush",
    "brand": "Bawa",
    "topCategory": "Home Paint",
    "subCategory": "Painting Tools",
    "price": "₹ 40.00",
    "sizes": [
      1,
      1.5,
      2,
      2.5,
      3,
      4
    ],
    "unit": " inch",
    "properties": [
      "Flagship Prince Range Brush Set",
      "Highly Packed Natural-Synthetic Blend for excellent leveling",
      "Double-Thick Ferrule keeps bristles aligned during heavy brush loads",
      "Ideal for Fine Enamels, Acrylic Emulsions, and PU topcoats"
    ],
    "popular": true,
    "image": "https://images.unsplash.com/photo-1563212068-0a75fcc6a72e?auto=format&fit=crop&q=90&w=1200"
  },
  {
    "id": 3017,
    "name": "Bawa Touchwood Polish Brush",
    "brand": "Bawa",
    "topCategory": "Home Paint",
    "subCategory": "Painting Tools",
    "price": "₹ 50.00",
    "sizes": [
      1,
      2,
      3,
      4
    ],
    "unit": " inch",
    "properties": [
      "Finely Tapered Natural Bristles for streakless lacquer coats",
      "Saves paint and polish consumption via perfect capillary release",
      "Balanced short-handle grip design for close-up wood finishing work",
      "Rust-proof copper-plated hardware"
    ],
    "popular": false,
    "image": "https://images.unsplash.com/photo-1562259929-b4e1fd3aef09?auto=format&fit=crop&q=90&w=1200"
  },
  {
    "id": 3018,
    "name": "Bawa Snowcem Exterior Brush",
    "brand": "Bawa",
    "topCategory": "Home Paint",
    "subCategory": "Painting Tools",
    "price": "₹ 110.00",
    "sizes": [
      3,
      4.75
    ],
    "unit": " inch",
    "properties": [
      "Heavy Wall Whitewashing & Snowcem Exterior paint application",
      "Extra long synthetic reservoir bristles hold massive volumes of paint",
      "Tough heavy duty polymer handle withstands external surface abrasion",
      "Saves effort on large stucco, concrete, or rough masonry walls"
    ],
    "popular": false,
    "image": "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&q=90&w=1200"
  },
  {
    "id": 3019,
    "name": "Professional Fine Lettering Brush",
    "brand": "Local",
    "topCategory": "Home Paint",
    "subCategory": "Painting Tools",
    "price": "₹ 15.00",
    "sizes": [
      0,
      1,
      2,
      3,
      4,
      5,
      6,
      8
    ],
    "unit": " No.",
    "properties": [
      "Ultra-Fine Pointer Synthetic Fiber Bristles",
      "Maintains needle-like precision during long lettering strokes",
      "Polished long handles provide micro-angle rotation control",
      "Ideal for nameboards, signage typography, & fine detailing work"
    ],
    "popular": false,
    "image": "https://images.unsplash.com/photo-1572224419992-698b6a3b2b8e?auto=format&fit=crop&q=90&w=1200"
  },
  {
    "id": 3020,
    "name": "Lettering Art Paint Brush Set",
    "brand": "Local",
    "topCategory": "Home Paint",
    "subCategory": "Painting Tools",
    "price": "₹ 180.00",
    "sizes": [
      1
    ],
    "unit": " Set",
    "properties": [
      "8-Piece curated lettering brush kit containing No. 0 to No. 12",
      "Assortment of round, flat, and fine liners for dynamic typography",
      "Saves cost compared to buying individual lettering brushes",
      "Convenient protective vinyl rollup wrap included"
    ],
    "popular": false,
    "image": "https://m.media-amazon.com/images/I/61CQJQ-iQtL._SL1080_.jpg"
  },
  {
    "id": 3021,
    "name": "Classic Round Bristle Brush",
    "brand": "Local",
    "topCategory": "Home Paint",
    "subCategory": "Painting Tools",
    "price": "₹ 20.00",
    "sizes": [
      2,
      4,
      6,
      8,
      10,
      12
    ],
    "unit": " No.",
    "properties": [
      "Fully Rounded Bristle head for tubular painting & corner cut-ins",
      "Tightly bound steel wire ferrule ensures zero hair release",
      "Ergonomic handle ensures even wrist rotation",
      "Excellent for iron pipes, railings, & structural metal works"
    ],
    "popular": false,
    "image": "https://images.unsplash.com/photo-1563212068-0a75fcc6a72e?auto=format&fit=crop&q=90&w=1200"
  },
  {
    "id": 3022,
    "name": "Classic Round Painting Brush Set",
    "brand": "Local",
    "topCategory": "Home Paint",
    "subCategory": "Painting Tools",
    "price": "₹ 220.00",
    "sizes": [
      1
    ],
    "unit": " Set",
    "properties": [
      "6-Piece round brush selection ranging from No. 2 to No. 12",
      "Strong natural bristles maintain shape after multiple washes",
      "Ideal for industrial painters and fabrication workshops",
      "Heavy duty cardboard tray keeps brushes organised"
    ],
    "popular": false,
    "image": "https://images.unsplash.com/photo-1562259929-b4e1fd3aef09?auto=format&fit=crop&q=90&w=1200"
  },
  {
    "id": 3023,
    "name": "High Density Interior Wall Paint Roller",
    "brand": "Local",
    "topCategory": "Home Paint",
    "subCategory": "Painting Tools",
    "price": "₹ 95.00",
    "sizes": [
      4,
      6,
      9
    ],
    "unit": " inch",
    "properties": [
      "Premium woven acrylic sleeve holds massive volumes of emulsion",
      "Extremely low-splatter design keeps the floors clean",
      "Ensures dynamic leveling with zero orange-peel textures on walls",
      "Reinforced heavy duty steel wire cage frame with threaded handle"
    ],
    "popular": true,
    "image": "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&q=90&w=1200"
  },
  {
    "id": 3024,
    "name": "Polyester Rugged Exterior Wall Roller",
    "brand": "Local",
    "topCategory": "Home Paint",
    "subCategory": "Painting Tools",
    "price": "₹ 110.00",
    "sizes": [
      4,
      6,
      9
    ],
    "unit": " inch",
    "properties": [
      "Extra long 18mm nap polyester sleeve crawls into masonry gaps",
      "Solvent-resistant plastic core prevents collapsing during heavy work",
      "Optimized for acrylic exteriors, latex finishes, & cement paints",
      "Double-welded zinc steel frame prevents bending under hand pressure"
    ],
    "popular": false,
    "image": "https://images.unsplash.com/photo-1572224419992-698b6a3b2b8e?auto=format&fit=crop&q=90&w=1200"
  },
  {
    "id": 3025,
    "name": "Premium Mohair Smooth Finish Roller",
    "brand": "Local",
    "topCategory": "Home Paint",
    "subCategory": "Painting Tools",
    "price": "₹ 140.00",
    "sizes": [
      4,
      6,
      9
    ],
    "unit": " inch",
    "properties": [
      "Pure Natural Mohair sleeve designed for premium gloss coating",
      "Lint-free design guarantees zero stray hairs in paint film",
      "Highly recommended for epoxies, urethanes, floor coatings, & lacquers",
      "Yields a glass-like finish on flat wood & metal surfaces"
    ],
    "popular": false,
    "image": "https://m.media-amazon.com/images/I/61CQJQ-iQtL._SL1080_.jpg"
  },
  {
    "id": 3026,
    "name": "Textured Foam Sponge Roller",
    "brand": "Local",
    "topCategory": "Home Paint",
    "subCategory": "Painting Tools",
    "price": "₹ 65.00",
    "sizes": [
      4,
      6,
      9
    ],
    "unit": " inch",
    "properties": [
      "Fine-Cell High Density Polyurethane Foam sleeve",
      "Maintains uniform pressure for zero bubbling during application",
      "Perfect for water-based acrylic lacquers & light undercoat primers",
      "Saves paint consumption with thin uniform film laydowns"
    ],
    "popular": false,
    "image": "https://images.unsplash.com/photo-1563212068-0a75fcc6a72e?auto=format&fit=crop&q=90&w=1200"
  },
  {
    "id": 3027,
    "name": "Gorila Cement Color Oxide Powder",
    "brand": "Gorila",
    "topCategory": "Home Paint",
    "subCategory": "Wood Finishes",
    "price": "₹ 95.00",
    "sizes": [
      1,
      25
    ],
    "unit": "kg",
    "properties": [
      "Ultra-fine premium grade metal oxide pigments",
      "Outstanding UV-resistance and lightfastness, never fades",
      "Excellent hiding power & tinting strength in plaster and cement mixes",
      "Perfect for paver blocks, terrazzo floors, pointing mortar, and designer concretes"
    ],
    "popular": true,
    "image": "https://5.imimg.com/data5/SELLER/Default/2022/10/SI/LI/TD/3923053/iron-oxide-red-powder-500x500.jpg",
    "shades": [
      {
        "name": "Red Oxide",
        "code": "Gorila Red",
        "hex": "#8B0000",
        "image": "https://5.imimg.com/data5/SELLER/Default/2022/10/SI/LI/TD/3923053/iron-oxide-red-powder-500x500.jpg",
        "price": "₹ 95.00"
      },
      {
        "name": "Yellow Oxide",
        "code": "Gorila Yellow",
        "hex": "#D4AF37",
        "image": "https://5.imimg.com/data5/SELLER/Default/2022/10/SZ/HL/MS/3923053/iron-oxide-yellow-powder-500x500.jpg",
        "price": "₹ 110.00"
      },
      {
        "name": "Green Oxide",
        "code": "Gorila Green",
        "hex": "#006400",
        "image": "https://5.imimg.com/data5/SELLER/Default/2022/10/PP/OQ/HL/3923053/green-oxide-powder-500x500.jpg",
        "price": "₹ 150.00"
      },
      {
        "name": "Blue Oxide",
        "code": "Gorila Blue",
        "hex": "#00008B",
        "image": "https://5.imimg.com/data5/SELLER/Default/2022/10/EX/OF/UI/3923053/blue-oxide-powder-500x500.jpg",
        "price": "₹ 160.00"
      },
      {
        "name": "Black Oxide",
        "code": "Gorila Black",
        "hex": "#1A1A1A",
        "image": "https://5.imimg.com/data5/SELLER/Default/2022/10/TK/VT/UK/3923053/black-oxide-powder-500x500.jpg",
        "price": "₹ 110.00"
      }
    ]
  },
  {
    "id": 3028,
    "name": "Standard Painting Tray (9 Inch)",
    "brand": "Local",
    "topCategory": "Home Paint",
    "subCategory": "Painting Tools",
    "price": "₹ 75.00",
    "sizes": [
      9
    ],
    "unit": " inch",
    "properties": [
      "Heavy duty solvent-resistant plastic construction",
      "Ribbed pattern rolling ramp spreads paint evenly across the sleeve",
      "Stable flat base avoids tipping during busy shifts",
      "Slightly sloped reservoir channels paint back to the base efficiently"
    ],
    "popular": false,
    "image": "https://images.unsplash.com/photo-1562259929-b4e1fd3aef09?auto=format&fit=crop&q=90&w=1200"
  },
  {
    "id": 3029,
    "name": "Professional Masking Tape (General Purpose)",
    "brand": "Local",
    "topCategory": "Home Paint",
    "subCategory": "Painting Tools",
    "price": "₹ 25.00",
    "sizes": [
      0.5,
      1,
      1.5,
      2,
      3
    ],
    "unit": " inch",
    "properties": [
      "Curried crepe paper with controlled adhesion properties",
      "Clean-peel adhesive leaves zero sticky residues behind up to 48 hours",
      "Resistant to water-based paint bleed-throughs",
      "Easy hand-tearable format makes work fast and painless"
    ],
    "popular": true,
    "image": "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&q=90&w=1200"
  },
  {
    "id": 4008,
    "name": "WeatherCoat Exterior Primer",
    "brand": "Berger Paints",
    "topCategory": "Home Paint",
    "subCategory": "Primers",
    "price": "₹ 160.00",
    "sizes": [
      1,
      4,
      10,
      20
    ],
    "unit": "L",
    "properties": [
      "Superior Alkali and Efflorescence Resistance",
      "Excellent Bonding Medium for Exterior Top Coats",
      "Reduces Top Coat Paint Consumption significantly",
      "Fills Surface Porosity on Concrete walls"
    ],
    "popular": false,
    "image": "https://bergerpaints.com.sg/wp-content/uploads/2024/02/water_based-Sealer.png"
  },
  {
    "id": 4009,
    "name": "BP White Interior Primer (Water Based)",
    "slug": "bp-white-primer-(water-based)",
    "brand": "Berger Paints",
    "topCategory": "Home Paint",
    "subCategory": "Primers",
    "price": "₹ 120.00",
    "sizes": [
      1,
      4,
      10,
      20
    ],
    "unit": "L",
    "properties": [
      "Fast-Drying Premium Acrylic Emulsion Primer",
      "Whites of extreme opacity and coverage strength",
      "Creates a solid chemical bond on plaster substrates",
      "Prevents paint patchiness and color variations"
    ],
    "popular": true,
    "image": "https://m.media-amazon.com/images/I/61AHShwUXoL.jpg_BO30,255,255,255_UF750,750_SR1910,1000,0,C_QL100_.jpg"
  },
  {
    "id": 4010,
    "name": "BP Cement Primer (Solvent Based)",
    "brand": "Berger Paints",
    "topCategory": "Home Paint",
    "subCategory": "Primers",
    "price": "₹ 190.00",
    "sizes": [
      1,
      4,
      10,
      20
    ],
    "unit": "L",
    "properties": [
      "Deep Penetrating Oil-Based Wall Sealer",
      "Locks Loose Chalky Grains on old plaster substrates",
      "Extremely Resistant to High Alkali Action",
      "Guarantees a permanent rust/damp seal under topcoats"
    ],
    "popular": false,
    "image": "https://i.ytimg.com/vi/RBjK5vMhOqw/sddefault.jpg"
  },
  {
    "id": 4012,
    "name": "Luxol Satin Finish",
    "brand": "Berger Paints",
    "topCategory": "Home Paint",
    "subCategory": "Enamel Paint",
    "price": "₹ 310.00",
    "sizes": [
      0.5,
      1,
      4,
      10,
      20
    ],
    "unit": "L",
    "properties": [
      "Premium Soft Satin Non-Reflective Matt Finish",
      "Provides a highly sophisticated smooth silk luster",
      "Washable and Solvent-Resistant Surface",
      "Perfect for gates, metal window grilles, and wooden doors"
    ],
    "popular": false,
    "image": "https://m.media-amazon.com/images/I/71V+3PeIOIL._AC_UF1000,1000_QL80_.jpg"
  },
  {
    "id": 4014,
    "name": "Luxol PU Enamel Paint - For Metal and Wood Finishes",
    "seoTitle": "Luxol PU Enamel Paint - For Metal and Wood Finishes",
    "seoDescription": "Buy Berger Luxol PU Enamel Paint - For Metal and Wood Finishes online at wholesale prices. 4 Years Warranty polyurethane enamel for wooden doors, furniture, gates & metal surfaces in White, Black, Dark Grey, Smoke Grey, Golden Yellow, Signal Red, Blue, Green & custom RAL shades.",
    "seoKeywords": "Luxol PU Enamel Paint, Luxol PU Enamel, Metal and Wood Finishes, Berger Luxol PU Enamel, polyurethane enamel paint, RAL shade PU enamel",
    "brand": "Berger Paints",
    "topCategory": "Home Paint",
    "subCategory": "Enamel Paint",
    "price": "₹ 390.00",
    "sizes": [
      0.5,
      1,
      4
    ],
    "unit": "L",
    "properties": [
      "Engineering Grade Polyurethane (PU) Enamel for Metal & Wood Finishes (4 Years Warranty)",
      "Extreme Hardness & Absolute Scratch Shield",
      "Maintains High Gloss and Color without Yellowing in UV",
      "Available in 8 Standard Colors & Custom RAL Shade Codes"
    ],
    "popular": false,
    "image": "/assets/aistudio/Berger_Luxol_PU_Enamel_Paint_Can_fe1cf491.webp"
  },
  {
    "id": 4015,
    "name": "Home Shield Dampstop",
    "brand": "Berger Paints",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 350.00",
    "sizes": [
      1,
      4,
      10,
      20
    ],
    "unit": "L",
    "properties": [
      "Crystalline Waterproofing Compound for Concrete & Plaster",
      "Withstands up to 7 Bars of Positive & Negative water pressure",
      "Blocks saltpeter efflorescence and bubbling of paint",
      "Single-Pack Easy Cold Brush Application"
    ],
    "popular": true,
    "image": "https://5.imimg.com/data5/SELLER/Default/2023/9/346440914/LA/MQ/KL/138991556/berger-dampstop-duo.jpeg"
  },
  {
    "id": 4016,
    "name": "Home Shield Latex Shield 2K",
    "brand": "Berger Paints",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 290.00",
    "sizes": [
      1,
      4,
      10,
      20
    ],
    "unit": "L",
    "properties": [
      "Acrylic Polymer Modifier and Bonding Agent",
      "Increases Tensile & Flexural strength of mortar mixes",
      "Reduces Water Absorption and Cracking significantly",
      "Perfect for structural repair mortar, bathroom screeds, and roof seals"
    ],
    "popular": false,
    "image": "https://content.jdmagicbox.com/quickquotes/images_main/berger-home-shield-construction-chemical-377205466-9opi6.jpg?impolicy=queryparam&im=Resize=(1000,1000),aspect=fit"
  },
  {
    "id": 4017,
    "name": "Home Shield Waterproof Putty",
    "brand": "Berger Paints",
    "topCategory": "Home Paint",
    "subCategory": "Primers",
    "price": "₹ 45.00",
    "sizes": [
      1,
      5,
      20,
      40
    ],
    "unit": "kg",
    "properties": [
      "Silicone Additive Hydrophobic Premium White Putty",
      "Creates a fully waterproof barrier under interior/exterior paints",
      "Fills and levels plaster pores with a super smooth touch",
      "Outstanding peeling resistance and high bonding strength"
    ],
    "popular": false,
    "image": "https://paintpoint.pk/wp-content/uploads/2023/06/Berger-Paints-Shell-Black-Bituman.png"
  },
  {
    "id": 4018,
    "name": "Home Shield Wall Shield 2K",
    "brand": "Berger Paints",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 420.00",
    "sizes": [
      1,
      4,
      10,
      20
    ],
    "unit": "L",
    "properties": [
      "Elastomeric Acrylic-Cementitious Waterproofing Membrane",
      "Highly Flexible - Bridges Hairline Cracks comfortability",
      "Perfect for terrace roofs, water tanks, balconies, and wet areas",
      "Chemical and salt resistant breathable coating"
    ],
    "popular": false,
    "image": "https://image.makewebcdn.com/makeweb/r_409x409/M1sidwdt1/Beger/Beger_Shield_2in1_Sheen.jpg?v=202405291424"
  },
  {
    "id": 4021,
    "name": "BP White Wood Primer",
    "brand": "Berger Paints",
    "topCategory": "Home Paint",
    "subCategory": "Primers",
    "price": "₹ 140.00",
    "sizes": [
      0.5,
      1,
      4,
      10,
      20
    ],
    "unit": "L",
    "properties": [
      "Premium Wood Pore Sealing Undercoat Primer",
      "Prevents absorption of costly synthetic finishes",
      "Outstanding sandability for smooth surface preparation",
      "Inhibits wood moisture rot and tannin staining"
    ],
    "popular": false,
    "image": "https://5.imimg.com/data5/ANDROID/Default/2022/8/KE/HN/WB/127601061/product-jpeg.jpg"
  },
  {
    "id": 4022,
    "name": "iPaint DIY Roller (9 Inch)",
    "brand": "Berger Paints",
    "topCategory": "Home Paint",
    "subCategory": "Painting Tools",
    "price": "₹ 120.00",
    "sizes": [
      4,
      6,
      9
    ],
    "unit": " inch",
    "properties": [
      "High-Density Microfiber Sleeve for No-Splatter Painting",
      "Ensures dynamic paint pickup and flawless even discharge",
      "Robust rust-free steel cage with comfortable ergonomic grip",
      "Re-usable and easy to wash with water or thinners"
    ],
    "popular": true,
    "image": "https://images.bergerpaints.com/s3fs-public/2023-10/ipaint glow in dark kit.png?format=webp&width=1200&quality=95"
  },
  {
    "id": 4023,
    "name": "Professional Heavy Duty Roller",
    "brand": "Berger Paints",
    "topCategory": "Home Paint",
    "subCategory": "Painting Tools",
    "price": "₹ 180.00",
    "sizes": [
      9
    ],
    "unit": " inch",
    "properties": [
      "Heavy-Duty Woven Polyester sleeve with 12mm nap",
      "Perfect for rough masonry plaster, stucco, and brickwork",
      "Fitted with professional double-welded steel frame structure",
      "Outstanding speed and coverage on large exterior/interior walls"
    ],
    "popular": false,
    "image": "https://spng.pngfind.com/pngs/s/71-716416_home-decor-paint-roller-tools-paint-color-home.png"
  },
  {
    "id": 4024,
    "name": "Home Shield Tile Adhesive Pro",
    "brand": "Berger Paints",
    "topCategory": "Home Paint",
    "subCategory": "Tile Adhesives",
    "price": "₹ 15.00",
    "sizes": [
      20,
      40
    ],
    "unit": "kg",
    "properties": [
      "Polymer-Modified C-1 Grade Cementitious Tile Adhesive",
      "Outstanding slip resistance and open time duration",
      "Strong bonding on ceramic tiles, vitrified tiles, & mosaics",
      "Prevents hollow sounds and cracking after dry cures"
    ],
    "popular": false,
    "image": "https://images.jdmagicbox.com/quickquotes/images_main/tile-adhesive-2219993490-4lob7xqz.jpg"
  },
  {
    "id": 4025,
    "name": "Home Shield Epoxy Tile Grout",
    "brand": "Berger Paints",
    "topCategory": "Home Paint",
    "subCategory": "Tile Adhesives",
    "price": "₹ 280.00",
    "sizes": [
      1,
      5
    ],
    "unit": "kg",
    "properties": [
      "Three-Component Stain-Free Waterproof Tile Grout",
      "Excellent chemical and mechanical resistance in kitchens & bathrooms",
      "Anti-fungal, anti-bacterial hygiene defense system",
      "Maintains vibrant, color-fast, non-cracking grout lines"
    ],
    "popular": true,
    "image": "/assets/aistudio/Berger_Epoxy_Tile_Grout_Bucket_a6d61114.webp"
  },
  {
    "id": 4026,
    "name": "Butterfly GP Silicone Sealant",
    "brand": "Berger Paints",
    "topCategory": "Home Paint",
    "subCategory": "Painting Tools",
    "price": "₹ 160.00",
    "sizes": [
      280
    ],
    "unit": "ml",
    "properties": [
      "General Purpose Acetic-Curing Silicone Sealant",
      "Flexible elastic seal prevents water leaks and damp air drafts",
      "Ideal for glass window frames, basins, aluminum channels, and tiles",
      "Outstanding UV stable adhesion, never yellows or cracks"
    ],
    "popular": true,
    "image": "https://narandasandsons.com/wp-content/uploads/2025/10/48-1.png"
  },
  {
    "id": 4027,
    "name": "Butterfly GP Pro Silicone Sealant",
    "brand": "Berger Paints",
    "topCategory": "Home Paint",
    "subCategory": "Painting Tools",
    "price": "₹ 240.00",
    "sizes": [
      280
    ],
    "unit": "ml",
    "properties": [
      "Professional-Grade Heavy Duty High-Tension Sealant",
      "Elite elongation and high movement capability performance",
      "Outstanding structural bond strength on glass, ceramic, and metal",
      "Fungus-proof formula, perfect for clean-room and sanitary seals"
    ],
    "popular": false,
    "image": "https://www.sealantsupplies.co.uk/wp-content/uploads/2021/03/Arbo_Sil_LM-1.jpg.webp"
  },
  {
    "id": 4028,
    "name": "Woodkeeper Melamine Gold",
    "brand": "Berger Paints",
    "topCategory": "Home Paint",
    "subCategory": "Wood Finishes",
    "price": "₹ 260.00",
    "sizes": [
      1,
      4
    ],
    "unit": "L",
    "properties": [
      "Two-Pack Premium Acid-Cured Melamine Wood Coating",
      "Preserves and accentuates natural grains with high transparency",
      "Outstanding resistance to alcohol, boiling tea/coffee, and hot water",
      "Excellent hard-wearing anti-abrasion protection layer"
    ],
    "popular": true,
    "image": "https://m.media-amazon.com/images/I/71tQvmQILTL._AC_UF1000,1000_QL80_.jpg"
  },
  {
    "id": 4029,
    "name": "Imperia Gold PU Wood Finish",
    "brand": "Berger Paints",
    "topCategory": "Home Paint",
    "subCategory": "Wood Finishes",
    "price": "₹ 480.00",
    "sizes": [
      1,
      4
    ],
    "unit": "L",
    "properties": [
      "Ultra-Luxury Polyurethane Wood Coating Finish",
      "Superlative gloss and mirror depth finish with non-yellowing traits",
      "Excellent toughness, impact, and high-scratch protection",
      "Optimal flexibility adapts to seasonal timber contractions"
    ],
    "popular": true,
    "image": "/assets/aistudio/Berger_Imperia_Gold_Paint_Can_Packshot_bc346297.webp"
  },
  {
    "id": 4030,
    "name": "Imperia Wood Block Primer",
    "brand": "Berger Paints",
    "topCategory": "Home Paint",
    "subCategory": "Wood Finishes",
    "price": "₹ 290.00",
    "sizes": [
      1,
      4
    ],
    "unit": "L",
    "properties": [
      "Two-Pack Polyurethane Blocking Undercoat Primer",
      "Stops tannin bleeding and oil leaching from oily teakwoods",
      "Provides a robust, highly stable foundation for top PU coats",
      "Outstanding sanding ease for swift professional operations"
    ],
    "popular": false,
    "image": "https://lookaside.fbsbx.com/lookaside/crawler/media/?media_id=999128590447715"
  },
  {
    "id": 4031,
    "name": "Protecton Epilux 155 Epoxy Primer",
    "brand": "Berger Paints",
    "topCategory": "Industrial",
    "subCategory": "Epoxy Paint",
    "price": "₹ 340.00",
    "sizes": [
      4,
      20
    ],
    "unit": "L",
    "properties": [
      "Two-Pack High-Build Polyamide-Cured Epoxy Primer",
      "Outstanding anti-corrosive protective film on steel surfaces",
      "High salt spray resistance, suitable for chemical atmospheres",
      "Can be topcoated with Epoxy, PU, or Chlorinated Rubber paints"
    ],
    "popular": true,
    "image": "https://ik.imagekit.io/fepy/cdn/catalog/product/f/l/floor_guard_epoxy_top_coat-5lt_1__2_13.png"
  },
  {
    "id": 4032,
    "name": "Berger Industrial Epoxy Paint - Epilux 155 HB Enamel Paint",
    "seoTitle": "Berger Industrial Epoxy Paint - Epilux 155 HB Enamel Paint | Buy Online",
    "seoDescription": "Buy Berger Industrial Epoxy Paint - Epilux 155 HB Enamel Paint in 4L (₹1,480) & 20L (₹6,800) packs. Heavy-duty two-pack polyamide epoxy coating in White, Black, Dark Grey, Smoke Grey, Golden Yellow, Signal Red, Blue, Green & custom RAL shades.",
    "seoKeywords": "Berger Industrial Epoxy Paint, Epilux 155 HB Enamel Paint, Berger Protecton Epilux 155 HB, industrial epoxy enamel 4L 20L, RAL shade epoxy paint, Dark Grey Smoke Grey Golden Yellow Signal Red Blue Green epoxy",
    "brand": "Berger Paints",
    "topCategory": "Industrial",
    "subCategory": "Epoxy Paint",
    "price": "₹ 1,480.00",
    "sizes": [
      4,
      20
    ],
    "sizePrices": {
      "4": 1480,
      "20": 6800
    },
    "unit": "L",
    "shades": [
      {
        "name": "White",
        "code": "WHITE",
        "hex": "#FFFFFF"
      },
      {
        "name": "Black",
        "code": "BLACK",
        "hex": "#1A1A1A"
      },
      {
        "name": "Dark Grey",
        "code": "DARK GREY",
        "hex": "#4A4E52"
      },
      {
        "name": "Smoke Grey",
        "code": "SMOKE GREY",
        "hex": "#7A8084"
      },
      {
        "name": "Golden Yellow",
        "code": "GOLDEN YELLOW",
        "hex": "#E5A01D"
      },
      {
        "name": "Signal Red",
        "code": "SIGNAL RED",
        "hex": "#B81D24"
      },
      {
        "name": "Blue",
        "code": "BLUE",
        "hex": "#1E5AA8"
      },
      {
        "name": "Green",
        "code": "GREEN",
        "hex": "#1B7A43"
      }
    ],
    "allowRalShades": true,
    "properties": [
      "Two-Pack High-Build Polyamide-Cured Industrial Epoxy Enamel (3:1 Mixing Ratio)",
      "Superior defense against water condensation, mineral oils, and chemical splashes",
      "Hard, abrasion-resistant gloss/semi-gloss topcoat for structural steel & machinery",
      "Available in 4L & 20L packs — White, Black, Dark Grey, Smoke Grey, Golden Yellow, Signal Red, Blue, Green & RAL codes"
    ],
    "popular": false,
    "image": "/assets/aistudio/Green_Berger_Epilux_Industrial_Paint_Drum_9548146d.webp"
  },
  {
    "id": 4033,
    "name": "Berger Epilux 4 Zinc Rich Epoxy Primer Industrial Grade",
    "seoTitle": "Berger Epilux 4 Zinc Rich Epoxy Primer Industrial Grade (4L & 20L)",
    "seoDescription": "Buy Berger Epilux 4 Zinc Rich Epoxy Primer - Industrial Grade online at wholesale prices. Two-pack epoxy zinc-rich primer containing over 85% pure metallic zinc for sacrificial cathodic corrosion protection on industrial steel, marine structures, and coastal plants.",
    "seoKeywords": "Berger Epilux 4 Zinc Rich Primer, Protecton Epilux 4, Berger epoxy zinc rich primer 4L 20L, industrial zinc rich primer, sacrificial cathodic metal primer",
    "slug": "berger-epilux-4-zinc-rich-epoxy-primer-industrial-grade",
    "brand": "Berger Paints",
    "topCategory": "Industrial",
    "subCategory": "Epoxy Paint",
    "price": "₹ 520.00",
    "sizes": [
      4,
      20
    ],
    "unit": "L",
    "properties": [
      "Two-Pack Epoxy Zinc Rich Anticorrosive Primer",
      "Contains over 85% pure metallic zinc in dry film for cathodic defense",
      "Elite sacrificial protective coating for coastal and marine steel",
      "Outstanding solvent and chemical resistance profile"
    ],
    "popular": true,
    "image": "/assets/aistudio/Green_Berger_Protecton_Industrial_Paint_Drum_e4ebfb0a.webp"
  },
  {
    "id": 4034,
    "name": "Protecton Epilux 4 HB Epoxy Coating",
    "brand": "Berger Paints",
    "topCategory": "Industrial",
    "subCategory": "Epoxy Paint",
    "price": "₹ 410.00",
    "sizes": [
      4,
      20
    ],
    "unit": "L",
    "properties": [
      "Two-Pack High-Build Epoxy Intermediary build paint",
      "Increases dry film thickness to enhance protection",
      "Tough, highly dense barrier protects steel against moisture ingress",
      "Highly recommended for fertilizer, pulp, and steel plants"
    ],
    "popular": false,
    "image": "https://imgv2-1-f.scribdassets.com/img/document/709702223/original/5cfdb3741a/1?v=1"
  },
  {
    "id": 4035,
    "name": "Berger Epilux 610 Coating Grey Epoxy Primer - Industrial Grade",
    "slug": "berger-epilux-610-coating-grey-epoxy-primer-industrial-grade",
    "seoTitle": "Berger Epilux 610 Coating Grey Epoxy Primer - Industrial Grade",
    "seoDescription": "Buy Berger Epilux 610 Coating Grey Epoxy Primer (P43633) - Industrial Grade online at wholesale prices. Two-pack epoxy zinc phosphate anti-corrosive primer (5:1 with Catalyst P43C50) in 4L & 18L drums; Berger Thinner 844 compatible.",
    "seoKeywords": "Berger Epilux 610 Coating Grey Epoxy Primer, Epilux 610 Grey P43633, Protecton Epilux 610 Epoxy Primer, Berger Catalyst P43C50, two pack epoxy grey metal primer, industrial zinc phosphate epoxy primer",
    "description": "Berger Epilux 610 Coating Grey Epoxy Primer - Industrial Grade (Protecton P43633) is a two-pack polyamide-cured epoxy anti-corrosive metal primer pigmented with zinc phosphate (5:1 Base to Catalyst P43C50 ratio). Delivers rapid 1-hour touch-dry handling, chemical & solvent defense, and reliable inter-coat adhesion across structural steel, marine, and concrete substrates.",
    "brand": "Berger Paints",
    "topCategory": "Industrial",
    "subCategory": "Primers",
    "price": "₹ 1,150.00",
    "sizes": [
      4,
      18
    ],
    "sizePrices": {
      "4": 1150,
      "18": 4140
    },
    "unit": "L",
    "properties": [
      "Two-Pack Polyamide-Cured Zinc Phosphate Grey Epoxy Primer (P43633 + Catalyst P43C50)",
      "Fast Drying (1 Hr Touch Dry / 4-6 Hrs Handle Dry) with 5-6 Hr Pot Life @ 30°C",
      "High Spreading Capacity (12.0 - 17.6 sq.m/L @ 25-35 microns DFT; Volume Solids 42±2%)",
      "Resistant to Industrial Chemical Fumes, Salt Air & Solvents (4L & 18L Combo Packs)"
    ],
    "popular": true,
    "image": "/assets/aistudio/Berger_Epilux_610_Protective_Coating_Drum_7d1fa625.webp"
  },
  {
    "id": 4036,
    "name": "Protecton Epilux 610 HB Coating",
    "brand": "Berger Paints",
    "topCategory": "Industrial",
    "subCategory": "Epoxy Paint",
    "price": "₹ 420.00",
    "sizes": [
      4,
      20
    ],
    "unit": "L",
    "properties": [
      "Two-Pack Amine-Adduct High-Build Epoxy Topcoat",
      "Ultimate long-lasting resistance to chemical fumes and spillage",
      "Hard, smooth glass-like hygiene coating, easy to wash",
      "Perfect for pharmaceutical, chemical, and food processing plants"
    ],
    "popular": false,
    "image": "https://5.imimg.com/data5/SELLER/Default/2023/12/370360330/YI/PZ/NM/43416417/protectmastic-bpl-smoke-gray-250x250.jpg"
  },
  {
    "id": 4037,
    "name": "Berger Paints Red Oxide Zinc Chromate Metal Primer IS2074",
    "seoTitle": "Berger Paints Red Oxide Zinc Chromate Metal Primer IS2074",
    "brand": "Berger Paints",
    "topCategory": "Industrial",
    "subCategory": "Primers",
    "price": "₹ 2,834.00",
    "sizes": [
      20
    ],
    "sizePrices": {
      "20": 2834
    },
    "unit": "L",
    "properties": [
      "Red Oxide Zinc Chromate Anti-Corrosive Metal Primer conforming to IS 2074",
      "Dual active-passive rust protection for structural steel and iron surfaces",
      "Excellent adhesion, leveling, and barrier resistance in industrial environments",
      "Ideal foundation coat for synthetic enamels, alkyd, and industrial topcoats"
    ],
    "popular": false,
    "image": "/assets/aistudio/berger_protection_br_rozc_prim_2074_pq_zinc_chroma_1789721975_19d96e46.webp"
  },
  {
    "id": 4038,
    "name": "Berger Epilux 5 Coal Tar Epoxy Black",
    "slug": "berger-epilux-5-coal-tar-epoxy-black",
    "seoTitle": "Berger Epilux 5 Coal Tar Epoxy Black (20L Drum) | Protecton",
    "seoDescription": "Buy Berger Protecton Epilux 5 Coal Tar Epoxy Black (655800) 20L drum online at wholesale price. Heavy-duty 2K waterproof & chemical resistant steel coating.",
    "seoKeywords": "Berger Epilux 5 Coal Tar Epoxy Black, Epilux 5 Coal Tar Epoxy 20L, Berger 655800 655821 Catalyst, Protecton Epilux 5 Black, coal tar epoxy paint 20 litre drum, underground pipeline epoxy coating, marine hull black coal tar epoxy",
    "description": "Berger Epilux 5 Coal Tar Epoxy Black (Protecton Code 655800 + Catalyst 655821, 3:1 V/V) is a high-build two-pack polyamide-cured coal tar epoxy protective coating engineered for continuous water immersion, buried pipelines, sewage treatment tanks, marine hulls, piling, and heavy industrial structures. Supplied exclusively as a 20L industrial drum combo (15L Base + 5L Catalyst).",
    "brand": "Berger Paints",
    "topCategory": "Industrial",
    "subCategory": "Epoxy Paint",
    "price": "₹ 5,150.00",
    "sizes": [
      20
    ],
    "sizePrices": {
      "20": 5150
    },
    "unit": "L",
    "properties": [
      "Two-Pack High-Build Coal Tar Epoxy Black (3:1 V/V Base 655800 + Catalyst 655821)",
      "66±2% High Volume Solids with 100-125µm DFT per Coat (5.3-6.6 sq.m/L Coverage)",
      "Extreme Resistance to Continuous Water Immersion, Sewage, Brine & Soil Alkalis",
      "Supplied Only as 20L Industrial Drum Combo (15L Base + 5L Catalyst; Thinner 844)"
    ],
    "popular": true,
    "isAuthorised": true,
    "rating": 4.9,
    "reviews": 41,
    "image": "/assets/aistudio/Berger_Protecton_Epoxy_Paint_Drum_caad1fa1.webp"
  },
  {
    "id": 4039,
    "name": "Industrial 2K Bergerthane PU Enamel Paint",
    "slug": "industrial-2k-bergerthane-pu-enamel-paint",
    "seoTitle": "Industrial 2K Bergerthane PU Enamel Paint | 11L & 20L | Berger Protecton",
    "seoDescription": "Buy Industrial 2K Bergerthane PU Enamel Paint (Berger Protecton BTHANE PU) in 11L & 20L packs at wholesale prices. Two-pack 10:1 aliphatic acrylic polyurethane coating with UV & chemical resistance in standard & custom RAL shades.",
    "seoKeywords": "Industrial 2K Bergerthane PU Enamel Paint, Berger Protecton Bergethane PU, BTHANE PU Glossy Finish, 2K industrial polyurethane paint 11L 20L, RAL shade 2K PU enamel, Berger Thinner 825 PU coating",
    "description": "Industrial 2K Bergerthane PU Enamel Paint (Berger Protecton BTHANE PU) is a two-pack aliphatic isocyanate-cured acrylic polyurethane topcoat (10:1 Base to Catalyst M15C70 ratio). Formulated for non-yellowing UV gloss retention, abrasion defense, and chemical resistance across machinery, tanks, pipelines, and structural steel in standard & custom RAL shades.",
    "brand": "Berger Paints",
    "topCategory": "Industrial",
    "subCategory": "PU Paint",
    "price": "₹ 3,950.00",
    "sizes": [
      11,
      20
    ],
    "sizePrices": {
      "11": 3950,
      "20": 6950
    },
    "unit": "L",
    "properties": [
      "Two-Pack Aliphatic 2K Acrylic Polyurethane (10:1 Mixing Ratio with Catalyst M15C70)",
      "Non-Yellowing High-Gloss UV & Weather Resistance for Tanks, Pipelines & Machinery",
      "Available in 11L (10L Base + 1L Catalyst) & 20L Industrial Packs",
      "Available in 8 Standard Colors & Custom RAL Classic Shade Codes"
    ],
    "popular": true,
    "image": "/assets/aistudio/Berger_Protecton_Industrial_Paint_Pail_ee70a210.webp"
  },
  {
    "id": 4040,
    "name": "Protecton Epilux HBTL Coal Tar Epoxy",
    "brand": "Berger Paints",
    "topCategory": "Industrial",
    "subCategory": "Epoxy Paint",
    "price": "₹ 310.00",
    "sizes": [
      4,
      20
    ],
    "unit": "L",
    "properties": [
      "Two-Pack High Build Tar Liquid (HBTL) Epoxy",
      "Combines high solids with thick barrier protective properties",
      "Outstanding resistance to sea water, crude oil, and mild chemicals",
      "Widely specified for harbor jetties, sluice gates, and water treatment plants"
    ],
    "popular": false,
    "image": "https://cpimg.tistatic.com/10881538/b/4/Berger-Epilux-78-HBTL-Paint..jpg"
  },
  {
    "id": 4041,
    "name": "Protecton Epilux SLX Self Leveling Epoxy",
    "brand": "Berger Paints",
    "topCategory": "Industrial",
    "subCategory": "Epoxy Paint",
    "price": "₹ 450.00",
    "sizes": [
      15,
      30
    ],
    "unit": "kg",
    "properties": [
      "Three-Component Self-Leveling Seamless Epoxy Flooring",
      "Provides a super-flat, joint-free, high-gloss sanitary floor",
      "Outstanding impact, wear, and heavy-duty forklift wheel resistance",
      "Excellent resistance to chemicals, oils, detergents, and water"
    ],
    "popular": true,
    "image": "https://tiimg.tistatic.com/fp/1/009/515/epilux-78-hbtl-light-grey-white-442.jpg"
  },
  {
    "id": 4042,
    "name": "Protecton Lumeros Heat Resisting Aluminium Paint",
    "brand": "Berger Paints",
    "topCategory": "Industrial",
    "subCategory": "PU Paint",
    "price": "₹ 460.00",
    "sizes": [
      1,
      4,
      20
    ],
    "unit": "L",
    "properties": [
      "Single-Pack Lumeros Heat-Resisting Aluminum Paint",
      "Withstands temperatures up to 600°C without blistering",
      "Lustrous reflective silver finish helps reduce radiative heat loss",
      "Ideal for chimneys, boiler vents, exhausts, and steel furnace doors"
    ],
    "popular": false,
    "image": "https://www.rashmienterprisesbhilai.com/images/berger.jpg"
  },
  {
    "id": 4044,
    "name": "Berger Paints Industrial Bison Zinc Phosphate Grey Primer",
    "seoTitle": "Berger Paints Industrial Bison Zinc Phosphate Grey Primer",
    "brand": "Berger Paints",
    "topCategory": "Industrial",
    "subCategory": "Synthetic Enamels",
    "price": "₹ 160.00",
    "sizes": [
      1,
      4,
      20
    ],
    "unit": "L",
    "properties": [
      "Single-Pack High Corrosion Protective Grey Metal Primer",
      "Formulated with Zinc Phosphate pigments for active anti-rust protection",
      "Outstanding adhesion on steel sheets and structural trusses",
      "Ensures high build foundation and excellent topcoat adhesion"
    ],
    "popular": false,
    "image": "/assets/aistudio/5a50c524-2a35-4a96-8e39-799a97d1c66a_02114f07.webp"
  },
  {
    "id": 4045,
    "name": "Berger Industrial Zinc Yellow Primer",
    "seoTitle": "Berger Industrial Zinc Yellow Primer",
    "brand": "Berger Paints",
    "topCategory": "Industrial",
    "subCategory": "Synthetic Enamels",
    "price": "₹ 170.00",
    "sizes": [
      1,
      4,
      20
    ],
    "unit": "L",
    "properties": [
      "Single-Pack Passivating Yellow Zinc Chromate Primer",
      "Specially designed for non-ferrous metals like aluminum and galvanized iron",
      "Outstanding chemical rust-inhibitive passivation barrier",
      "Superb bonding properties for polyurethane and epoxy coatings"
    ],
    "popular": false,
    "image": "/assets/aistudio/Berger_Industrial_Zinc_Primer_Drum_2b7eeb0c.webp"
  },
  {
    "id": 4046,
    "name": "Luxol Anti Rust 1K QD Epoxy Primer Grey",
    "seoTitle": "Luxol Anti Rust 1K QD Epoxy Primer Grey by Berger Paints | Buy Online",
    "seoDescription": "Buy Berger Luxol Anti Rust 1K QD Epoxy Primer Grey online at wholesale prices. Quick-drying single-pack (1K) anti-corrosive epoxy metal primer for steel, wood & masonry. Touch dry in 20 mins; available in 1L (₹440), 4L (₹1,550) & 20L (₹6,900) packs.",
    "seoKeywords": "Luxol Anti Rust 1K QD Epoxy Primer Grey, Berger Luxol Quick Drying Epoxy Primer, 1K Epoxy Primer Grey, Berger anti rust metal primer, quick dry epoxy primer 1L 4L 20L",
    "description": "Lewis Berger Luxol Anti-Rust Quick Drying (1K QD) Epoxy Primer Grey is a ready-to-use single-pack anti-corrosive primer formulated with special epoxy resins for mild steel, metal structures, wood, and concrete. Delivers a matt grey barrier coat that surface-dries in ~20 minutes and permits same-day topcoating.",
    "brand": "Berger Paints",
    "topCategory": "Industrial",
    "subCategory": "Primers",
    "price": "₹ 440.00",
    "sizes": [
      1,
      4,
      20
    ],
    "sizePrices": {
      "1": 440,
      "4": 1550,
      "20": 6900
    },
    "unit": "L",
    "properties": [
      "Single-Pack (1K) Ready-to-Use Quick-Drying Anti-Rust Epoxy Primer (Grey)",
      "Surface Dry in ~20 Minutes — Allows Same-Day Recoating & Topcoating (6-8 hrs)",
      "Green Pro Certified Eco-Friendly Formula (Free from Lead, Mercury & Chromium)",
      "Matt Grey Finish (50 sq.ft/L for 2 coats at 80-100 microns DFT)"
    ],
    "popular": true,
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": 64,
    "image": "/assets/aistudio/Lewis_Berger_Luxol_Anti-Rust_Primer_187bd4e7.webp",
    "slug": "luxol-anti-rust-1k-qd-epoxy-primer-grey"
  },
  {
    "id": 4047,
    "name": "Berger Red Oxide Primer",
    "seoTitle": "Berger Red Oxide Primer (Solvent Thinnable) 1L & 4L | Buy Online",
    "seoDescription": "Buy Berger Red Oxide Primer (Solvent Thinnable) in 1L (₹210) & 4L (₹820) tins online at wholesale prices. Alkyd-based anti-corrosive metal primer for iron gates, grills & mild steel. Surface dry in 30 mins; coverage 100-120 sq.ft/L.",
    "seoKeywords": "Berger Red Oxide Primer, Berger Red Oxide Metal Primer, Solvent Thinnable Red Oxide Primer, Berger Red Oxide Primer 1L 4L price, anti rust metal primer, iron gate grill primer",
    "description": "Berger Red Oxide Primer (Solvent Thinnable) is a high-opacity, oil-modified alkyd anti-corrosive primer formulated for ferrous metal surfaces such as mild steel, iron gates, window grilles, and industrial structures. Heavy-metal-free formula forms a tough, rust-inhibitive foundation for Luxol and synthetic enamels.",
    "brand": "Berger Paints",
    "topCategory": "Home Paint",
    "subCategory": "Primers",
    "price": "₹ 210.00",
    "sizes": [
      1,
      4
    ],
    "sizePrices": {
      "1": 210,
      "4": 820
    },
    "unit": "L",
    "properties": [
      "Solvent-Thinnable Oil-Modified Alkyd Anti-Corrosive Red Oxide Primer",
      "Superior Rust Inhibition & High Opacity for Ferrous Metals & Mild Steel",
      "Fast Surface Dry (30-60 Mins) with 8-10 Hr Recoat Window; 100-120 sq.ft/L Coverage",
      "Heavy-Metal-Free (Lead, Mercury & Chromium Free) in 1L & 4L Tins"
    ],
    "popular": true,
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": 92,
    "image": "/assets/aistudio/Berger_Red_Oxide_Primer_Tin_2bba15c7.webp",
    "slug": "berger-red-oxide-primer"
  },
  {
    "id": 4048,
    "name": "Berger BP Zinc Yellow Primer",
    "seoTitle": "Berger BP Zinc Yellow Primer (Solvent Thinnable) 1L & 4L | Buy Online",
    "seoDescription": "Buy Berger BP Zinc Yellow Primer (Solvent Thinnable) in 1L (₹290) & 4L (₹1,120) tins online at wholesale prices. Micro-zinc alkyd anti-corrosive primer for mild steel, GI, aluminum & coastal environments. Green Pro Certified.",
    "seoKeywords": "Berger BP Zinc Yellow Primer, Berger Zinc Yellow Primer, Zinc Chromate Metal Primer 1L 4L, Berger Solvent Thinnable Zinc Yellow Primer, non ferrous metal primer, anti corrosive yellow primer",
    "description": "Berger BP Zinc Yellow Primer (Solvent Thinnable) is a heavy-duty single-pack oil-modified alkyd primer enriched with micro-zinc anti-corrosive pigments for mild steel, galvanized iron, aluminum, and coastal structures. Green Pro Certified for demanding saline and industrial environments.",
    "brand": "Berger Paints",
    "topCategory": "Industrial",
    "subCategory": "Primers",
    "price": "₹ 290.00",
    "sizes": [
      1,
      4
    ],
    "sizePrices": {
      "1": 290,
      "4": 1120
    },
    "unit": "L",
    "properties": [
      "Solvent-Thinnable Micro-Zinc Anti-Corrosive Metal Primer (Yellow Matt)",
      "Active Passivation for Mild Steel, Galvanized Iron, Aluminum & Non-Ferrous Metals",
      "Engineered for Coastal Saline Air & Industrial Exposure (105-130 sq.ft/L)",
      "Green Pro Certified Single-Pack Primer Available in 1L & 4L Tins"
    ],
    "popular": true,
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": 47,
    "image": "/assets/aistudio/Berger_BP_Zinc_Yellow_Primer_Tin_147c7eea.webp",
    "slug": "berger-bp-zinc-yellow-primer"
  },
  {
    "id": 4049,
    "name": "Berger Industrial Epilux 78 High Build Tank Liner",
    "seoTitle": "Berger Industrial Epilux 78 High Build Tank Liner (20L) | White & Grey",
    "seoDescription": "Buy Berger Industrial Epilux 78 High Build Tank Liner (HBTL) 20L Pack online at wholesale prices. CFTRI & USFDA 21 CFR 175.300 compliant 2-pack amine-adduct epoxy tank coating in White & Grey for potable water, chemical & hydrocarbon tanks.",
    "seoKeywords": "Berger Industrial Epilux 78 High Build Tank Liner, Berger Epilux 78 HBTL White Grey, Epilux 78 20L Tank Coating, food grade potable water epoxy tank paint, CFTRI USFDA epoxy tank liner, Berger Catalyst 955938 Thinner 844",
    "description": "Berger Industrial Epilux 78 High Build Tank Liner (Protecton Epilux 78 HBTL) is a two-pack amine-adduct cured epoxy tank lining system (4:1 Base to Catalyst 955938 ratio). Conforming to CFTRI & USFDA 21 CFR 175.300 food-grade standards, it protects steel and concrete potable water tanks, chemical storage, and fuel/ATF tanks in White and Grey 20L packs.",
    "brand": "Berger Paints",
    "topCategory": "Industrial",
    "subCategory": "Epoxy Paint",
    "price": "₹ 9,650.00",
    "sizes": [
      20
    ],
    "sizePrices": {
      "20": 9650
    },
    "unit": "L",
    "shades": [
      {
        "name": "White",
        "code": "955000",
        "hex": "#F8F9FA"
      },
      {
        "name": "Grey",
        "code": "GREY",
        "hex": "#8D9296"
      }
    ],
    "allowRalShades": false,
    "properties": [
      "Two-Pack Amine-Adduct Epoxy Tank Liner (4:1 Base + Catalyst 955938 = 20L Pack)",
      "Food-Grade Potable Water Certified (CFTRI Mysore & USFDA 21 CFR 175.300)",
      "High-Build 100-150 Microns DFT Per Coat for Chemical, Fuel & Water Immersion",
      "Available in Factory White (955000) & Industrial Grey in 20L Combo Drums"
    ],
    "popular": true,
    "isAuthorised": true,
    "rating": 4.9,
    "reviews": 38,
    "image": "/assets/aistudio/Berger_Protecton_Green_Paint_Drum_823bd727.webp",
    "slug": "berger-industrial-epilux-78-high-build-tank-liner"
  },
  {
    "id": 4050,
    "name": "Berger Industrial Ferrotol Heat Resistant Aluminium Paint (Upto 250°C)",
    "seoTitle": "Berger Industrial Ferrotol Heat Resistant Aluminium Paint (Upto 250°C) | 4L & 20L",
    "seoDescription": "Buy Berger Industrial Ferrotol HR Heat Resistant Aluminium Paint (up to 250°C) in 4L (₹1,620) & 20L (₹7,880) dual packs online at wholesale prices. Dual-pack oleoresinous leafing aluminium coating for boilers, stacks, chimneys, pipes & tanks.",
    "seoKeywords": "Berger Industrial Ferrotol Heat Resistant Aluminium Paint, Berger Ferrotol HR Aluminium 250C, heat resistant aluminium paint 250 degree, boiler chimney pipe heat paint, Berger Ferrotol Medium 541984 Al Paste 511985",
    "description": "Berger Industrial Ferrotol Heat Resistant Aluminium Paint (Upto 250°C) is a dual-pack Protecton heat-resisting industrial coating combining an oleoresinous medium (541984) with leafing aluminium paste (511985). Engineered for continuous dry heat up to 250°C on storage tanks, chimneys, boiler fronts, steam pipes, stacks, and ducting.",
    "brand": "Berger Paints",
    "topCategory": "Industrial",
    "subCategory": "Synthetic Enamels",
    "price": "₹ 1,620.00",
    "sizes": [
      4,
      20
    ],
    "sizePrices": {
      "4": 1620,
      "20": 7880
    },
    "unit": "L",
    "properties": [
      "Continuous Working Dry Heat Resistance Up to 250°C (Bright Metallic Leafing Finish)",
      "Dual-Pack System: Oleoresinous Medium (17.32L) + Leafing Al Paste (3.68 kg) for 20L Kit",
      "High Spreading Capacity: 19.0 - 25.3 sq.m/L (190-250 sq.ft/L) at 15-20 Microns DFT",
      "Ideal for Boilers, Chimneys, Stacks, Ducts & Hot Steel Pipes (4L & 20L Packs)"
    ],
    "popular": true,
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": 44,
    "image": "/assets/aistudio/Berger_Ferrotol_HR_Aluminium_Paint_Drum_b3ed3008.webp",
    "slug": "berger-industrial-ferrotol-heat-resistant-aluminium-paint-upto-250c"
  },
  {
    "id": 4051,
    "name": "Berger G.P Synthetic Enamel Paint - Industrial Grade",
    "seoTitle": "Berger G.P Synthetic Enamel Paint - Industrial Grade (20L) | RAL & Standard Shades",
    "seoDescription": "Buy Berger Butterfly G.P. Synthetic Enamel Paint - Industrial Grade in 20L drums (₹4,530) at wholesale prices. High-gloss alkyd enamel (80±5° gloss) for mild steel grilles, gates, machinery & interior wood in White, Black, Grey, Yellow, Red, Blue, Green & custom RAL shades.",
    "seoKeywords": "Berger G.P Synthetic Enamel Paint, Berger Butterfly GP Synthetic Enamel 20L, industrial synthetic enamel paint, bright grey synthetic enamel, Berger Thinner 800 enamel, RAL shade GP enamel 20L",
    "description": "Berger G.P Synthetic Enamel Paint - Industrial Grade (Berger Butterfly G.P. Synthetic Enamel) is a full-gloss solvent-borne alkyd enamel formulated for high hiding power, durable film build, and crisp gloss on mild steel grilles, shutters, gates, industrial furniture, and wooden trim in 20L drums across standard and custom RAL shades.",
    "brand": "Berger Paints",
    "topCategory": "Industrial",
    "subCategory": "Synthetic Enamels",
    "price": "₹ 4,530.00",
    "sizes": [
      20
    ],
    "sizePrices": {
      "20": 4530
    },
    "unit": "L",
    "properties": [
      "Full High-Gloss Alkyd Synthetic Enamel (80±5° Gloss @ 60° GH) in 20L Drums",
      "Economical Industrial-Grade Coverage: 70-90 sq.ft/L for 2 Coats Over Primer",
      "Surface Dry 2-3.5 Hrs / Overnight Recoat; 24 Hr Diluted Pot Life (Thinner 800)",
      "Available in 8 Standard Shades & Custom RAL Classic Shade Codes"
    ],
    "popular": true,
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": 53,
    "image": "/assets/aistudio/Berger_Butterfly_Burgundy_Paint_Can_0bd8ae57.webp",
    "slug": "berger-gp-synthetic-enamel-paint-industrial-grade"
  },
  {
    "id": 4052,
    "name": "Berger Torpedo Quick Drying Enamel Paint - Industrial Grade",
    "seoTitle": "Berger Torpedo Quick Drying Enamel Paint - Industrial Grade (20L) | RAL Shades",
    "seoDescription": "Buy Berger Torpedo Quick Drying (QD) Enamel Paint - Industrial Grade in 20L ColorBank drums (₹5,390) at wholesale prices. Rapid 30-min touch-dry & 60-min hard-dry alkyd enamel for machinery, fabrication & structural steel in standard & custom RAL shades.",
    "seoKeywords": "Berger Torpedo Quick Drying Enamel Paint, Berger Torpedo QD Enamel 20L, industrial QAD enamel paint, fast drying metal enamel 30 min dry, Berger Protecton Torpedo N Base V92I77, RAL shade QD enamel",
    "description": "Berger Torpedo Quick Drying Enamel Paint - Industrial Grade (Berger Protecton Torpedo QD Enamel) is a single-pack rapid-drying modified alkyd finish designed to slash shop-floor downtime. Touch-dry in ~30 minutes and hard-dry in ~1 hour, it protects machinery, OEM parts, fabrication steel, and timber in 20L drums across standard and RAL shades.",
    "brand": "Berger Paints",
    "topCategory": "Industrial",
    "subCategory": "Synthetic Enamels",
    "price": "₹ 5,390.00",
    "sizes": [
      20
    ],
    "sizePrices": {
      "20": 5390
    },
    "unit": "L",
    "properties": [
      "Ultra-Fast Quick Drying Industrial Enamel (~30 Min Touch Dry / 60 Min Hard Dry)",
      "High Volume Solids (~45-50%) with 12-14 sq.m/L Theoretical Coverage @ 25-35µm DFT",
      "High-Gloss Finish for OEM Machinery, Fabrication Yards & Structural Steel (20L Drum)",
      "Available in 8 Standard Shades & Custom RAL Classic Shade Codes"
    ],
    "popular": true,
    "isAuthorised": true,
    "rating": 4.9,
    "reviews": 46,
    "image": "/assets/aistudio/Berger_Protecton_Green_Paint_Drum__1__0566f887.webp",
    "slug": "berger-torpedo-quick-drying-enamel-paint-industrial-grade"
  },
  {
    "id": 4053,
    "name": "Berger Epoxy Thinner 844 - Industrial Grade",
    "seoTitle": "Berger Epoxy Thinner 844 - Industrial Grade (EP-4/5 | 20L)",
    "seoDescription": "Buy Berger Protecton Epoxy Thinner 844 (EP-4/5, Code 844 900) in 20L drums at wholesale prices. Specialized solvent for Epilux 4, Epilux 5, Epilux 610 & 78.",
    "seoKeywords": "Berger Epoxy Thinner 844, Berger Thinner 844 EP-4/5, Berger 844 900 Thinner 20L, Epilux Epoxy Thinner 844, Epilux 610 thinner, Epilux 78 thinner, industrial epoxy paint thinner",
    "description": "Berger Epoxy Thinner 844 - Industrial Grade (Berger Protecton Thinner 844 EP-4/5, Code 844 900) is an industrial-grade aromatic-aliphatic solvent blend engineered specifically to thin and adjust viscosity for Berger Epilux two-pack epoxy primers, high-build liners, and chemical-resistant enamels (Epilux 4, 5, 78, 155, 610) as well as clean spray lines and brushes.",
    "brand": "Berger Paints",
    "topCategory": "Industrial",
    "subCategory": "Thinners & Solvents",
    "price": "₹ 4,200.00",
    "sizes": [
      20
    ],
    "sizePrices": {
      "20": 4200
    },
    "unit": "L",
    "properties": [
      "Official Berger Protecton Epoxy Solvent (Thinner 844 EP-4/5 | Code 844 900)",
      "Specially Balanced Viscosity Reducer for Epilux 4, Epilux 5, Epilux 610 & Epilux 78",
      "Prevents Pinholes, Blush & Solvent Entrapment During Brush, Air or Airless Spray",
      "Clear Colorless Liquid (Specific Gravity 0.84–0.86, Flash Point >35°C) in 20L Drum"
    ],
    "popular": true,
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": 37,
    "image": "/assets/aistudio/Berger_Protecton_Industrial_Thinner_Drum_b565d737.webp",
    "slug": "berger-epoxy-thinner-844-industrial-grade"
  },
  {
    "id": 4054,
    "name": "Berger Acid Alkali & Heat Resistant Bituminous Black IS 158 Paint",
    "slug": "berger-acid-alkali-heat-resistant-bituminous-black-is158-paint",
    "seoTitle": "Berger Bituminous Black IS 158 Paint (20L) | Acid & Heat",
    "seoDescription": "Buy Berger Black Bituminous IS 158 Paint (Code 767991) 20L drum online at wholesale price. Lead-free acid, alkali & heat resisting coating for steel & boilers.",
    "seoKeywords": "Berger Acid Alkali and Heat Resistant Bituminous Black IS 158 Paint, Berger Black Bituminous IS 158, Berger 767991 Bituminous Paint 20L, IS 158 bituminous black paint, acid alkali heat resisting black paint, industrial black bitumen paint 20 litre drum, boiler funnel chimney black paint",
    "description": "Berger Acid Alkali & Heat Resistant Bituminous Black IS 158 Paint (Protecton Code 767991) is a single-pack, lead-free ready-mixed bituminous protective coating conforming to BIS IS 158. Engineered for funnels, boilers, cooling towers, industrial steel structures, and underground concrete exposed to dilute acids, alkalis, chemical fumes, moisture, and elevated heat up to 300°C. Supplied exclusively in 20L industrial drums.",
    "brand": "Berger Paints",
    "topCategory": "Industrial",
    "subCategory": "Industrial Paint and Coatings",
    "price": "₹ 5,100.00",
    "sizes": [
      20
    ],
    "sizePrices": {
      "20": 5100
    },
    "unit": "L",
    "properties": [
      "Conforms to BIS IS 158 (Lead-Free Acid, Alkali & Heat Resisting Bituminous Black)",
      "Resists Dilute Acids, Alkalis, Moisture, Chemical Fumes & Heat Up to 300°C",
      "Self-Priming Single-Pack Ready-Mixed Formula (8–14 sq.m/L @ ~30µm DFT; Hard Dry 6–8 Hrs)",
      "Supplied Only in Sealed 20L Industrial Drums (Berger Protecton Code 767991)"
    ],
    "popular": true,
    "isAuthorised": true,
    "rating": 4.9,
    "reviews": 32,
    "image": "/assets/aistudio/Berger_Black_Bituminous_Paint_Drum_4a05332e.webp"
  },
  {
    "id": 4055,
    "name": "Berger Lumeros Hot Oil Resistant Coating White",
    "slug": "berger-lumeros-hot-oil-resistant-coating-white",
    "seoTitle": "Berger Lumeros Hot Oil Resistant Coating White (HOR | 20L)",
    "seoDescription": "Buy Berger Protecton Lumeros HOR Coating White (R59000) 20L drum online at wholesale price. Single-pack hot oil resistant white paint for transformer tanks.",
    "seoKeywords": "Berger Lumeros Hot Oil Resistant Coating White, Berger Lumerous Hot Oil Resistant Coating White, Berger Lumeros HOR Coating White R59000, transformer internal white paint 20L, hot oil resistant transformer tank coating, IS 1180 IS 2026 transformer paint, Berger Protecton HOR coating",
    "description": "Berger Lumeros Hot Oil Resistant Coating White (Berger Protecton Lumeros HOR Coating - White, Code R59000) is a specialized single-pack industrial coating engineered for internal power & distribution transformer tanks, oil-filled switchgear, and gearboxes. Resists prolonged hot mineral oil immersion (90°C–120°C) without blistering, softening, or contaminating dielectric oil BDV, while delivering bright white internal inspection visibility in 20L drums.",
    "brand": "Berger Paints",
    "topCategory": "Industrial",
    "subCategory": "Industrial Paint and Coatings",
    "price": "₹ 7,980.00",
    "sizes": [
      20
    ],
    "sizePrices": {
      "20": 7980
    },
    "unit": "L",
    "properties": [
      "Official Berger Protecton Lumeros HOR Coating - White (Code R59000 | 20L Drum)",
      "Resists Continuous Hot Transformer Oil Immersion (90°C–120°C; IS 335 / IEC 60296)",
      "Dielectric-Safe Film: Zero Peeling, Softening or Oil BDV Contamination (IS 1180 / IS 2026)",
      "High-Luminosity White Finish Enhances Internal Tank Inspection (10–12 sq.m/L @ 25–30µm DFT)"
    ],
    "popular": true,
    "isAuthorised": true,
    "rating": 4.9,
    "reviews": 29,
    "image": "/assets/aistudio/Berger_Protecton_Green_Paint_Drum__2__9f8732f4.webp"
  },
  {
    "id": 4056,
    "name": "Berger Industrial Aluminium Paint IS 2339 Medium",
    "slug": "berger-industrial-aluminium-paint-is2339-medium",
    "seoTitle": "Berger Industrial Aluminium Paint IS 2339 Medium (20L Kit)",
    "seoDescription": "Buy Berger Industrial Aluminium Paint IS 2339 Medium (17.1L 661984 + 4.4Kg Paste 661985) 20L dual pack online. Reflective metallic coating up to 200°C heat.",
    "seoKeywords": "Berger Industrial Aluminium Paint IS 2339 Medium, Berger Aluminium IS 2339 Medium 661984, Berger 661985 Aluminium Paste, IS 2339 dual container aluminium paint 20L, industrial heat reflective silver aluminium paint, storage tank pipeline structural steel aluminium paint, Berger Protecton aluminium paint wholesale",
    "description": "Berger Industrial Aluminium Paint IS 2339 Medium is a genuine BIS IS 2339 dual-container industrial protective coating supplied as a 20L factory kit combining 17.1L oleoresinous medium (Code 661984) with 4.4 Kg leafing aluminium paste (Code 661985). Delivers a brilliant silvery metallic barrier with high solar reflectivity, weather/moisture shielding, and continuous heat resistance up to 200°C for storage tanks, pipelines, bridges, structural steel, and chimneys.",
    "brand": "Berger Paints",
    "topCategory": "Industrial",
    "subCategory": "Industrial Paint and Coatings",
    "price": "₹ 6,695.00",
    "sizes": [
      20
    ],
    "sizePrices": {
      "20": 6695
    },
    "unit": "L",
    "properties": [
      "Conforms to BIS IS 2339 Dual-Container Spec: 17.1L Medium (661984) + 4.4 Kg Al. Paste (661985)",
      "Bright Leafing Metallic Silver Finish with High Solar/Heat Reflectivity (Up to 200°C Continuous)",
      "Coverage 12–15 sq.m/L @ 12–15µm DFT | Surface Dry 4–6 Hrs, Hard Dry 24 Hrs | Thinner 800",
      "Ideal for Storage Tanks, Pipelines, Structural Steel, Bridges, Chimneys & Industrial Sheds"
    ],
    "popular": true,
    "isAuthorised": true,
    "rating": 4.9,
    "reviews": 36,
    "image": "/assets/aistudio/Berger_Green_Industrial_Paint_Drum_c47eabff.webp"
  },
  {
    "id": 4057,
    "name": "Berger Boiler Compound Heat Resistant Ferrotol No. 1 Paint",
    "slug": "berger-boiler-compound-heat-resistant-ferrotol-no-1-paint",
    "seoTitle": "Berger Ferrotol No. 1 Boiler Compound Paint (20L | 540°C)",
    "seoDescription": "Buy Berger Protecton Ferrotol - 1 Boiler Compound Paint (Code 052991) 20L drum online. Graphite-bituminous coating for boiler interiors up to 540°C wet heat.",
    "seoKeywords": "Berger Boiler Compound Heat Resistant Ferrotol No. 1 Paint, Berger Protecton Ferrotol - 1 052991, Ferrotol No 1 boiler interior paint 20L, heat resistant boiler drum tube coating 540C, graphite bituminous boiler compound paint, steam turbine economizer water wall coating, Berger Protecton industrial paint wholesale",
    "description": "Berger Boiler Compound Heat Resistant Ferrotol No. 1 Paint (Berger Protecton Ferrotol - 1, Code 052991) is a specialized single-pack Matt Black anti-corrosive graphite-in-bituminous protective compound engineered for 'hot-wet' steel interiors exposed to continuous hot water and steam up to 540°C. Bakes into an inert, impermeable barrier inside boiler drums, tubes, water walls, economizers, evaporators, steam accumulators, and turbine casings while simplifying future descaling.",
    "brand": "Berger Paints",
    "topCategory": "Industrial",
    "subCategory": "Industrial Paint and Coatings",
    "price": "₹ 5,590.00",
    "sizes": [
      20
    ],
    "sizePrices": {
      "20": 5590
    },
    "unit": "L",
    "properties": [
      "Official Berger Protecton Ferrotol - 1 (Code 052991 | 20L Drum | Matt Black Graphite-Bituminous)",
      "Resists Continuous Hot Water & Steam Wet Heat Up to 540°C Inside Boiler Drums, Tubes & Economizers",
      "Coverage ~12.9 sq.m/L @ 35µm DFT (78µm WFT) | Touch Dry 6–8 Hrs | Thin/Clean with Berger Thinner 800",
      "Thermal Bake-Cure (100°C Water Fill for 8 Hrs After 24 Hrs Air Dry) Simplifies Future Descaling"
    ],
    "popular": true,
    "isAuthorised": true,
    "rating": 4.9,
    "reviews": 31,
    "image": "/assets/aistudio/Berger_Ferrotol_Industrial_Paint_Drum_628fd187.webp"
  },
  {
    "id": 4058,
    "name": "Berger Epoxy Floor Paint - Pro Epishield Mark 100",
    "slug": "berger-epoxy-floor-paint-pro-epishield-mark-100",
    "seoTitle": "Berger Epoxy Floor Paint Pro Epishield Mark 100 - Buy Online",
    "seoDescription": "Protect concrete & plastered floors with Berger Pro Epishield Mark 100 Epoxy Floor Paint (6L). High-gloss 2K chemical & abrasion defense in White & Yellow.",
    "seoKeywords": "epoxy floor paint, Berger epoxy floor paint, Berger Pro Epishield Mark 100, Pro Epishield Mark100 Golden Yellow R6236, epoxy floor paint for concrete, epoxy floor paint for plastered surfaces, 2K epoxy floor marking paint 6L, industrial epoxy floor coating white yellow, Berger Protecton Catalyst R62CI2, epoxy floor paint price Coimbatore",
    "description": "Berger Epoxy Floor Paint - Pro Epishield Mark 100 (Berger Protection / Protecton Protective Coating Division) is a high-performance two-pack (2K) aliphatic amine-cured glossy epoxy floor coating and line marking paint engineered for concrete and plastered surfaces. Supplied as a complete 6L industrial kit (5L Net Base + 1L Catalyst R62CI2, 5:1 v/v mixing ratio) in Golden Yellow (R6236) and White for warehouses, factories, clean rooms, pharma plants, workshops, and automotive showrooms.",
    "brand": "Berger Paints",
    "topCategory": "Industrial",
    "subCategory": "Epoxy Paint",
    "price": "₹ 3,169.00",
    "sizes": [
      6
    ],
    "sizePrices": {
      "6": 3169
    },
    "unit": "L",
    "shades": [
      {
        "name": "Golden Yellow",
        "code": "R6236",
        "hex": "#E5A01D"
      },
      {
        "name": "White",
        "code": "WHITE",
        "hex": "#FFFFFF"
      }
    ],
    "allowRalShades": false,
    "properties": [
      "Two-Pack (2K) Aliphatic Amine-Cured Glossy Epoxy Floor Paint for Concrete & Plastered Surfaces",
      "Complete 6L Kit (5L Base + 1L Catalyst R62CI2) · Strictly 5:1 (v/v) Mixing Ratio",
      "High Volume Solids (54 ± 2%) · 50–55 µm DFT/Coat · Coverage 9.8–10.8 m²/L (105–116 sq.ft/L)",
      "Chemical & Abrasion Resistant High-Gloss Finish in Golden Yellow (R6236) & White"
    ],
    "popular": true,
    "isAuthorised": true,
    "rating": 4.9,
    "reviews": 28,
    "image": "/assets/aistudio/Berger_Pro_Epishield_Golden_Yellow_Drum_4b354320.webp"
  },
  {
    "id": 4059,
    "name": "Berger Guideline Road and Kerb Marking 164 Floor Paint (Water Based)",
    "slug": "berger-guideline-road-and-kerb-marking-164-floor-paint-water-based",
    "seoTitle": "Berger Guideline 164 Road & Kerb Marking Paint - Buy Online",
    "seoDescription": "Mark roads, kerbs, parking lots & concrete floors with Berger Guideline 164 Water-Based Marking Paint (20L). Fast-dry IS-164 acrylic, low VOC, White & Yellow.",
    "seoKeywords": "Berger Guideline 164, Berger Guideline RM 164, road marking paint, kerb marking paint, water based road marking paint, IS 164 road marking paint, concrete floor marking paint, parking lot marking paint 20L, white yellow kerb paint, Berger water based floor paint Coimbatore",
    "description": "Berger Guideline Road and Kerb Marking 164 Floor Paint (Water Based) — Guideline RM 164 Paint (Code P34/000) is a single-pack, air-drying, 100% acrylic water-based road, kerb, and floor marking paint conforming to IS-164 specifications. Engineered with low VOC (< 30 g/L), lead content below 90 ppm, rapid 20-minute surface dry, UV & weather resistance, and tough wear durability across concrete floors, asphalt/bitumen roads, highway kerbs, parking lots, crash barriers, road lines, and runways. Supplied in 20L factory-sealed buckets in White and Yellow.",
    "brand": "Berger Paints",
    "topCategory": "Industrial",
    "subCategory": "Industrial Paint and Coatings",
    "price": "₹ 3,361.00",
    "sizes": [
      20
    ],
    "sizePrices": {
      "20": 3361
    },
    "unit": "L",
    "shades": [
      {
        "name": "White",
        "code": "P34/000",
        "hex": "#FFFFFF"
      },
      {
        "name": "Yellow",
        "code": "YELLOW",
        "hex": "#F2B705"
      }
    ],
    "allowRalShades": false,
    "properties": [
      "Single-Pack Water-Based 100% Acrylic Road, Kerb & Floor Marking Paint (Guideline RM 164 · IS-164)",
      "Fast Drying (~20 Min Surface Dry / ~60 Min Hard Dry) · Low VOC (< 30 g/L) · Lead ≤ 90 ppm",
      "High Spreading Rate: 10–14 m²/L (108–150 sq.ft/L) @ 25–35 µm DFT · Smooth Matt Finish",
      "Ideal for Road Lines, Kerbs, Parking Lots, Runways, Crash Barriers & Concrete Floors (20L · White & Yellow)"
    ],
    "popular": true,
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": 22,
    "image": "/assets/aistudio/Berger_Guideline_Road_Marking_Paint_Bucket_f35b7aa2.webp"
  },
  {
    "id": 4060,
    "name": "Dampstop Duo Interior and Exterior Waterproof Primer",
    "seoTitle": "Dampstop Duo Interior and Exterior Waterproof Primer by Berger",
    "seoDescription": "Buy Berger Dampstop Duo Interior and Exterior Waterproof Primer online. Dual-action waterproofing primer for walls in Coimbatore.",
    "seoKeywords": "Dampstop Duo Interior and Exterior Waterproof Primer, Berger Dampstop Duo, waterproofing wall primer, interior and exterior primer, Berger waterproofing paint Coimbatore",
    "brand": "Berger Paints",
    "topCategory": "Home Paint",
    "subCategory": "Primers",
    "price": "₹ 360.00",
    "sizes": [1, 4, 10, 20],
    "unit": "L",
    "properties": [
      "Dual-Action Interior and Exterior Waterproof Primer",
      "Superior resistance against dampness and efflorescence",
      "Strong alkali barrier and masonry adhesion",
      "Provides reliable base coat for wall painting"
    ],
    "popular": true,
    "isAuthorised": true,
    "rating": 4.9,
    "reviews": 34,
    "image": "/assets/aistudio/Berger_Dampstop_Duo_Waterproofing_Primer_Bucket__1__b4621b38.webp"
  },
  {
    "id": 4061,
    "name": "Seal O Prime Interior and Exterior Waterproof Primer",
    "seoTitle": "Seal O Prime Interior and Exterior Waterproof Primer by Berger",
    "seoDescription": "Shop Berger Seal O Prime Interior and Exterior Waterproof Primer for ultimate alkali & damp protection on masonry walls.",
    "seoKeywords": "Seal O Prime Interior and Exterior Waterproof Primer, Berger Seal O Prime, waterproof primer, interior and exterior primer, wall sealer Coimbatore",
    "brand": "Berger Paints",
    "topCategory": "Home Paint",
    "subCategory": "Primers",
    "price": "₹ 340.00",
    "sizes": [1, 4, 10, 20],
    "unit": "L",
    "properties": [
      "Advanced Sealing and Waterproofing Primer",
      "Suitable for interior and exterior walls",
      "Locks moisture and prevents alkali attack",
      "Ensures smooth coverage and finish for topcoats"
    ],
    "popular": true,
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": 29,
    "image": "/assets/aistudio/Berger_Seal-O-Prime_White_Paint_Bucket_Mockup_10b3425f.webp"
  },
  {
    "id": 4062,
    "name": "Walmasta Primer - Interior and Exterior Primer",
    "seoTitle": "Walmasta Primer (Interior and Exterior Primer) by Berger - Buy Online",
    "seoDescription": "Buy Berger Walmasta Primer (Interior and Exterior Primer), a water-based primer delivering superior adhesion for interior paint and exterior paint.",
    "seoKeywords": "Walmasta Primer - Interior and Exterior Primer, Berger Walmasta Primer, interior and exterior wall primer, water based primer, Walmasta primer price Coimbatore",
    "brand": "Berger Paints",
    "topCategory": "Home Paint",
    "subCategory": "Primers",
    "price": "₹ 210.00",
    "sizes": [1, 4, 10, 20],
    "unit": "L",
    "properties": [
      "Versatile Interior and Exterior Primer",
      "Smooth application with water-based formula",
      "Improves topcoat coverage and bonding strength",
      "Economical and durable wall priming solution"
    ],
    "popular": true,
    "isAuthorised": true,
    "rating": 4.7,
    "reviews": 41,
    "image": "/assets/aistudio/WALMASTA_Primer_Paint_Pail__1__ba227d7d.webp"
  },
  {
    "id": 4063,
    "name": "Dampshield Exterior Primer",
    "seoTitle": "Dampshield Exterior Primer by Berger Paints - Buy Online",
    "seoDescription": "Protect masonry with Berger Dampshield Exterior Primer, a high-performance damp-resistant water-based exterior primer.",
    "seoKeywords": "Dampshield Exterior Primer, Berger Dampshield Primer, exterior primer, waterproof exterior wall primer, Berger exterior paint Coimbatore",
    "brand": "Berger Paints",
    "topCategory": "Home Paint",
    "subCategory": "Primers",
    "price": "₹ 310.00",
    "sizes": [1, 4, 10, 20],
    "unit": "L",
    "properties": [
      "High-Performance Damp-Resistant Exterior Primer",
      "Defends exterior masonry against heavy rainfall and moisture",
      "Prevents peeling, flaking, and alkali degradation",
      "Exceptional weather durability for exterior paint"
    ],
    "popular": true,
    "isAuthorised": true,
    "rating": 4.9,
    "reviews": 52,
    "image": "/assets/aistudio/Berger_Home_Shield_Damp_Shield_Bucket_6dcbcb7d.webp"
  },
  {
    "id": 4064,
    "name": "BP White Primer",
    "seoTitle": "BP White Primer (Water Based) by Berger Paints - Buy Online",
    "seoDescription": "Buy Berger BP White Primer, a fast-drying acrylic interior primer with high opacity & strong plaster grip for interior paint.",
    "seoKeywords": "BP White Primer, Berger BP White Primer, water based white primer, interior wall primer, Berger primer Coimbatore",
    "brand": "Berger Paints",
    "topCategory": "Home Paint",
    "subCategory": "Primers",
    "price": "₹ 130.00",
    "sizes": [1, 4, 10, 20],
    "unit": "L",
    "properties": [
      "Fast-Drying Acrylic Interior Primer",
      "High whiteness, opacity, and smooth coverage",
      "Strong adhesion on wall plaster substrates",
      "Prevents paint patchiness under interior paint"
    ],
    "popular": true,
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": 65,
    "image": "/assets/aistudio/Berger_Water-Thinable_Cement_Primer_Bucket_89b385b2.webp"
  },
  {
    "id": 5001,
    "name": "MRF MetalCoat Luxury 2K PU Paint - Metal and Wood Finish",
    "seoTitle": "MRF MetalCoat Luxury 2K PU Paint - Metal and Wood Finish",
    "seoDescription": "Buy MRF MetalCoat Luxury 2K PU Paint - Metal and Wood Finish online at wholesale prices. Two-component non-yellowing polyurethane coating for metal gates, grilles, wood doors & industrial structures in White, Black, Dark Grey, Smoke Grey, Golden Yellow, Signal Red, Blue, Green & custom RAL shades.",
    "seoKeywords": "MRF MetalCoat Luxury 2K PU Paint, Metal and Wood Finish, MRF MetalCoat PU Paint, 2K PU Paint for Metal and Wood, MRF Vapocure MetalCoat, RAL shade PU paint",
    "brand": "MRF Vapocure",
    "topCategory": "Home Paint",
    "subCategory": "Enamel Paint",
    "price": "₹ 1,150.00",
    "sizes": [
      1,
      4
    ],
    "unit": "L",
    "properties": [
      "Two-component luxury 2K polyurethane (PU) finish for metal and wood",
      "Outstanding non-yellowing high-gloss or matt finish",
      "Superior abrasion, scratch, and chemical splash resistance",
      "Perfect for metal gates, wooden doors, automotive touchups & industrial structures"
    ],
    "popular": true,
    "image": "https://www.mrfpaint.com/wp-content/uploads/2025/07/MetalCoat.webp"
  },
  {
    "id": 5002,
    "name": "MRF AquaFresh Interior Emulsion",
    "brand": "MRF Vapocure",
    "topCategory": "Home Paint",
    "subCategory": "Interior Paint",
    "price": "₹ 680.00",
    "sizes": [
      1,
      4,
      10,
      20
    ],
    "unit": "L",
    "properties": [
      "Premium polyurethane-fortified interior emulsion paint",
      "Exceptional washability and outstanding scrub resistance",
      "Superior wall stain guard with beautiful rich soft-sheen",
      "Advanced antimicrobial protection resisting mold and fungal growth"
    ],
    "popular": true,
    "image": "https://www.mrfpaint.com/wp-content/uploads/2024/11/aquafresh-int-copy.png"
  },
  {
    "id": 5003,
    "name": "MRF Zameen 2K PU Floor Paint - For Concrete and Paver Blocks Surfaces",
    "seoTitle": "MRF Zameen 2K PU Floor Paint - For Concrete and Paver Blocks Surfaces",
    "seoDescription": "Buy MRF Zameen 2K PU Floor Paint - For Concrete and Paver Blocks Surfaces online at wholesale prices. Heavy-duty two-pack 2K polyurethane floor coating for concrete driveways, interlocking paver blocks, garage floors & industrial bays in White, Black, Dark Grey, Smoke Grey, Golden Yellow, Signal Red, Blue, Green & custom RAL shades.",
    "seoKeywords": "MRF Zameen 2K PU Floor Paint, For Concrete and Paver Blocks Surfaces, MRF Zameen Floor Coat, 2K PU Floor Paint, concrete driveway paint, paver block floor coating, MRF Vapocure Zameen",
    "brand": "MRF Vapocure",
    "topCategory": "Industrial",
    "subCategory": "PU Paint",
    "price": "₹ 1,350.00",
    "sizes": [
      1,
      4,
      20
    ],
    "unit": "L",
    "properties": [
      "Heavy-duty 2K polyurethane floor paint for concrete and paver blocks surfaces",
      "Extreme abrasion resistance against forklift, car tire, and heavy foot traffic",
      "Superior resistance to oil, grease, detergents, water, and chemical spills",
      "Ideal for concrete driveways, paver blocks, garage floors, showrooms & walkways"
    ],
    "popular": true,
    "image": "https://www.mrfpaint.com/wp-content/uploads/2024/11/zameen-copy.png"
  },
  {
    "id": 5004,
    "name": "MRF GlassCoat specialty PU Finish",
    "brand": "MRF Vapocure",
    "topCategory": "Industrial",
    "subCategory": "PU Paint",
    "price": "₹ 1,650.00",
    "sizes": [
      1,
      4
    ],
    "unit": "L",
    "properties": [
      "High-adhesion specialty polyurethane coating for glass",
      "Superb resistance to scratch, hot water, and UV discoloration",
      "Highly customizable effects including frost, translucent, and metallic",
      "Perfect for architectural glass panels, partition panels, and designer mirrors"
    ],
    "popular": false,
    "image": "https://www.mrfpaint.com/wp-content/uploads/2024/10/Glasscoat.webp"
  },
  {
    "id": 5005,
    "name": "MRF Campus Shine Exterior Emulsion",
    "brand": "MRF Vapocure",
    "topCategory": "Home Paint",
    "subCategory": "Exterior Paint",
    "price": "₹ 1,280.00",
    "sizes": [
      1,
      4,
      10,
      20
    ],
    "unit": "L",
    "properties": [
      "Premium exterior acrylic emulsion with superior gloss retention",
      "Highly elastomeric properties with outstanding hairline crack bridging",
      "Superior dirt pick-up resistance and dust repellent technology",
      "Provides 7+ years of comprehensive anti-algal & waterproofing shield"
    ],
    "popular": true,
    "image": "https://www.mrfpaint.com/wp-content/uploads/2024/11/campus-shine.png"
  },
  {
    "id": 5006,
    "name": "MRF AquaCoat 1K PU Wood Finish",
    "brand": "MRF Vapocure",
    "topCategory": "Home Paint",
    "subCategory": "Wood Finishes",
    "price": "₹ 980.00",
    "sizes": [
      1,
      4
    ],
    "unit": "L",
    "properties": [
      "Water-based high-performance interior 1K PU wood finish",
      "Eco-friendly, extremely low VOC and virtually odorless formulation",
      "Excellent scratch, hot water, and household chemical resistance",
      "Enhances natural wood grain with exceptional depth and clarity"
    ],
    "popular": true,
    "image": "https://www.mrfpaint.com/wp-content/uploads/2024/11/aquacoat-1k-pu.png"
  },
  {
    "id": 5035,
    "name": "Silk Glamor Matt",
    "brand": "Berger Paints",
    "topCategory": "Home Paint",
    "subCategory": "Interior Paint",
    "price": "₹ 488.00",
    "sizes": [
      1,
      4,
      10,
      20
    ],
    "unit": "L",
    "properties": [
      "Luxurious matt emulsion paint for interior walls",
      "Matt",
      "120-130 sq.ft/litre"
    ],
    "popular": true,
    "image": "https://images.bergerpaints.com/s3fs-public/2025-07/Silk_Glamor_Matt_17-1x.png?format=webp&width=1200&quality=95"
  },
  {
    "id": 5036,
    "name": "Silk Glamor High Sheen",
    "brand": "Berger Paints",
    "topCategory": "Home Paint",
    "subCategory": "Interior Paint",
    "price": "₹ 472.00",
    "sizes": [
      1,
      4,
      10,
      20
    ],
    "unit": "L",
    "properties": [
      "An interior emulsion for glamourous, long-lasting look",
      "High Sheen",
      "120-130 sq.ft/litre"
    ],
    "popular": true,
    "image": "https://images.bergerpaints.com/s3fs-public/2025-07/Silk_Glamor_Hi_Sheen_0.png?format=webp&width=1200&quality=95"
  },
  {
    "id": 5037,
    "name": "Silk Glamor Soft Sheen",
    "brand": "Berger Paints",
    "topCategory": "Home Paint",
    "subCategory": "Interior Paint",
    "price": "₹ 405.00",
    "sizes": [
      1,
      4,
      10,
      20
    ],
    "unit": "L",
    "properties": [
      "A premium-quality interior emulsion for rich look",
      "High Sheen",
      "120-130 sq.ft/litre"
    ],
    "popular": true,
    "image": "https://images.bergerpaints.com/s3fs-public/2025-07/Big-Silk_Glamor_Soft_Sheen_0.png?format=webp&width=1200&quality=95"
  },
  {
    "id": 5038,
    "name": "Silk Glamor Dazzle",
    "brand": "Berger Paints",
    "topCategory": "Home Paint",
    "subCategory": "Interior Paint",
    "price": "₹ 527.00",
    "sizes": [
      1,
      4,
      10,
      20
    ],
    "unit": "L",
    "properties": [
      "A super luxury interior wall paint that delivers a fresh, rich, and long-lasting glossy finish.",
      "Smooth",
      "120-130 sq.ft/litre"
    ],
    "popular": true,
    "image": "https://images.bergerpaints.com/s3fs-public/2025-07/Silk_Dazzle_Ultra_Hi..._.png?format=webp&width=1200&quality=95"
  },
  {
    "id": 5039,
    "name": "Easy Clean",
    "brand": "Berger Paints",
    "topCategory": "Home Paint",
    "subCategory": "Interior Paint",
    "price": "₹ 532.00",
    "sizes": [
      1,
      4,
      10,
      20
    ],
    "unit": "L",
    "properties": [
      "A solution with great appearance and washability",
      "Smooth",
      "120-130 sq.ft/litre"
    ],
    "popular": false,
    "image": "https://images.bergerpaints.com/s3fs-public/2023-08/Easy%20Clean%20can_0.png?format=webp&width=1200&quality=95"
  },
  {
    "id": 5040,
    "name": "Easy Clean Silky Touch",
    "brand": "Berger Paints",
    "topCategory": "Home Paint",
    "subCategory": "Interior Paint",
    "price": "₹ 592.00",
    "sizes": [
      1,
      4,
      10,
      20
    ],
    "sizePrices": {
      "1": 592,
      "4": 2352,
      "10": 5706,
      "20": 11120
    },
    "unit": "L",
    "properties": [
      "Stain-resistant, smooth, washable paint with crack prevention.",
      "Smooth",
      "120-130 sq.ft/litre"
    ],
    "popular": false,
    "image": "https://images.bergerpaints.com/s3fs-public/2024-12/Easy%20Clean%20Silky%20Touch%20%282%29%20%281%29.png?format=webp&width=1200&quality=95"
  },
  {
    "id": 5041,
    "name": "Easy Clean Fresh",
    "brand": "Berger Paints",
    "topCategory": "Home Paint",
    "subCategory": "Interior Paint",
    "price": "₹ 385.00",
    "sizes": [
      1,
      4,
      10,
      20
    ],
    "unit": "L",
    "properties": [
      "A sophisticated interior finish prevents stubborn stains",
      "Smooth",
      "120-130 sq.ft/litre"
    ],
    "popular": false,
    "image": "https://images.bergerpaints.com/s3fs-public/2023-08/Easy%20Clean%20Fresh%20can.png?format=webp&width=1200&quality=95"
  },
  {
    "id": 5042,
    "name": "Rangoli Rich Matt",
    "brand": "Berger Paints",
    "topCategory": "Home Paint",
    "subCategory": "Interior Paint",
    "price": "₹ 456.00",
    "sizes": [
      1,
      4,
      10,
      20
    ],
    "unit": "L",
    "properties": [
      "100% Acrylic Emulsion with Rich Matt Finish along with superior hiding & coverage",
      "Matt",
      "120-130 sq.ft/litre"
    ],
    "popular": false,
    "image": "https://images.bergerpaints.com/s3fs-public/2025-09/Rangoli_Matt_Rich_1L-removebg-preview.png?format=webp&width=1200&quality=95"
  },
  {
    "id": 5043,
    "name": "Rangoli Total Care",
    "brand": "Berger Paints",
    "topCategory": "Home Paint",
    "subCategory": "Interior Paint",
    "price": "₹ 371.00",
    "sizes": [
      1,
      4,
      10,
      20
    ],
    "unit": "L",
    "properties": [
      "For a smooth finish with bio-resistant formula",
      "Smooth",
      "120-130 sq.ft/litre"
    ],
    "popular": false,
    "image": "https://images.bergerpaints.com/s3fs-public/2025-09/Rangoli_Total_Care-removebg-preview_0.png?format=webp&width=1200&quality=95"
  },
  {
    "id": 5044,
    "name": "Bison Glow",
    "brand": "Berger Paints",
    "topCategory": "Home Paint",
    "subCategory": "Interior Paint",
    "price": "₹ 476.00",
    "sizes": [
      1,
      4,
      10,
      20
    ],
    "unit": "L",
    "properties": [
      "An acrylic water-based emulsion for interior walls",
      "Smooth",
      "120-130 sq.ft/litre"
    ],
    "popular": false,
    "image": "https://images.bergerpaints.com/s3fs-public/2023-08/Bison%20Glow%20can.png?format=webp&width=1200&quality=95"
  },
  {
    "id": 5045,
    "name": "Bison Emulsion",
    "brand": "Berger Paints",
    "topCategory": "Home Paint",
    "subCategory": "Interior Paint",
    "price": "₹ 453.00",
    "sizes": [
      1,
      4,
      10,
      20
    ],
    "unit": "L",
    "properties": [
      "An interior emulsion paint for sheen finish",
      "Smooth",
      "140-150 sq.ft/litre"
    ],
    "popular": false,
    "image": "https://images.bergerpaints.com/s3fs-public/2023-09/Bison%20Can%20Shot.png?format=webp&width=1200&quality=95"
  },
  {
    "id": 5046,
    "name": "Bison Lite",
    "brand": "Berger Paints",
    "topCategory": "Home Paint",
    "subCategory": "Interior Paint",
    "price": "₹ 489.00",
    "sizes": [
      1,
      4,
      10,
      20
    ],
    "unit": "L",
    "properties": [
      "Achieve a premium finish and enhanced durability with Bison Lite.",
      "Smooth",
      "120-130 sq.ft/litre"
    ],
    "popular": false,
    "image": "https://images.bergerpaints.com/s3fs-public/2023-11/tmp_9c85c9db-7e50-4c13-89ef-0ef211458fe2-fotor-bg-remover-20231108153920.png?format=webp&width=1200&quality=95"
  },
  {
    "id": 5047,
    "name": "GlamArt Italian Collection Diamond",
    "brand": "Berger Paints",
    "topCategory": "Home Paint",
    "subCategory": "Interior Texture",
    "price": "₹ 538.00",
    "sizes": [
      1,
      4,
      10,
      20
    ],
    "unit": "L",
    "properties": [
      "Dazzling glitter texture creating starry, luxurious wall effects",
      "Smooth",
      "120-130 sq.ft/litre"
    ],
    "popular": false,
    "image": "https://images.bergerpaints.com/s3fs-public/2026-01/Product%20Page_0.png?format=webp&width=1200&quality=95"
  },
  {
    "id": 5048,
    "name": "GlamArt Italian Collection Velluto",
    "brand": "Berger Paints",
    "topCategory": "Home Paint",
    "subCategory": "Interior Texture",
    "price": "₹ 365.00",
    "sizes": [
      1,
      4,
      10,
      20
    ],
    "unit": "L",
    "properties": [
      "Velvet-inspired pearlescent texture with subtle metallic richness appeal",
      "Smooth",
      "120-130 sq.ft/litre"
    ],
    "popular": false,
    "image": "https://images.bergerpaints.com/s3fs-public/2026-01/Product%20Page_1.png?format=webp&width=1200&quality=95"
  },
  {
    "id": 5049,
    "name": "GlamArt Italian Collection Panama",
    "brand": "Berger Paints",
    "topCategory": "Home Paint",
    "subCategory": "Interior Texture",
    "price": "₹ 383.00",
    "sizes": [
      1,
      4,
      10,
      20
    ],
    "unit": "L",
    "properties": [
      "Pearlescent sandblast texture inspired by rich cultural elegance.",
      "Smooth",
      "120-130 sq.ft/litre"
    ],
    "popular": false,
    "image": "https://images.bergerpaints.com/s3fs-public/2025-12/Product%20Page.png?format=webp&width=1200&quality=95"
  },
  {
    "id": 5050,
    "name": "GlamArt Italian Collection Decorative Primer",
    "brand": "Berger Paints",
    "topCategory": "Home Paint",
    "subCategory": "Interior Texture",
    "price": "₹ 516.00",
    "sizes": [
      1,
      4,
      10,
      20
    ],
    "unit": "L",
    "properties": [
      "High-adhesion pigmented acrylic primer for decorative finishes application.",
      "Smooth",
      "120-130 sq.ft/litre"
    ],
    "popular": false,
    "image": "https://images.bergerpaints.com/s3fs-public/2026-01/11%20%281%29.png?format=webp&width=1200&quality=95"
  },
  {
    "id": 5051,
    "name": "GlamArt Italian Collection Soffio",
    "brand": "Berger Paints",
    "topCategory": "Home Paint",
    "subCategory": "Interior Texture",
    "price": "₹ 490.00",
    "sizes": [
      1,
      4,
      10,
      20
    ],
    "unit": "L",
    "properties": [
      "Marble flaky texture with iridescent sheen for luxury.",
      "Smooth",
      "120-130 sq.ft/litre"
    ],
    "popular": false,
    "image": "https://images.bergerpaints.com/s3fs-public/2026-01/Product%20Page.png?format=webp&width=1200&quality=95"
  },
  {
    "id": 5052,
    "name": "GlamArt Italian Collection Damasco",
    "brand": "Berger Paints",
    "topCategory": "Home Paint",
    "subCategory": "Interior Texture",
    "price": "₹ 436.00",
    "sizes": [
      1,
      4,
      10,
      20
    ],
    "unit": "L",
    "properties": [
      "Pearlescent damask texture delivering elegant, opulent wall aesthetics.",
      "Smooth",
      "120-130 sq.ft/litre"
    ],
    "popular": false,
    "image": "https://images.bergerpaints.com/s3fs-public/2026-01/Product%20Page_2.png?format=webp&width=1200&quality=95"
  },
  {
    "id": 5053,
    "name": "Silk Glamart Metallica",
    "brand": "Berger Paints",
    "topCategory": "Home Paint",
    "subCategory": "Interior Texture",
    "price": "₹ 450.00",
    "sizes": [
      1,
      4,
      10,
      20
    ],
    "unit": "L",
    "properties": [
      "A luxurious metallic finish for multiple surfaces",
      "Smooth",
      "120-130 sq.ft/litre"
    ],
    "popular": false,
    "image": "https://images.bergerpaints.com/s3fs-public/2023-07/silk-glamart-metallica-can.png?format=webp&width=1200&quality=95"
  },
  {
    "id": 5054,
    "name": "Silk GlamArt Non Metallic",
    "brand": "Berger Paints",
    "topCategory": "Home Paint",
    "subCategory": "Interior Texture",
    "price": "₹ 542.00",
    "sizes": [
      1,
      4,
      10,
      20
    ],
    "unit": "L",
    "properties": [
      "100% acrylic emulsion solution for texture application",
      "Smooth",
      "120-130 sq.ft/litre"
    ],
    "popular": false,
    "image": "https://images.bergerpaints.com/s3fs-public/2023-08/Silk%20GlamArt%20Non%20Metallic%20can_0.png?format=webp&width=1200&quality=95"
  },
  {
    "id": 5055,
    "name": "Silk GlamArt Metallica for Designs",
    "brand": "Berger Paints",
    "topCategory": "Home Paint",
    "subCategory": "Interior Texture",
    "price": "₹ 544.00",
    "sizes": [
      1,
      4,
      10,
      20
    ],
    "unit": "L",
    "properties": [
      "A slow-drying, glossy metallic special effect paint for stunning designer finishes",
      "Smooth",
      "120-130 sq.ft/litre"
    ],
    "popular": false,
    "image": "https://images.bergerpaints.com/s3fs-public/2023-04/silk-glamart-metallica-for-designs-can_2.png?format=webp&width=1200&quality=95"
  },
  {
    "id": 5056,
    "name": "Silk GlamArt Stucco",
    "brand": "Berger Paints",
    "topCategory": "Home Paint",
    "subCategory": "Interior Texture",
    "price": "₹ 450.00",
    "sizes": [
      1,
      4,
      10,
      20
    ],
    "unit": "L",
    "properties": [
      "An interior emulsion for marble textured finish",
      "Smooth",
      "120-130 sq.ft/litre"
    ],
    "popular": false,
    "image": "https://images.bergerpaints.com/s3fs-public/2023-08/Silk%20GlamArt%20Stucco%20can.png?format=webp&width=1200&quality=95"
  },
  {
    "id": 5057,
    "name": "Silk GlamArt Vintage",
    "brand": "Berger Paints",
    "topCategory": "Home Paint",
    "subCategory": "Interior Texture",
    "price": "₹ 383.00",
    "sizes": [
      1,
      4,
      10,
      20
    ],
    "unit": "L",
    "properties": [
      "A ready-to-use finish for special effects",
      "Smooth",
      "120-130 sq.ft/litre"
    ],
    "popular": false,
    "image": "https://images.bergerpaints.com/s3fs-public/2023-08/Silk%20GlamArt%20Vintage%20can.png?format=webp&width=1200&quality=95"
  },
  {
    "id": 5058,
    "name": "Silk Glamart Stones & Tones",
    "brand": "Berger Paints",
    "topCategory": "Home Paint",
    "subCategory": "Interior Texture",
    "price": "₹ 418.00",
    "sizes": [
      1,
      4,
      10,
      20
    ],
    "unit": "L",
    "properties": [
      "Emulsion coating with quartz and marble powder",
      "Smooth",
      "120-130 sq.ft/litre"
    ],
    "popular": false,
    "image": "https://images.bergerpaints.com/s3fs-public/2023-08/Silk%20GlamArt%20Stones%20_%20Tones%20can.png?format=webp&width=1200&quality=95"
  },
  {
    "id": 5059,
    "name": "Ceiling White",
    "brand": "Berger Paints",
    "topCategory": "Home Paint",
    "subCategory": "Interior Paint",
    "price": "₹ 534.00",
    "sizes": [
      1,
      4,
      10,
      20
    ],
    "unit": "L",
    "properties": [
      "Berger Ceiling White takes the guesswork out of painting",
      "Smooth",
      "120-130 sq.ft/litre"
    ],
    "popular": false,
    "image": "https://images.bergerpaints.com/s3fs-public/2024-04/ceiling-white-can.png?format=webp&width=1200&quality=95"
  },
  {
    "id": 5060,
    "name": "Silk Metallics",
    "brand": "Berger Paints",
    "topCategory": "Home Paint",
    "subCategory": "Interior Texture",
    "price": "₹ 440.00",
    "sizes": [
      1,
      4,
      10,
      20
    ],
    "unit": "L",
    "properties": [
      "An acrylic water-based emulsion Metallic finish",
      "Smooth",
      "120-130 sq.ft/litre"
    ],
    "popular": false,
    "image": "https://images.bergerpaints.com/s3fs-public/2025-12/silk%20metallics%20can%20600%20600.png?format=webp&width=1200&quality=95"
  },
  {
    "id": 5061,
    "name": "Kolor Plus",
    "brand": "Berger Paints",
    "topCategory": "Home Paint",
    "subCategory": "Interior Paint",
    "price": "₹ 445.00",
    "sizes": [
      1,
      4,
      10,
      20
    ],
    "unit": "L",
    "properties": [
      "Superior color retention and a beautiful smooth finish for your walls.",
      "Smooth",
      "120-130 sq.ft/litre"
    ],
    "popular": false,
    "image": "https://images.bergerpaints.com/s3fs-public/2025-06/Kolor%20Plus%20600-600.png?format=webp&width=1200&quality=95"
  },
  {
    "id": 5062,
    "name": "Kolor Plus Glow",
    "brand": "Berger Paints",
    "topCategory": "Home Paint",
    "subCategory": "Interior Paint",
    "price": "₹ 451.00",
    "sizes": [
      1,
      4,
      10,
      20
    ],
    "unit": "L",
    "properties": [
      "Superior colour retention for your walls and gives them a beautiful, smooth & glowing finish.",
      "Smooth",
      "120-130 sq.ft/litre"
    ],
    "popular": false,
    "image": "https://images.bergerpaints.com/s3fs-public/2026-04/3D%20Kolor%20Plus%20Glow%202_1-4Lt%20copy.png?format=webp&width=1200&quality=95"
  },
  {
    "id": 5063,
    "name": "Weathercoat Long Life 15",
    "brand": "Berger Paints",
    "topCategory": "Home Paint",
    "subCategory": "Exterior Paint",
    "price": "₹ 630.00",
    "sizes": [
      1,
      4,
      10,
      20
    ],
    "unit": "L",
    "properties": [
      "Engineered with amalgamation of nano technology and PU chemistry, WeatherCoat Long Life 15 is an ultra-high performance exterior paint with special gr...",
      "Weather protection",
      "High durability"
    ],
    "popular": true,
    "image": "https://images.bergerpaints.com/s3fs-public/2024-10/longlife%2015%20can_enhanced.png?format=webp&width=1200&quality=95"
  },
  {
    "id": 5064,
    "name": "Weathercoat Long Life 10",
    "brand": "Berger Paints",
    "topCategory": "Home Paint",
    "subCategory": "Exterior Paint",
    "price": "₹ 556.00",
    "sizes": [
      1,
      4,
      10,
      20
    ],
    "unit": "L",
    "properties": [
      "It is a luxury category high-performance exterior emulsion. The first paint to use PU & Silicon Technology it is designed for heavy rainfall areas...",
      "Weather protection",
      "High durability"
    ],
    "popular": true,
    "image": "https://images.bergerpaints.com/s3fs-public/2025-02/Longlife%2010%20-%20paint%20can-02%20%281%29.png?format=webp&width=1200&quality=95"
  },
  {
    "id": 5065,
    "name": "Weathercoat Long Life Flexo",
    "brand": "Berger Paints",
    "topCategory": "Home Paint",
    "subCategory": "Exterior Paint",
    "price": "₹ 480.00",
    "sizes": [
      1,
      4,
      10,
      20
    ],
    "unit": "L",
    "properties": [
      "Weathercoat Long Life Flexo high-performance exterior paint comes with Elastomeric property that help cover hairline cracks. It's Silicon additives he...",
      "Weather protection",
      "High durability"
    ],
    "popular": true,
    "image": "https://images.bergerpaints.com/s3fs-public/2024-10/Weathercoat%20Long%20Life%20Flexo.png?format=webp&width=1200&quality=95"
  },
  {
    "id": 5066,
    "name": "Weathercoat Anti Dustt Kool",
    "brand": "Berger Paints",
    "topCategory": "Home Paint",
    "subCategory": "Exterior Paint",
    "price": "₹ 371.00",
    "sizes": [
      1,
      4,
      10,
      20
    ],
    "unit": "L",
    "properties": [
      "India's most popular dust repellent paint now comes with heat reflective nano-tech. Weathercoat Anti Dustt Kool's unique formulation provides excellen...",
      "Weather protection",
      "High durability"
    ],
    "popular": true,
    "image": "https://images.bergerpaints.com/s3fs-public/2024-10/anti-dustt-kool-can_enhanced-removebg.png?format=webp&width=1200&quality=95"
  },
  {
    "id": 5067,
    "name": "Weathercoat Anti Dustt",
    "brand": "Berger Paints",
    "topCategory": "Home Paint",
    "subCategory": "Exterior Paint",
    "price": "₹ 371.00",
    "sizes": [
      1,
      4,
      10,
      20
    ],
    "unit": "L",
    "properties": [
      "Weathercoat Anti Dustt, 100% acrylic emulsion exterior wall paint with its unique Dust Guard technology. It doesn’t allow dust to settle on exterior w...",
      "Weather protection",
      "High durability"
    ],
    "popular": false,
    "image": "https://images.bergerpaints.com/s3fs-public/2024-10/weathercoat-anti-dustt-can__1_-removebg-preview.png?format=webp&width=1200&quality=95"
  },
  {
    "id": 5068,
    "name": "Weathercoat Glow",
    "brand": "Berger Paints",
    "topCategory": "Home Paint",
    "subCategory": "Exterior Paint",
    "price": "₹ 329.00",
    "sizes": [
      1,
      4,
      10,
      20
    ],
    "unit": "L",
    "properties": [
      "Weathercoat Glow is 100% acrylic outdoor wall paint that can withstand diverse weather conditions. Its stay-clean technology helps wash off dust with ...",
      "Weather protection",
      "High durability"
    ],
    "popular": false,
    "image": "https://images.bergerpaints.com/s3fs-public/2023-11/Long%20Life%2015-2.png?format=webp&width=1200&quality=95"
  },
  {
    "id": 5069,
    "name": "Weathercoat Champ",
    "brand": "Berger Paints",
    "topCategory": "Home Paint",
    "subCategory": "Exterior Paint",
    "price": "₹ 317.00",
    "sizes": [
      1,
      4,
      10,
      20
    ],
    "unit": "L",
    "properties": [
      "Weathercoat Champ weatherproof emulsion is an acrylic paint that gives your house all round protection from Weather extremeties. Its soft sheen finish...",
      "Weather protection",
      "High durability"
    ],
    "popular": false,
    "image": "https://images.bergerpaints.com/s3fs-public/2024-05/WC%20Champ%20600x600.png?format=webp&width=1200&quality=95"
  },
  {
    "id": 5070,
    "name": "Walmasta Glow",
    "brand": "Berger Paints",
    "topCategory": "Home Paint",
    "subCategory": "Exterior Paint",
    "price": "₹ 202.10",
    "sizes": [
      1,
      4,
      10,
      20
    ],
    "unit": "L",
    "properties": [
      "It is a water based acrylic emulsion for exterior walls. The paint provides soft sheen finish and superior durability as compared to regular emulsions...",
      "Weather protection",
      "High durability"
    ],
    "popular": false,
    "image": "https://images.bergerpaints.com/s3fs-public/2024-10/Walmasta%20Glow%20paint%20can-02_enhanced.png?format=webp&width=1200&quality=95"
  },
  {
    "id": 5071,
    "name": "Walmasta",
    "brand": "Berger Paints",
    "topCategory": "Home Paint",
    "subCategory": "Exterior Paint",
    "price": "₹ 188.00",
    "sizes": [
      1,
      4,
      10,
      20
    ],
    "unit": "L",
    "properties": [
      "Walmasta Advanced is a water based acrylic exterior emulsion suitable for for dry and low humid climatic condition. It is a matt finish paint and prov...",
      "Weather protection",
      "High durability"
    ],
    "popular": false,
    "image": "https://images.bergerpaints.com/s3fs-public/2023-09/Walmasta%20can.png?format=webp&width=1200&quality=95"
  },
  {
    "id": 5072,
    "name": "Walmasta Lite",
    "brand": "Berger Paints",
    "topCategory": "Home Paint",
    "subCategory": "Exterior Paint",
    "price": "₹ 138.00",
    "sizes": [
      1,
      4,
      10,
      20
    ],
    "unit": "L",
    "properties": [
      "Walmasta Lite acrylic emulsion based exterior paint is an economically priced paint with a matt finish. The paint is resistant to chalking, flaking, f...",
      "Weather protection",
      "High durability"
    ],
    "popular": false,
    "image": "https://images.bergerpaints.com/s3fs-public/2023-09/walmasta%20lite%20can%20%281%29.png?format=webp&width=1200&quality=95"
  },
  {
    "id": 5073,
    "name": "Florentina Vintage",
    "brand": "Berger Paints",
    "topCategory": "Home Paint",
    "subCategory": "Exterior Texture",
    "price": "₹ 481.00",
    "sizes": [
      1,
      4,
      10,
      20
    ],
    "unit": "L",
    "properties": [
      "Florentina Vintage is a high build product based on cutting edge technology providing decorative effects. This product contains specially designed pur...",
      "Weather protection",
      "High durability"
    ],
    "popular": false,
    "image": "https://images.bergerpaints.com/s3fs-public/2023-08/Florantina%20vintage%20paint%20can-02.png?format=webp&width=1200&quality=95"
  },
  {
    "id": 5074,
    "name": "Florentina Sandstone",
    "brand": "Berger Paints",
    "topCategory": "Home Paint",
    "subCategory": "Exterior Texture",
    "price": "₹ 487.00",
    "sizes": [
      1,
      4,
      10,
      20
    ],
    "unit": "L",
    "properties": [
      "Florentina Sand Stone is a water-based pure acrylic resin texture body coat with natural granite chip and pearl effect. The silicon additives offer wa...",
      "Weather protection",
      "High durability"
    ],
    "popular": false,
    "image": "https://images.bergerpaints.com/s3fs-public/2023-08/Floranita%20Sandstone%20paint%20can-02.png?format=webp&width=1200&quality=95"
  },
  {
    "id": 5075,
    "name": "Florentina Glitteratti",
    "brand": "Berger Paints",
    "topCategory": "Home Paint",
    "subCategory": "Exterior Texture",
    "price": "₹ 353.00",
    "sizes": [
      1,
      4,
      10,
      20
    ],
    "unit": "L",
    "properties": [
      "Florentina Glitterati is a synthetic natural stone like textured finish providing attractive decorative effects in line with the ‘Florentina Luxury Co...",
      "Weather protection",
      "High durability"
    ],
    "popular": false,
    "image": "https://images.bergerpaints.com/s3fs-public/2023-08/Florantina%20Glitteratti%20paint%20can-02_0.png?format=webp&width=1200&quality=95"
  },
  {
    "id": 5076,
    "name": "Solitaire Granite",
    "brand": "Berger Paints",
    "topCategory": "Home Paint",
    "subCategory": "Exterior Texture",
    "price": "₹ 421.00",
    "sizes": [
      1,
      4,
      10,
      20
    ],
    "unit": "L",
    "properties": [
      "A synthetic natural stone like spray applied finish based on pure acrylic emulsion reinforced with natural, colored aggregates and quartz.",
      "Weather protection",
      "High durability"
    ],
    "popular": false,
    "image": "https://images.bergerpaints.com/s3fs-public/2023-08/Solitaire%20granite%20paint%20can-02.png?format=webp&width=1200&quality=95"
  },
  {
    "id": 5077,
    "name": "Solitaire Stone",
    "brand": "Berger Paints",
    "topCategory": "Home Paint",
    "subCategory": "Exterior Texture",
    "price": "₹ 465.00",
    "sizes": [
      1,
      4,
      10,
      20
    ],
    "unit": "L",
    "properties": [
      "It provides excellent protection against fungal and microbial growth on exterior surfaces, ensuring a long-lasting paint finish. The product is low in...",
      "Weather protection",
      "High durability"
    ],
    "popular": false,
    "image": "https://images.bergerpaints.com/s3fs-public/2023-08/Solitaire%20stone%20paint%20can-02.png?format=webp&width=1200&quality=95"
  },
  {
    "id": 5078,
    "name": "Ruff & Tuff Pearl",
    "brand": "Berger Paints",
    "topCategory": "Home Paint",
    "subCategory": "Exterior Texture",
    "price": "₹ 386.00",
    "sizes": [
      1,
      4,
      10,
      20
    ],
    "unit": "L",
    "properties": [
      "A copolymer emulsion based spray applied texture– can be done in Bold, Medium and Small Sizes. Bubble and Splattered finishes can be obtained.",
      "Weather protection",
      "High durability"
    ],
    "popular": false,
    "image": "https://images.bergerpaints.com/s3fs-public/2023-08/ruff_n_tuff%20paint%20can-02.png?format=webp&width=1200&quality=95"
  },
  {
    "id": 5079,
    "name": "Ruff & Tuff Scratch",
    "brand": "Berger Paints",
    "topCategory": "Home Paint",
    "subCategory": "Exterior Texture",
    "price": "₹ 534.00",
    "sizes": [
      1,
      4,
      10,
      20
    ],
    "unit": "L",
    "properties": [
      "Formulated with modified acrylic emulsion and reinforced with quartz aggregates to withstand humidity, rain and variable climates. Used for decoration...",
      "Weather protection",
      "High durability"
    ],
    "popular": false,
    "image": "https://images.bergerpaints.com/s3fs-public/2023-08/ruff_n_tuff%20paint%20can-02_5.png?format=webp&width=1200&quality=95"
  },
  {
    "id": 5080,
    "name": "Ruff & Tuff Decora Rollercast",
    "brand": "Berger Paints",
    "topCategory": "Home Paint",
    "subCategory": "Exterior Texture",
    "price": "₹ 375.00",
    "sizes": [
      1,
      4,
      10,
      20
    ],
    "unit": "L",
    "properties": [
      "A copolymer Acrylic emulsion based textured coating reinforced with quartz & marble powder, which reasonably helps to hide surface defects and pro...",
      "Weather protection",
      "High durability"
    ],
    "popular": false,
    "image": "https://images.bergerpaints.com/s3fs-public/2023-08/ruff_n_tuff%20paint%20can-02_0.png?format=webp&width=1200&quality=95"
  },
  {
    "id": 5081,
    "name": "Ruff & Tuff Decora Rollercoat",
    "brand": "Berger Paints",
    "topCategory": "Home Paint",
    "subCategory": "Exterior Texture",
    "price": "₹ 496.00",
    "sizes": [
      1,
      4,
      10,
      20
    ],
    "unit": "L",
    "properties": [
      "A copolymer Acrylic emulsion based textured coating reinforced with quartz & marble powder, which reasonably helps to hide surface defects and pro...",
      "Weather protection",
      "High durability"
    ],
    "popular": false,
    "image": "https://images.bergerpaints.com/s3fs-public/2023-08/ruff_n_tuff%20paint%20can-02_1.png?format=webp&width=1200&quality=95"
  },
  {
    "id": 5082,
    "name": "Ruff & Tuff Decora Dholpur Stone",
    "brand": "Berger Paints",
    "topCategory": "Home Paint",
    "subCategory": "Exterior Texture",
    "price": "₹ 535.00",
    "sizes": [
      1,
      4,
      10,
      20
    ],
    "unit": "L",
    "properties": [
      "It produces excellent stone like pattern and offers long lasting protection to the building’s structure. ",
      "Weather protection",
      "High durability"
    ],
    "popular": false,
    "image": "https://images.bergerpaints.com/s3fs-public/2023-08/ruff_n_tuff%20paint%20can-02_2.png?format=webp&width=1200&quality=95"
  },
  {
    "id": 5083,
    "name": "Weathercoat Long Life PU Tile Coat",
    "brand": "Berger Paints",
    "topCategory": "Home Paint",
    "subCategory": "Exterior Paint",
    "price": "₹ 383.00",
    "sizes": [
      1,
      4,
      10,
      20
    ],
    "unit": "L",
    "properties": [
      "Longlife PU Tile coat acrylic emulsion is a high durable paint for roof tiles. It's PU formulation provides superior sheen finish & superior stren...",
      "Weather protection",
      "High durability"
    ],
    "popular": false,
    "image": "https://images.bergerpaints.com/s3fs-public/2023-08/longlife%20pu%20tile%20can.png?format=webp&width=1200&quality=95"
  },
  {
    "id": 5084,
    "name": "Weathercoat Floor Protector",
    "brand": "Berger Paints",
    "topCategory": "Home Paint",
    "subCategory": "Exterior Paint",
    "price": "₹ 363.00",
    "sizes": [
      1,
      4,
      10,
      20
    ],
    "unit": "L",
    "properties": [
      "Weathercoat Floor Protector is a acrylic paint  for concrete floors. The paint provides excellent substrate adhesion and best in class abrasion r...",
      "Weather protection",
      "High durability"
    ],
    "popular": false,
    "image": "https://images.bergerpaints.com/s3fs-public/2024-04/Weathercoatfloorprotector.png?format=webp&width=1200&quality=95"
  },
  {
    "id": 5007,
    "name": "MRF Durothane 2K PU Paint - Metal and Wood Finish",
    "seoTitle": "MRF Durothane 2K PU Paint - Metal and Wood Finish",
    "seoDescription": "Buy MRF Durothane 2K PU Paint - Metal and Wood Finish online at wholesale prices. Premium two-pack 2K polyurethane coating for wooden doors, furniture & metal surfaces with scratch, water & chemical resistance.",
    "seoKeywords": "MRF Durothane 2K PU Paint, Metal and Wood Finish, MRF Durothane PU Wood Finish, 2K PU Paint for Metal and Wood, MRF Vapocure Durothane, polyurethane metal wood coating",
    "brand": "MRF Vapocure",
    "topCategory": "Home Paint",
    "subCategory": "Wood Finishes",
    "price": "₹ 890.00",
    "sizes": [
      1,
      4
    ],
    "unit": "L",
    "properties": [
      "Premium two-pack 2K polyurethane finish for metal and wood",
      "Exceptional gloss retention, clarity & smooth film build",
      "Outstanding resistance to scratching, water, and domestic chemicals",
      "Suitable for wooden doors, furniture, gates & heavy-wear metal and wood surfaces"
    ],
    "popular": true,
    "image": "https://www.mrfpaint.com/wp-content/uploads/2024/10/Durothane.webp"
  },
  {
    "id": 5008,
    "name": "MRF AquaFresh Cool",
    "brand": "MRF Vapocure",
    "topCategory": "Home Paint",
    "subCategory": "Exterior Paint",
    "price": "₹ 1,320.00",
    "sizes": [
      1,
      4,
      10,
      20
    ],
    "unit": "L",
    "properties": [
      "Advanced heat-reflective exterior wall coating",
      "Reduces surface temperature to keep interiors significantly cooler",
      "Outstanding resistance to UV radiation, extreme weather, and color fading",
      "Strong anti-algal, anti-fungal, and waterproofing properties"
    ],
    "popular": true,
    "image": "https://www.mrfpaint.com/wp-content/uploads/2024/10/aquafresh-cool-copy.png"
  },
  {
    "id": 5009,
    "name": "MRF Acrylic Super Fine Wall Putty",
    "brand": "MRF Vapocure",
    "topCategory": "Home Paint",
    "subCategory": "Primers",
    "price": "₹ 420.00",
    "sizes": [
      1,
      5,
      20,
      40
    ],
    "unit": "kg",
    "properties": [
      "Acrylic-based premium putty for a perfectly smooth, super-fine finish",
      "Excellent filling properties for hairline cracks, holes, and undulations",
      "Superior water resistance and strong adhesion to plaster",
      "Acts as an ideal foundation, enhancing topcoat coverage and finish"
    ],
    "popular": false,
    "image": "https://www.mrfpaint.com/wp-content/uploads/2024/10/Arcylic-super-fine-New.webp"
  },
  {
    "id": 5010,
    "name": "MRF Altura Metallic Finish",
    "brand": "MRF Vapocure",
    "topCategory": "Home Paint",
    "subCategory": "Enamel Paint",
    "price": "₹ 1,450.00",
    "sizes": [
      1,
      4
    ],
    "unit": "L",
    "properties": [
      "Water-based high-performance metallic color paint",
      "Produces a luxurious high-gloss metallic sheen on metal, wood, and concrete",
      "GreenPro Certified eco-friendly formulation with extremely low VOC",
      "Highly durable finish offering superior protection against corrosion and microbes"
    ],
    "popular": true,
    "image": "https://www.mrfpaint.com/wp-content/uploads/2024/11/altura-metalic.png"
  },
  {
    "id": 5011,
    "name": "MRF AquaFresh PU Interior and Exterior Wall Primer",
    "slug": "mrf-aquafresh-pu-wall-primer",
    "brand": "MRF Vapocure",
    "topCategory": "Home Paint",
    "subCategory": "Primers",
    "price": "₹ 320.00",
    "sizes": [
      1,
      4,
      10,
      20
    ],
    "unit": "L",
    "properties": [
      "Premium polyurethane dispersion (PUD) based water primer",
      "Excellent binding properties with superior adhesion to masonry walls",
      "Provides a strong, even foundation that enhances topcoat sheen and quality",
      "High opacity and exceptional coverage for maximum efficiency"
    ],
    "popular": false,
    "image": "https://www.mrfpaint.com/wp-content/uploads/2024/10/aquafresh-wall-primer-copy.png"
  },
  {
    "id": 5012,
    "name": "MRF Altura 2-in-1 Interior and Exterior Wall Primer",
    "slug": "mrf-altura-2-in-1-wall-primer",
    "brand": "MRF Vapocure",
    "topCategory": "Home Paint",
    "subCategory": "Primers",
    "price": "₹ 350.00",
    "sizes": [
      1,
      4,
      10,
      20
    ],
    "unit": "L",
    "properties": [
      "Dual action 2-in-1 formulation for both interior and exterior wall sealing",
      "GreenPro Certified eco-friendly and low-odor composition",
      "Superb opacity that effectively masks plaster undulations",
      "Optimizes topcoat paint consumption by providing uniform suction"
    ],
    "popular": false,
    "image": "https://www.mrfpaint.com/wp-content/uploads/2024/10/altura-wall-primer-copy.png"
  },
  {
    "id": 5013,
    "name": "MRF Sello 2-in-1 Interior and Exterior Wall Primer",
    "slug": "mrf-sello-2-in-1-wall-primer",
    "brand": "MRF Vapocure",
    "topCategory": "Home Paint",
    "subCategory": "Primers",
    "price": "₹ 280.00",
    "sizes": [
      1,
      4,
      10,
      20
    ],
    "unit": "L",
    "properties": [
      "Specially designed sealer-primer offering deep penetration",
      "Provides a robust barrier against moisture, alkali, and efflorescence",
      "Extremely cost-effective with high coverage and great wet-edge time",
      "Strong fungal and algal resistance to keep plaster healthy"
    ],
    "popular": false,
    "image": "https://www.mrfpaint.com/wp-content/uploads/2024/11/Untitled-design-20.png"
  },
  {
    "id": 5014,
    "name": "MRF Solvent Thinnable Wall Primer",
    "brand": "MRF Vapocure",
    "topCategory": "Home Paint",
    "subCategory": "Primers",
    "price": "₹ 310.00",
    "sizes": [
      1,
      4,
      10,
      20
    ],
    "unit": "L",
    "properties": [
      "Solvent-thinnable deep binding masonry primer",
      "Deeply penetrates porous plaster and chalky surfaces to secure plaster",
      "Exceptional resistance to high alkalinity and dampness",
      "Forms a tough, impermeable protective undercoat for exterior topcoats"
    ],
    "popular": false,
    "image": "https://www.mrfpaint.com/wp-content/uploads/2024/11/solvant-thinnable-wall-primer-4.png"
  },
  {
    "id": 5015,
    "name": "MRF Woodstain Wood Finish",
    "brand": "MRF Vapocure",
    "topCategory": "Home Paint",
    "subCategory": "Wood Finishes",
    "price": "₹ 400.00",
    "sizes": [
      1
    ],
    "unit": "L",
    "properties": [
      "Deep penetrating solvent-based wood stainer",
      "Highlights the natural wood grains and patterns beautifully",
      "Excellent transparency and color-fastness resisting fading",
      "Compatible as an undercoat for Melamine and PU finishes"
    ],
    "popular": true,
    "image": "https://www.mrfpaint.com/wp-content/uploads/2024/11/freshwood-interior.png"
  },
  {
    "id": 5016,
    "name": "MRF Melamine Aura Wood Finish",
    "brand": "MRF Vapocure",
    "topCategory": "Home Paint",
    "subCategory": "Wood Finishes",
    "price": "₹ 480.00",
    "sizes": [
      1,
      4
    ],
    "unit": "L",
    "properties": [
      "Premium acid-cured two-pack melamine wood coating",
      "Excellent flow, leveling, and magnificent optical clarity",
      "Outstanding heat, water, scratch, and household stain resistance",
      "Preserves natural wood beauty with a superior rich finish"
    ],
    "popular": true,
    "image": "https://www.mrfpaint.com/wp-content/uploads/2024/10/melamine-aura-scaled.webp"
  },
  {
    "id": 5017,
    "name": "MRF Polyurethane Thinner",
    "brand": "MRF Vapocure",
    "topCategory": "Industrial",
    "subCategory": "Thinners & Solvents",
    "price": "₹ 270.00",
    "sizes": [
      1,
      5,
      20
    ],
    "unit": "L",
    "properties": [
      "Specially formulated dilution solvent for MRF Polyurethane (PU) coatings",
      "Ensures optimal paint viscosity, flawless leveling, and maximum gloss",
      "Prevents orange peel, micro-bubbling, and dry spray defects",
      "Perfect for cleaning spray equipment and paint tools"
    ],
    "popular": true,
    "image": "https://5.imimg.com/data5/SELLER/Default/2023/1/FU/YJ/AM/2220962/industrial-thinner-1000x1000.png"
  },
  {
    "id": 5018,
    "name": "MRF Single Pack Epoxy Primer Grey",
    "seoTitle": "MRF Single Pack Epoxy Primer Grey (SPEP) | MRF Vapocure | Buy Online",
    "seoDescription": "Buy MRF Single Pack Epoxy Primer Grey (Vapocure SPEP) online at wholesale prices. Fast-drying 1K solvent-based epoxy metal primer for mild steel, industrial fabrication & automotive parts. Available in 1L (₹420) & 4L (₹1,560) packs.",
    "seoKeywords": "MRF Single Pack Epoxy Primer Grey, MRF Vapocure SPEP Grey, MRF SP EP Primer Grey, 1K epoxy primer metal, single pack epoxy primer 1L 4L, anti corrosive grey primer",
    "description": "MRF Vapocure SPEP (Single Pack Epoxy Primer Grey) is a ready-to-use, single-component solvent-based epoxy primer engineered for mild steel, automotive panels, and industrial metal fabrication. Provides rapid touch-dry speed, high opacity, corrosion defense, and tenacious inter-coat adhesion.",
    "brand": "MRF Vapocure",
    "topCategory": "Industrial",
    "subCategory": "Primers",
    "price": "₹ 420.00",
    "sizes": [
      1,
      4
    ],
    "sizePrices": {
      "1": 420,
      "4": 1560
    },
    "unit": "L",
    "properties": [
      "Ready-to-Use Single Pack Epoxy Primer (MRF Vapocure SPEP Grey)",
      "Fast Touch Dry (15-30 Mins) with 4-6 Hr Recoat Window & High Opacity",
      "Robust Anti-Corrosive Barrier & Superior Adhesion on Mild Steel & Metal",
      "Ideal Undercoat for 2K PU Coatings, MetalCoat & Industrial Enamels (1L & 4L)"
    ],
    "popular": true,
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": 58,
    "image": "/assets/aistudio/MRF_Vapocure_SPEP_Epoxy_Primer_Tin_671ab43b.webp",
    "slug": "mrf-single-pack-epoxy-primer-grey"
  },
  {
    "id": 5019,
    "name": "MRF Xuper Yellow Primer",
    "seoTitle": "MRF Xuper Yellow Primer (Vapocure V254) 1L & 4L | Buy Online",
    "seoDescription": "Buy MRF Xuper Yellow Primer (MRF Vapocure V254 Zinc Chrome Yellow Metal Primer) in 1L (₹360) & 4L (₹1,420) tins online at wholesale prices. Fast-drying ~30 min surface dry anti-rust primer for iron, mild steel & structural fabrication.",
    "seoKeywords": "MRF Xuper Yellow Primer, MRF Vapocure Xuper Yellow Primer, MRF Zinc Chrome Yellow Primer V254, MRF Yellow Metal Primer 1L 4L, fast dry metal primer",
    "description": "MRF Xuper Yellow Primer (MRF Vapocure V254) is a fast-drying, single-pack zinc chrome anti-corrosive metal primer engineered for mild steel, structural ironwork, fabrication yards, and automotive chassis. Surface-dries in ~30 minutes with high rust-inhibitive adhesion.",
    "brand": "MRF Vapocure",
    "topCategory": "Industrial",
    "subCategory": "Primers",
    "price": "₹ 360.00",
    "sizes": [
      1,
      4
    ],
    "sizePrices": {
      "1": 360,
      "4": 1420
    },
    "unit": "L",
    "properties": [
      "Fast-Drying MRF Vapocure Zinc Chrome Yellow Metal Primer (Item Code V254)",
      "Rapid ~30 Min Surface Dry Saves Labor Time Before Topcoating",
      "Superior Rust-Inhibitive Protection for Mild Steel, Iron & Metal Structures",
      "High Spreading Capacity (90-140 sq.ft/L) Available in 1L & 4L Tins"
    ],
    "popular": true,
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": 41,
    "image": "/assets/aistudio/MRF_Vapocure_Xuper_Yellow_Primer_Can_117fa5e0.webp",
    "slug": "mrf-xuper-yellow-primer"
  },
  {
    "id": 5020,
    "name": "MRF PU Thinner For Finish",
    "slug": "mrf-pu-thinner-for-finish",
    "seoTitle": "MRF PU Thinner For Finish (TFF) | 1L, 5L & 20L | MRF Vapocure",
    "seoDescription": "Buy MRF PU Thinner For Finish (Thinner For Finish TFF) in 1L, 5L & 20L packs online at wholesale price. Slow-evaporating genuine solvent for WoodCoat & MetalCoat.",
    "seoKeywords": "MRF PU Thinner For Finish, MRF Thinner For Finish, MRF TFF Thinner, MRF WoodCoat Thinner, MRF MetalCoat Thinner, MRF Durothane PU Thinner 1L 5L 20L",
    "description": "MRF PU Thinner For Finish (Thinner For Finish TFF) is a genuine slow-evaporating polyurethane solvent engineered by MRF Corp for two-pack PU systems including WoodCoat, MetalCoat, Durothane, and Treatwood. Its controlled evaporation rate extends open time to prevent orange peel, dry spray, and blushing while maximizing mirror gloss.",
    "brand": "MRF Vapocure",
    "topCategory": "Industrial",
    "subCategory": "Thinners & Solvents",
    "price": "₹ 390.00",
    "sizes": [
      1,
      5,
      20
    ],
    "sizePrices": {
      "1": 390,
      "5": 1920,
      "20": 7450
    },
    "unit": "L",
    "properties": [
      "Official Slow-Evaporating Polyurethane Thinner (MRF Thinner For Finish TFF)",
      "Compatible with MRF WoodCoat, MetalCoat, Durothane & Treatwood 2K PU Coatings",
      "Prevents Orange Peel, Micro-Bubbling & Solvent Blush in Warm Climates",
      "Available in Sealed 1L, 5L & 20L Genuine MRF Cans (24-Month Sealed Shelf Life)"
    ],
    "popular": true,
    "isAuthorised": true,
    "rating": 4.9,
    "reviews": 47,
    "image": "/assets/aistudio/Thinner_for_Finish_Product_Can_14e3833f.webp"
  },
  {
    "id": 5021,
    "name": "MRF Epoxy Thinner 1110 EP",
    "slug": "mrf-epoxy-thinner-1110-ep",
    "seoTitle": "MRF Epoxy Thinner 1110 EP | 1L, 5L & 20L | MRF Vapocure",
    "seoDescription": "Buy MRF Vapocure Epoxy Thinner 1110 EP in 1L, 5L & 20L packs online at wholesale prices. Specialized epoxy dilution solvent for Epidec primers & high-build finishes.",
    "seoKeywords": "MRF Epoxy Thinner 1110 EP, MRF Thinner 1110 EP, MRF Vapocure 1110 EP, MRF Epidec Epoxy Thinner, 1110EP thinner 5L 20L, industrial epoxy thinner",
    "description": "MRF Epoxy Thinner 1110 EP (MRF Vapocure Thinner 1110 EP) is a precision-blended industrial epoxy solvent specifically formulated to thin MRF Epidec epoxy primers, zinc-phosphate undercoats, and high-build epoxy finishes. Ensures smooth spray atomization, uniform dry film build, and hassle-free gun cleaning.",
    "brand": "MRF Vapocure",
    "topCategory": "Industrial",
    "subCategory": "Thinners & Solvents",
    "price": "₹ 400.00",
    "sizes": [
      1,
      5,
      20
    ],
    "sizePrices": {
      "1": 400,
      "5": 1960,
      "20": 7650
    },
    "unit": "L",
    "properties": [
      "Specialized Industrial Solvent for MRF Epidec & Two-Pack Epoxy Primers/Finishes",
      "Optimizes Spray Viscosity Without Pinholes, Sagging or Premature Gelling",
      "High-Solvency Active Blend for Fast Spray Gun, Hose & Roller Cleaning",
      "Supplied in 1L, 5L & 20L Genuine MRF Vapocure Sealed Containers"
    ],
    "popular": true,
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": 34,
    "image": "/assets/aistudio/Blue_Vapocure_Paints_Thinner_Can_82b1b978.webp"
  },
  {
    "id": 5022,
    "name": "MRF Melamine Thinner 3830",
    "slug": "mrf-melamine-thinner-3830",
    "seoTitle": "MRF Melamine Thinner 3830 (PU & Wood) | 1L, 5L & 20L",
    "seoDescription": "Buy MRF Vapocure Melamine Thinner 3830 in 1L, 5L & 20L cans online at wholesale price. Medium-drying thinner for Melamine Aura wood finish & 2K PU sealers.",
    "seoKeywords": "MRF Melamine Thinner 3830, MRF Thinner 3830, MRF Vapocure 3830 Thinner 5L, MRF Melamine Aura Thinner, wood polish thinner 3830, MRF PU melamine thinner",
    "description": "MRF Melamine Thinner 3830 (MRF Vapocure Thinner 3830) is a medium-drying industrial wood and PU thinner specifically balanced for MRF Melamine Aura clear/matt finishes, melamine sanding sealers, and general polyurethane sealers. Delivers clean air-bubble release, optical clarity, and streak-free flow.",
    "brand": "MRF Vapocure",
    "topCategory": "Industrial",
    "subCategory": "Thinners & Solvents",
    "price": "₹ 340.00",
    "sizes": [
      1,
      5,
      20
    ],
    "sizePrices": {
      "1": 340,
      "5": 1650,
      "20": 6450
    },
    "unit": "L",
    "properties": [
      "Medium-Drying Thinner Formulated for MRF Melamine Aura & Sanding Sealers",
      "Promotes Smooth Flow, Bubble Release & Crystal Clarity on Interior Woodwork",
      "Also Compatible with MRF PU Sealers & General Polyurethane Applications",
      "Available in Genuine MRF 1L, 5L & 20L Containers (24-Month Sealed Shelf Life)"
    ],
    "popular": true,
    "isAuthorised": true,
    "rating": 4.9,
    "reviews": 39,
    "image": "/assets/aistudio/MRF_Vapocure_Thinner_3830_Can_8b24fe26.webp"
  },
  {
    "id": 5023,
    "name": "MRF Fast Drying PU Primer Grey",
    "slug": "mrf-fast-drying-pu-primer-grey",
    "seoTitle": "MRF Fast Drying PU Primer Grey (2:30 Hr Dry) | 1L & 4L",
    "seoDescription": "Buy MRF Vapocure Fast Dry 2:30 PU Primer Grey (with Hardener) in 1L & 4L packs online at wholesale prices. Dries in 2 Hr 30 Min @ 30°C for automotive & metal.",
    "seoKeywords": "MRF Fast Drying PU Primer Grey, MRF Fast Dry 2:30 Primer, MRF Vapocure 2K PU Primer Grey, 2K PU metal primer automotive, fast dry polyurethane surfacer 1L 4L, MRF PU primer with hardener",
    "description": "MRF Fast Drying PU Primer Grey (MRF Vapocure Fast Dry 2:30 Primer) is a heavy-duty two-component (2K) polyurethane anti-corrosive metal and automotive primer-surfacer supplied with dedicated PU Hardener. Engineered to hard-dry and sand cleanly in just 2 hours 30 minutes at 30°C, it delivers superior corrosion resistance, high filling build, and tenacious inter-coat adhesion beneath MRF MetalCoat, Durothane, and automotive topcoats.",
    "brand": "MRF Vapocure",
    "topCategory": "Industrial",
    "subCategory": "Primers",
    "price": "₹ 520.00",
    "sizes": [
      1,
      4
    ],
    "sizePrices": {
      "1": 520,
      "4": 1980
    },
    "unit": "L",
    "properties": [
      "Two-Pack Fast-Dry 2K Polyurethane Primer Surfacer Grey (Includes PU Hardener)",
      "Rapid Cure: Dries in 2 Hrs 30 Mins @ 30°C (Touch Dry 10–15 Mins) for Fast Sanding",
      "Superior Corrosion Resistance, High Filling Build & Excellent Topcoat Adhesion",
      "Ideal for Automotive Panels, Ferrous/Non-Ferrous Metal & 2K PU Topcoats (1L & 4L)"
    ],
    "popular": true,
    "isAuthorised": true,
    "rating": 4.9,
    "reviews": 43,
    "image": "/assets/aistudio/MRF_Vapocure_Paints_Product_Set_c2f2bd85.webp"
  },

  {
    "id": 1024,
    "name": "Ultima Allura Concordia",
    "description": "Crafted when some of the hardest and strongest materials come together. Composite material that is a mixture of coarse particles - Crushed stone, sand, gravel & sometimes concrete.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Exterior Texture",
    "price": "₹ 149.00",
    "properties": [
      "Stone Aggregates",
      "High Strength",
      "Luxury Finish"
    ],
    "sizes": [30],
    "unit": "kg",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": 124,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/allura-concordia-chit-pack.png",
    "slug": "ultima allura concordia"
  },
  {
    "id": 1025,
    "name": "Ultima Allura Reserva",
    "description": "Inspired by the elegance of natural materials, gives distinct finish to the exterior walls. Mined and crafted for this very purpose, they have a distinct visual appearance of their own.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Exterior Texture",
    "price": "₹ 147.00",
    "properties": [
      "Natural Material Look",
      "Distinct Finish",
      "Luxury Finish"
    ],
    "sizes": [30],
    "unit": "kg",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": 124,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/allura-reserva-chit-pack1.png",
    "slug": "ultima allura reserva"
  },
  {
    "id": 1026,
    "name": "Ultima Allura Meraki",
    "description": "A blend of carefully selected sands and unfired clays mixed with pigments and minerals. Inspired by cladding materials – adding finishing touches.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Exterior Texture",
    "price": "₹ 187.00",
    "properties": [
      "Cladding Inspired",
      "Pigment Mixed",
      "Luxury Finish"
    ],
    "sizes": [30],
    "unit": "kg",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": 124,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/allura-meraki-chit-pack.png",
    "slug": "ultima allura meraki"
  },
  {
    "id": 1027,
    "name": "Ultima Allura Venezio",
    "description": "Taking inspiration from the beauty of Italian architecture, this captures the essence of rustic Italian exteriors and gives a fine grain textured finish.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Exterior Texture",
    "price": "₹ 300.00",
    "properties": [
      "Italian Architecture",
      "Rustic Exterior",
      "Fine Grained Texture"
    ],
    "sizes": [30],
    "unit": "kg",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": 124,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/textures/others/apex-ultima-allura-venezio-packshot-asian-paints.png",
    "slug": "ultima allura venezio"
  },
  {
    "id": 1028,
    "name": "Ultima Allura Torino",
    "description": "Imported from Italy and made with selected marble chips, it is a water-based product with a textured finish.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Exterior Texture",
    "price": "₹ 346.00",
    "properties": [
      "Italian Marble Chips",
      "Water-based",
      "Luxury Finish"
    ],
    "sizes": [30],
    "unit": "kg",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": 124,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/textures/others/apex-ultima-allura-torino-packshot-asian-paints.png",
    "slug": "ultima allura torino"
  },
  {
    "id": 1029,
    "name": "Ultima Allura Clara",
    "description": "High Performance protective coat crafted for enriching finish and boosting durability. Protective coat for Allura Concordia, Reserva and Meraki.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Exterior Texture",
    "price": "₹ 572.00",
    "properties": [
      "High Performance",
      "Enriching Finish",
      "Protective Coat"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": 124,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/exterior-walls-apex-ultima-clara.png",
    "slug": "ultima allura clara"
  },

  {
    "id": 1030,
    "name": "Royale Play Mineral",
    "description": "Mineral is a textured finish made with four types of sand, inspired by natural stone. Each wall is uniquely crafted, making it ideal for homes, offices, and pub",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Interior Texture",
    "price": "₹ 216.00",
    "properties": [
      "Special Effects",
      "Easy Application",
      "Environment Friendly"
    ],
    "sizes": [1, 5],
    "unit": "kg",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/6A10_mineral.png",
    "slug": "royale-play-mineral"
  },
  {
    "id": 1031,
    "name": "Royale Play Ironic",
    "description": "Rustic Effect insipired by Iron rust",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Interior Texture",
    "price": "₹ 6160.00",
    "properties": [
      "Special Effects",
      "Easy Application",
      "Environment Friendly"
    ],
    "sizes": [1],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/5408_Ironic.png",
    "slug": "royale-play-ironic"
  },
  {
    "id": 1032,
    "name": "Royale Play Selena",
    "description": "Selena brings the raw beauty of stone indoors, with layered sand textures that feel as grounded as they look—each finish uniquely crafted.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Interior Texture",
    "price": "₹ 184.00",
    "properties": [
      "Special Effects",
      "Easy Application",
      "Environment Friendly"
    ],
    "sizes": [1, 5],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/1C18_Selena.png",
    "slug": "royale-play-selena"
  },
  {
    "id": 1033,
    "name": "Wall To Floor Waterproof Top Coat",
    "description": "Wall to Floor is a seamless PU + epoxy system for waterproof coverage across surfaces, adding modern elegance to interiors.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Interior Texture",
    "price": "₹ 4583.00",
    "properties": [
      "Special Effects",
      "Easy Application",
      "Environment Friendly"
    ],
    "sizes": [1],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/6A36_Top-Coat-B.png",
    "slug": "wall-to-floor-waterproof-top-coat"
  },
  {
    "id": 1034,
    "name": "Epoxy Binder Clear",
    "description": "Elegant. Modern. Versatile. The Wall to Floor multi-layer waterproof system offers seamless, continuous coverage across horizontal and vertical surfaces. Adding a dash of luxury to all modern interiors.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Interior Texture",
    "price": "₹ 3547.00",
    "properties": [
      "Special Effects",
      "Easy Application",
      "Environment Friendly"
    ],
    "sizes": [1],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/6756_epoxy-binder.png",
    "slug": "epoxy-binder-clear"
  },
  {
    "id": 1035,
    "name": "Royale Play Zaffiano Top Coat",
    "description": "A rich smoky finish with the visuals of softness of burnished leather. Designed to add warmth & glow to interiors, it is ideal for feature walls, lounges, lobbies or residences seeking an artisanal touch.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Interior Texture",
    "price": "₹ 6500.00",
    "properties": [
      "Special Effects",
      "Easy Application",
      "Environment Friendly"
    ],
    "sizes": [1],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/1C17_Zaffiano-Top-coat.png",
    "slug": "royale-play-zaffiano-top-coat"
  },
  {
    "id": 1036,
    "name": "Metal Powder",
    "description": "Metal Powder Epoxy Base Coat is a two-component decorative coating for indoor walls and technical surfaces. It contains additives for smooth application.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Interior Texture",
    "price": "₹ 13024.00",
    "properties": [
      "Special Effects",
      "Easy Application",
      "Environment Friendly"
    ],
    "sizes": [1],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/6754_Metallo-Fuso.png",
    "slug": "metal-powder"
  },
  {
    "id": 1037,
    "name": "Royale Play Marmorino",
    "description": "Designer Plaster for all you walls",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Interior Texture",
    "price": "₹ 249.20",
    "properties": [
      "Special Effects",
      "Easy Application",
      "Environment Friendly"
    ],
    "sizes": [1, 5],
    "unit": "kg",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/5410_Marmorino.png",
    "slug": "royale-play-marmorino"
  },
  {
    "id": 1038,
    "name": "Royale Play Verderame",
    "description": "Copper rust effect for your interiors",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Interior Texture",
    "price": "₹ 6179.00",
    "properties": [
      "Special Effects",
      "Easy Application",
      "Environment Friendly"
    ],
    "sizes": [1],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/5499_Verderame.png",
    "slug": "royale-play-verderame"
  },
  {
    "id": 1039,
    "name": "Royale Play Lithos",
    "description": "Lithos gives textured wall finishes inspired by real stone that transform spaces like never before",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Interior Texture",
    "price": "₹ 175.00",
    "properties": [
      "Special Effects",
      "Easy Application",
      "Environment Friendly"
    ],
    "sizes": [1, 5],
    "unit": "kg",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/1A58_Lithos.png",
    "slug": "royale-play-lithos"
  },
  {
    "id": 1040,
    "name": "Royale Play Mica",
    "description": "This finish adds subtle mica flakes to the Lithos finish. Its dynamic play of light adds a dash of glimmer to your walls. Understated yet luxurious, this finish is elegant and works well with every décor.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Interior Texture",
    "price": "₹ 4800.00",
    "properties": [
      "Special Effects",
      "Easy Application",
      "Environment Friendly"
    ],
    "sizes": [1],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/6A11_Lithos-Mica.png",
    "slug": "royale-play-mica"
  },
  {
    "id": 1041,
    "name": "Wall To Floor Ath",
    "description": "Elegant. Modern. Versatile. The Wall to Floor multi-layer waterproof system offers seamless, continuous coverage across horizontal and vertical surfaces. Adding a dash of luxury to all modern interiors.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Interior Texture",
    "price": "₹ 2311.00",
    "properties": [
      "Special Effects",
      "Easy Application",
      "Environment Friendly"
    ],
    "sizes": [1],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/5607_W2F.png",
    "slug": "wall-to-floor-ath"
  },
  {
    "id": 1042,
    "name": "Ap Image Transfer Paint",
    "description": "An acrylic emulsion that brings your ideas to life. Use it with stencil designs and Calcecruda mineral coating to personalize your space.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Interior Texture",
    "price": "₹ 6250.00",
    "properties": [
      "Special Effects",
      "Easy Application",
      "Environment Friendly"
    ],
    "sizes": [1],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/6A26_Image-Transfer-Paint.png",
    "slug": "ap-image-transfer-paint"
  },
  {
    "id": 1043,
    "name": "Wall To Floor Pri",
    "description": "Elegant. Modern. Versatile. The Wall to Floor multi-layer waterproof system offers seamless, continuous coverage across horizontal and vertical surfaces. Adding a dash of luxury to all modern interiors.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Interior Texture",
    "price": "₹ 3468.00",
    "properties": [
      "Special Effects",
      "Easy Application",
      "Gloss"
    ],
    "sizes": [1],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/5606_W2F-Primer.png",
    "slug": "wall-to-floor-pri"
  },
  {
    "id": 1044,
    "name": "Royale Play Mineral Sealer",
    "description": "Elegant. Modern. Versatile. The Wall to Floor multi-layer PU + epoxy waterproof system offers seamless, continuous coverage across horizontal and vertical surfaces. Adding a dash of luxury to all modern interiors.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Interior Texture",
    "price": "₹ 4353.00",
    "properties": [
      "Special Effects",
      "Easy Application",
      "Sheen"
    ],
    "sizes": [1],
    "unit": "kg",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/6A35_Mineral-Sealer.png",
    "slug": "royale-play-mineral-sealer"
  },
  {
    "id": 1045,
    "name": "Royale Play Dune",
    "description": "Africa, a continent of vibrant colours, deserts, and sand dunes, is the inspiration. With metallic pigments this evokes a sub-saharan theme.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Interior Texture",
    "price": "₹ 354.40",
    "properties": [
      "Special Effects",
      "Easy Application",
      "Sheen"
    ],
    "sizes": [1, 5],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/royale-play-dune-packshot-asian-paints.png",
    "slug": "royale-play-dune"
  },
  {
    "id": 1046,
    "name": "Royale Play Metallics",
    "description": "Pick from a large variety of textures available for different conditions and give your wall the perfect look.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Interior Texture",
    "price": "₹ 363.00",
    "properties": [
      "Special Effects",
      "Easy Application",
      "Sheen"
    ],
    "sizes": [1, 5],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/royale-play-metalics-packshot-asian-paints.png",
    "slug": "royale-play-metallics"
  },
  {
    "id": 1047,
    "name": "Royale Play Infinitex",
    "description": "Inspired by the various elements of nature, this is a range of designer interior textures that provides texture paint designs for walls",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Interior Texture",
    "price": "₹ 192.00",
    "properties": [
      "Special Effects",
      "Easy Application",
      "Metallic Lustre"
    ],
    "sizes": [1, 5],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/textures/others/royale-play-infinitex-packshot-asian-paints.png",
    "slug": "royale-play-infinitex"
  },
  
  {
    "id": 1049,
    "name": "Royale Play Pro",
    "description": "Provides protective against stains & is water repellent",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Interior Texture",
    "price": "₹ 256.60",
    "properties": [
      "Special Effects",
      "Easy Application",
      "Environment Friendly"
    ],
    "sizes": [1, 5],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/5449_Protective-Coat.png",
    "slug": "royale-play-pro"
  },
  {
    "id": 1050,
    "name": "Royale Play Calcecruda",
    "description": "Bring comfort home with Calcecruda - a micro-porous mineral decorative coating with strong natural connotations.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Interior Texture",
    "price": "₹ 133.80",
    "properties": [
      "Special Effects",
      "Easy Application",
      "Environment Friendly"
    ],
    "sizes": [1, 5],
    "unit": "kg",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/5497_Calcecrudda.png",
    "slug": "royale-play-calcecruda"
  },
  {
    "id": 1051,
    "name": "Royale Play  velour",
    "description": "Velour Classique reimagines velvet with a soft pearl-opaque look and rich texture. Its metallic shades add a stylish, premium finish to interiors.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Interior Texture",
    "price": "₹ 2050.00",
    "properties": [
      "Special Effects",
      "Easy Application",
      "Environment Friendly"
    ],
    "sizes": [1],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/6A31_Velour.png",
    "slug": "royale-play-velour"
  },
  {
    "id": 1052,
    "name": "Royale Play Zaffiano Base Coat",
    "description": "A rich smoky finish with the visuals of softness of burnished leather. Designed to add warmth & glow to interiors, it is ideal for feature walls, lounges, lobbies or residences seeking an artisanal touch.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Interior Texture",
    "price": "₹ 5500.00",
    "properties": [
      "Special Effects",
      "Easy Application",
      "Environment Friendly"
    ],
    "sizes": [1],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/1C16_Zaffiano-base-Coat.png",
    "slug": "royale-play-zaffiano-base-coat"
  },
  {
    "id": 1053,
    "name": "Royale Play Marmofresco",
    "description": "Worn and raw, this rustic finish captures the patina of aged lime—perfect for heritage-inspired interiors, boutique resorts, or homes seeking subtle nostalgia.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Interior Texture",
    "price": "₹ 184.00",
    "properties": [
      "Special Effects",
      "Easy Application",
      "Environment Friendly"
    ],
    "sizes": [1, 5],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/1C07_Marmofresco.png",
    "slug": "royale-play-marmofresco"
  },
  {
    "id": 1054,
    "name": "Metal Powder Epoxy Base Coat",
    "description": "Metal Powder Epoxy Base Coat is a decorative indoor coating made of epoxy resins, aggregates, and additives for smooth application.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Interior Texture",
    "price": "₹ 3800.00",
    "properties": [
      "Special Effects",
      "Easy Application",
      "Environment Friendly"
    ],
    "sizes": [1],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/6A33_Epoxy-Base-Coat.png",
    "slug": "metal-powder-epoxy-base-coat"
  },
  {
    "id": 1055,
    "name": "Royale Play Teodorico",
    "description": "Lime base luxury fininsh for modern walls",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Interior Texture",
    "price": "₹ 249.60",
    "properties": [
      "Special Effects",
      "Easy Application",
      "Environment Friendly"
    ],
    "sizes": [1, 5],
    "unit": "kg",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/5409_Teoderico.png",
    "slug": "royale-play-teodorico"
  },
  {
    "id": 1056,
    "name": "Archi Argilla",
    "description": "Inspired by the earth and its colours this mineral designer plaster coat is ideal for lending a trendy, chic, rustic, look to modern interiors.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Interior Texture",
    "price": "₹ 433.00",
    "properties": [
      "Special Effects",
      "Easy Application",
      "Environment Friendly"
    ],
    "sizes": [1, 5],
    "unit": "kg",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/6A25_Argilla.png",
    "slug": "archi-argilla"
  },
  {
    "id": 1057,
    "name": "Royale Play Archi Concrete",
    "description": "Archi Concrete provide an industrial finish for interiror spaces",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Interior Texture",
    "price": "₹ 133.80",
    "properties": [
      "Special Effects",
      "Easy Application",
      "Environment Friendly"
    ],
    "sizes": [1, 5],
    "unit": "kg",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/5614_Archi-Concrete.png",
    "slug": "royale-play-archi-concrete"
  },
  {
    "id": 1058,
    "name": "Wall To Floor Clear",
    "description": "Elegant. Modern. Versatile. The Wall to Floor multi-layer waterproof system offers seamless, continuous coverage across horizontal and vertical surfaces. Adding a dash of luxury to all modern interiors.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Interior Texture",
    "price": "₹ 5055.00",
    "properties": [
      "Special Effects",
      "Easy Application",
      "Environment Friendly"
    ],
    "sizes": [1],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/5607_W2F.png",
    "slug": "wall-to-floor-clear"
  },
  {
    "id": 1059,
    "name": "Wall To Floor Base Coat",
    "description": "Elegant. Modern. Versatile. The Wall to Floor multi-layer waterproof system offers seamless, continuous coverage across horizontal and vertical surfaces. Adding a dash of luxury to all modern interiors.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Interior Texture",
    "price": "₹ 297.00",
    "properties": [
      "Special Effects",
      "Easy Application",
      "Environment Friendly"
    ],
    "sizes": [1, 5],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/5603_W2F-Rasal.png",
    "slug": "wall-to-floor-base-coat"
  },
  {
    "id": 1060,
    "name": "Wall To Floor Waterproof",
    "description": "Elegant. Modern. Versatile. The Wall to Floor multi-layer PU + epoxy waterproof system offers seamless, continuous coverage across horizontal and vertical surfaces. Adding a dash of luxury to all modern interiors.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Interior Texture",
    "price": "₹ 132.00",
    "properties": [
      "Special Effects",
      "Easy Application",
      "Environment Friendly"
    ],
    "sizes": [1, 5],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/6A34_wall2floor.png",
    "slug": "wall-to-floor-waterproof"
  },
  {
    "id": 1061,
    "name": "Royale Play Opaco Matt",
    "description": "Add comfort and elegance with this designer plaster made of matte metallics and quartz. It creates rich chromatic and tactile effects across walls for a premium",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Interior Texture",
    "price": "₹ 2050.00",
    "properties": [
      "Special Effects",
      "Easy Application",
      "Environment Friendly"
    ],
    "sizes": [1],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/6A32_Opaco-Matt.png",
    "slug": "royale-play-opaco-matt"
  },
  {
    "id": 1062,
    "name": "Royale Play Stucco Mirror",
    "description": "Stucco Mirror is a mineral plaster that creates glossy, high-end finishes with soft, vibrant tones using pure slaked lime and special additives.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Interior Texture",
    "price": "₹ 195.00",
    "properties": [
      "Special Effects",
      "Easy Application",
      "Environment Friendly"
    ],
    "sizes": [1, 5],
    "unit": "kg",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/6A41_Stucco-Mirror.png",
    "slug": "royale-play-stucco-mirror"
  },
  
  {
    "id": 1064,
    "name": "Royale Play Special Effects",
    "description": "This water-based special effects paint offers one of the largest variety of effects for interior walls to choose from.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Interior Texture",
    "price": "₹ 222.20",
    "properties": [
      "Special Effects",
      "Easy Application",
      "Environment Friendly"
    ],
    "sizes": [1, 5],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/royale-play-special-effect-packshot-asian-paints.png",
    "slug": "royale-play-special-effects"
  },
  {
    "id": 1065,
    "name": "Royale Play Antico",
    "description": "Inspired by Italian interior finishes, Antico’s metallic textured paints lend an ageless quality to any room.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Interior Texture",
    "price": "₹ 2820.00",
    "properties": [
      "Special Effects",
      "Easy Application",
      "Environment Friendly"
    ],
    "sizes": [1],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/royale-play-antico-packshot-asian-paints.png",
    "slug": "royale-play-antico"
  },

  
  {
    "id": 1101,
    "name": "SmartCare Damp Block 2k - Prime",
    "description": "Exceptional waterproofing for interior walls and bathrooms due to a two-component, high performance coating.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 155.00",
    "properties": [
      "12 Years Waterproofing Warranty",
      "Surface Temperature Reduction",
      "Anti-efflorescence"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "kg",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/smartcare-damp-block-2k-prime-asian-paints.png",
    "slug": "smartcare-damp-block-2k-prime"
  },
  {
    "id": 1102,
    "name": "SmartCare Tile Coat",
    "description": "Clear waterproofing coating for terraces with tiles",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 300.00",
    "properties": [
      "5 years waterproofing warranty",
      "Excellent Adhesion",
      "High Elongation"
    ],
    "sizes": [1, 4],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/tile-coat-packshot.png",
    "slug": "smartcare-tile-coat"
  },
  {
    "id": 1103,
    "name": "SmartCare Infinia",
    "description": "Give your terrace the superior waterproofing with this PUD reinforced liquid applied waterproof coating",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 625.00",
    "properties": [
      "5 years warranty",
      "Crack bridging ability",
      "Top coat coverage increase up to 10%"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/SmartCare-Infinia.png",
    "slug": "smartcare-infinia"
  },
  {
    "id": 1104,
    "name": "SmartCare Damp Proof",
    "description": "Give your terrace the superior waterproofing with this glass fiber reinforced elastomeric liquid membrane.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 392.00",
    "properties": [
      "Upto 10 years Warranty",
      "Surface Heat Reduction",
      "Crack Bridging"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "/assets/aistudio/smartcare_damp_proof_packshot_hd.webp",
    "slug": "smartcare-damp-proof"
  },
  {
    "id": 1105,
    "name": "SmartCare Damp Block 2k",
    "description": "Exceptional waterproofing for interior walls and bathrooms due to a two-component, high performance coating.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 169.00",
    "properties": [
      "Food Grade Certified",
      "2 years Warranty",
      "Microbial"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "kg",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/smartcare-dampblock-2k-asian-paints-new.png",
    "slug": "smartcare-damp-block-2k"
  },
  {
    "id": 1106,
    "name": "SmartCare Damp Proof Ultra",
    "description": "Give your home the ultimate waterproofing with this innovative fiber reinforced elastomeric liquid.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 512.00",
    "properties": [
      "Strong Bonding Agent",
      "Reduces Cracking and Shrinkage",
      "Excellent mortar modifier"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "/assets/aistudio/smartcare_damp_proof_ultra_packshot_hd.webp",
    "slug": "smartcare-damp-proof-ultra"
  },
  {
    "id": 1107,
    "name": "SmartCare Tile Adhesive",
    "description": "Expertly fix natural stones, large ceramic on interior and exterior surfaces with this heavy duty adhesive.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 53.00",
    "properties": [
      "Superior Technology",
      "Weather and Chemical Resistance",
      "Flexibilty"
    ],
    "sizes": [20],
    "unit": "kg",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/smartcare-stone-heavy-tile-adhesive-asian-paints.png",
    "slug": "smartcare-tile-adhesive"
  },
  

  {
    "id": 1120,
    "name": "Putty Boost",
    "description": "Integral compound to enhance workability and performance of wall putty testagain.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 176.00",
    "properties": [
      "SELF CURING",
      "EXCELLENT ADHESION",
      "SMOOTH FINISH"
    ],
    "sizes": [1, 5, 20],
    "unit": "kg",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/smartcare-putty-boost-asian-paints.png",
    "slug": "putty-boost"
  },
  {
    "id": 1121,
    "name": "Crack Nil",
    "description": "A white cement based polymer modified powder material used for filling cracks in plastered surface.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 80.00",
    "properties": [
      "5 years warranty",
      "Crack bridging ability",
      "Top coat coverage increase up to 10%"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/smartcare-cracknil-asian-paints.png",
    "slug": "crack-nil"
  },
  {
    "id": 1122,
    "name": "SmartCare Block Joining Mortar",
    "description": "The perfect solution for fixing of AAC blocks, concrete blocks and fly ash bricks.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 26.00",
    "properties": [
      "12 Years Waterproofing Warranty",
      "Surface Temperature Reduction",
      "Anti-efflorescence"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/smartcare-block-joining-mortar-asian-paints.png",
    "slug": "smartcare-block-joining-mortar"
  },
  {
    "id": 1123,
    "name": "Ultra Block 2k",
    "description": "Two component acrylic polymer modified high performance coating system.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 197.00",
    "properties": [
      "Reduced Shrinkage",
      "Reduces Cracking",
      "Mortar Modifier"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "kg",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/smartcare-ultrablock2K-asian-paints.png",
    "slug": "ultra-block-2k"
  },
  
  {
    "id": 1125,
    "name": "Damp Proof Advanced",
    "description": "Give unmatched waterproofing and superior whiteness to your Terraces & Exterior walls. Its excellent water resistance property keeps your terrace leakage free.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 401.00",
    "properties": [
      "3 years Warranty",
      "Anti-Efflorescence",
      "Anti-carbonation"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "kg",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/DP-Advanced-Packshot.png",
    "slug": "damp-proof-advanced"
  },
  {
    "id": 1126,
    "name": "SmartCare Cemboost 200",
    "description": "A revolutionary waterproofing compound that waterproofs your walls from the inside test.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 127.00",
    "properties": [
      "Grainy Texture",
      "Ease of use",
      "Excellent Paintability"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/cemboost.png",
    "slug": "smartcare-cemboost-200"
  },
  {
    "id": 1127,
    "name": "SmartCare Vitalia Neo",
    "description": "An integral waterproofing compound that waterproofs the structure at the time of construction itself.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 131.00",
    "properties": [
      "Crack Filing",
      "High Flexibility",
      "Mechanical Strength"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/smartcare-vitalia-neo-asian-paints.png",
    "slug": "smartcare-vitalia-neo"
  },
  {
    "id": 1128,
    "name": "Tile Adhesive For Tile-on-tile Application",
    "description": "Replace your existing tiles with new ones the hassle-free way using the SmartCare Tile Adhesive.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 48.00",
    "properties": [
      "Easy Application",
      "Excellent Adhesion",
      "Ready-to-Use"
    ],
    "sizes": [1, 5, 20],
    "unit": "kg",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/smartcare-tile-on-tile-adhesive-asian-paints.png",
    "slug": "tile-adhesive-for-tile-on-tile-application"
  },
  {
    "id": 1129,
    "name": "SmartCare Waterproofing Putty",
    "description": "Waterproof Putty to protect your walls from dampness and provide long lasting beauty for your walls",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 54.00",
    "properties": [
      "Waterproofing",
      "High Performance",
      "Protection"
    ],
    "sizes": [1, 5, 20],
    "unit": "kg",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/smartcare-waterproofing-putty-asian-paints-new.png",
    "slug": "smartcare-waterproofing-putty"
  },
  {
    "id": 1130,
    "name": "SmartCare Ezy White Tile Adhesive",
    "description": "Confidently fix your marbles and white tiles in interior and exterior surfaces using this ready-to-mix, white adhesive.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 207.00",
    "properties": [
      "5 years waterproofing warranty",
      "Excellent Adhesion",
      "High Elongation"
    ],
    "sizes": [1, 5, 20],
    "unit": "kg",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/smartcare-ezy-white-tile-adhesive-asian-paints.png",
    "slug": "smartcare-ezy-white-tile-adhesive"
  },
  {
    "id": 1131,
    "name": "SmartCare Hydroloc Xtreme",
    "description": "Pre-putty waterproofing coating against dampness and efflorescence.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 464.00",
    "properties": [
      "Reduced Shrinkage",
      "Reduces Cracking",
      "Mortar Modifier"
    ],
    "sizes": [1, 4, 10],
    "sizePrices": {
      "1": 464,
      "4": 1678,
      "10": 4012
    },
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/Smartcare-Hydfroloc-Xtreme.png",
    "slug": "smartcare-hydroloc-xtreme"
  },
  {
    "id": 1132,
    "name": "SmartCare Damp Sheath Interior Primer Advanced",
    "description": "A specially formulated interior waterproofing primer to prevent surface dampness.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 270.00",
    "properties": [
      "3 years waterproofing warranty",
      "7X more water resistant",
      "Upto 15% increase in top coat coverage"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "kg",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/Damp-sheath-interior-advanced-packshot.png",
    "slug": "smartcare-damp-sheath-interior-advanced"
  },
  {
    "id": 1133,
    "name": "SmartCare Akrylmax",
    "description": "An easily paintable acrylic based joint filling sealant perfect for those cracks on doors, windows and switchboard.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 555.00",
    "properties": [
      "Water-resistant",
      "Anti-fungal",
      "Mold-resistant"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/smartcare-akrylmax-asian-paints.png",
    "slug": "smartcare-akrylmax"
  },
  {
    "id": 1134,
    "name": "Xtremoseal Neutral",
    "description": "One component odourless silicone sealant, designed for sealing and waterproofing gaps and joints in Metal, Glass, Wood, Masonry surfaces etc.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 1500.00",
    "properties": [
      "Waterproofing",
      "High Performance",
      "Protection"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/Xtremoseal-Neutral-packshott.png",
    "slug": "xtremoseal-neutral"
  },
  {
    "id": 1150,
    "name": "Marvelloplast S500",
    "description": "Asian Paints Marvelloplast Super 500 is an advanced gypsum plaster for levelling undulations on interior walls.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 18.00",
    "properties": [
      "5 years warranty",
      "Crack bridging ability",
      "Top coat coverage increase up to 10%"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "kg",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/marvelloplast-asian-paints.png",
    "slug": "marvelloplast-s500"
  },
  {
    "id": 1151,
    "name": "SmartCare Damp Sheath Interior Primer",
    "description": "A specially formulated interior waterproofing primer to prevent surface dampness.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 270.00",
    "properties": [
      "Strong Bonding Agent",
      "Reduces Cracking and Shrinkage",
      "Excellent mortar modifier"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "/assets/aistudio/smartcare_damp_sheath_interior_packshot_hd.webp",
    "slug": "smartcare-damp-sheath-interior"
  },
  {
    "id": 1152,
    "name": "SmartCare Roof Tapes",
    "description": "Made of advanced rubber with durable elasticity, this tape is perfect for waterproofing construction joints in buildings.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 932.00",
    "properties": [
      "Adhesion",
      "Flexibility",
      "Hybrid Technology"
    ],
    "sizes": [1],
    "unit": "pc",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/smartcare-roof-tapes-asian-paints.png",
    "slug": "smartcare-roof-tapes"
  },
  {
    "id": 1153,
    "name": "SmartCare Epoxy Triblock",
    "description": "Food grade certified waterproofing solutions for cementitious water tanks.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 679.00",
    "properties": [
      "Grainy Texture",
      "Ease of use",
      "Excellent Paintability"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "kg",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/smartcare-epoxy-triblock-asian-paints.png",
    "slug": "smartcare-epoxy-triblock"
  },
  {
    "id": 1154,
    "name": "SmartCare Hybrid Pu Sealant",
    "description": "An effective rubber-type seal for dynamic structural joints and cracks on interiors as well as exteriors surfaces.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 1047.00",
    "properties": [
      "Easy to remove stains",
      "Long lasting beauty of tiles"
    ],
    "sizes": [1],
    "unit": "pc",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/smartcare-pu-sealant-asian-paints.png",
    "slug": "smartcare-hybrid-pu-sealant"
  },
  {
    "id": 1155,
    "name": "SmartCare Tile Grout - Cement Based",
    "description": "Ensure zero leakages from tile joints in an affordable way with this economical solution.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 112.00",
    "properties": [
      "Water Impermeability",
      "Compressive Strength",
      "Workability"
    ],
    "sizes": [1, 5, 20],
    "unit": "kg",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/smartcare-tile-grout-cement-based-asian-paints.png",
    "slug": "smartcare-tile-grout-cement-based"
  },
  {
    "id": 1156,
    "name": "SmartCare Tile Grout - Epoxy Based",
    "description": "An exceptional epoxy-based tile grout with 26 shades that match the tiles at home.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 932.00",
    "properties": [
      "Water Resistance",
      "Effloroscence Resistant",
      "Vibrant White Whiteness"
    ],
    "sizes": [1, 5, 20],
    "unit": "kg",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/smartcare-tile-grout-epoxy-based-asian-paints.png",
    "slug": "smartcare-tile-grout-epoxy-based"
  },
  {
    "id": 1157,
    "name": "SmartCare White Multipurpose Tile Adhesive",
    "description": "Confidently fix your glass mosaic tiles in interior and exterior surfaces using this ready-to-mix, white adhesive.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 59.00",
    "properties": [
      "Water-resistant",
      "Anti-fungal",
      "Mold-resistant"
    ],
    "sizes": [1, 5, 20],
    "unit": "kg",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/asian-paints-smart-care-white-multipurpose-tile-adhesives-new.png",
    "slug": "smartcare-white-multipurpose-tile-adhesive"
  },
  {
    "id": 1158,
    "name": "Tile Bonder",
    "description": "A free-flowing powder which can be used as an additive for cement paste for enhancing its workability and notch-ability for machan or leveling bed application.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 67.00",
    "properties": [
      "Improves compressive strength of cement tile grout",
      "Gives a glossy finish to the grout",
      "Enhances water resistance of cement tile grout"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "kg",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/tile-bonder.webp",
    "slug": "tile-bonder"
  },
  {
    "id": 1159,
    "name": "SmartCare Crack Seal Advanced",
    "description": "A smart solution to fix cracks on exterior and interior surfaces. Its innovative crack bridging ability ensures those do not reoccur anytime soon.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 730.00",
    "properties": [
      "Water-resistant",
      "Anti-fungal",
      "Non-corrosive"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "kg",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/advance_crack_seal.png",
    "slug": "smartcare-crack-seal-advanced"
  },
  {
    "id": 1160,
    "name": "Epoxy Tile Grout 2 Component  Ready Shades",
    "description": "A two-component epoxy resin-based ready shades grout specifically designed for application in ceramic tiles, vitrified tiles and stone joints where a hygienic and sterile condition is required.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ NaN",
    "properties": [
      "Water-resistant",
      "UV resistant",
      "Anti-fungal"
    ],
    "sizes": [1, 5, 20],
    "unit": "kg",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/tile-grout-2K.webp",
    "slug": "epoxy-tile-grout-2-component-ready-shades"
  },
  {
    "id": 1161,
    "name": "Akrylmax Prime",
    "description": "An easily paintable acrylic based joint filling sealant perfect for those cracks on doors, windows and switchboard.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 614.00",
    "properties": [
      "Upto 25 years Warranty",
      "Surface Heat Reduction",
      "Superior Crack Bridging"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/Akrylmax-prime-packshott.png",
    "slug": "akrylmax-prime"
  },
  {
    "id": 1162,
    "name": "SmartCare Damp Proof Xtreme",
    "description": "Waterproofing coating for terraces and exterior walls",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 460.00",
    "properties": [
      "5 years warranty",
      "Crack bridging ability",
      "Top coat coverage increase up to 10%"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/SC-dampproof-xtreme-new.png",
    "slug": "smartcare-damp-proof-xtreme"
  },
  {
    "id": 1163,
    "name": "Damp Proof Play",
    "description": "A single component elastomeric liquid with waterproofing properties for decorative terrace application on a horizontal surface",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 605.00",
    "properties": [
      "3 years Warranty",
      "Anti-Efflorescence",
      "Anti-carbonation"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/dampproofplay-resized-new.png",
    "slug": "damp-proof-play"
  },
  {
    "id": 1164,
    "name": "SmartCare Repairmax 200",
    "description": "Strengthen your floors, beams and other cement surfaces using this high-performance binder. Additionally, it can waterproof toilets, bathrooms and small terraces.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 242.00",
    "properties": [
      "5 years warranty",
      "Crack bridging ability",
      "Top coat coverage increase up to 10%"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "kg",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/repairmax.png",
    "slug": "smartcare-repairmax-200"
  },
  {
    "id": 1165,
    "name": "SmartCare Crack Seal",
    "description": "A smart solution to fix cracks on exterior and interior surfaces. Its innovative crack bridging ability ensures those do not reoccur anytime soon.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 1092.00",
    "properties": [
      "Upto 12 years Warranty",
      "Surface Heat Reduction",
      "Superior Technology"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "kg",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/smartcare-crack-seal-asian-paints.png",
    "slug": "smartcare-crack-seal"
  },
  {
    "id": 1166,
    "name": "SmartCare Repair Polymer",
    "description": "Strengthen your floors, beams and other cement surfaces using this high-performance binder. Additionally, it can waterproof toilets, bathrooms and small terraces.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 265.00",
    "properties": [
      "Easy application",
      "Excellent Adhesion",
      "Ready to use"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "kg",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/smartcare-repair-polymer-asian-paints.png",
    "slug": "smartcare-repair-polymer"
  },
  {
    "id": 1167,
    "name": "SmartCare Tile Grout - Epoxy Based 3k",
    "description": "An exceptional epoxy-based tile grout with 10 shades that match the tiles at home.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 2182.00",
    "properties": [
      "3 years Warranty",
      "Anti-Efflorescence",
      "Anti-carbonation"
    ],
    "sizes": [1, 5, 20],
    "unit": "kg",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/smartcare-tile-grout-epoxy-3k-asian-paints.png",
    "slug": "smartcare-tile-grout-epoxy-based-3k"
  },
  {
    "id": 1168,
    "name": "Xtremoseal Gp",
    "description": "One component silicone sealant, designed for sealing and waterproofing gaps and joints in Metal, Glass, Wood, Masonry surfaces etc.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 1357.00",
    "properties": [
      "Water-resistant",
      "Anti-fungal",
      "Non-corrosive"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/XTREMOSEAL-GP-packshott.png",
    "slug": "xtremoseal-gp"
  },
  {
    "id": 1169,
    "name": "SmartCare Tile Cleaner",
    "description": "A high quality active cleaner for daily maintenance of tiles, bath tubs, wash basins and common cementitious tile grout stains.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 205.00",
    "properties": [
      "Enhances the notching ability of the cement mixture",
      "Improves workability of the cement",
      "Provides excellent slag resistance"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/smartcare-tile-cleaner-asian-paints.png",
    "slug": "smartcare-tile-cleaner"
  },
  {
    "id": 1170,
    "name": "Tile Adhesive For Normal Application",
    "description": "A sturdy cement tile adhesive that extends the life of tiled floors and walls of bathrooms, interiors as well as exteriors.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 28.00",
    "properties": [
      "Long life",
      "Water Resistance",
      "Chemical Resistance"
    ],
    "sizes": [1, 5, 20],
    "unit": "kg",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/smartcare-tile-adhesive-normal-application-asian-paints.png",
    "slug": "tile-adhesive-for-normal-application"
  },

  
  {
    "id": 1181,
    "name": "WoodTech Insignia",
    "description": "A polyurethane based texture coating, which offers excellent aesthetic and smooth finish for interior décor.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Wood Finishes",
    "price": "₹ 3409.00",
    "properties": [
      "High customisation",
      "Smooth finish",
      "450+ shades"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/woodtech-insignia-asian-paints.png",
    "slug": "woodtech-insignia"
  },
  {
    "id": 1182,
    "name": "WoodTech Insignia- Classic Series",
    "description": "A polyurethane based texture coating, which offers excellent aesthetic and smooth finish Effects for interior décor.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Wood Finishes",
    "price": "₹ 4658.00",
    "properties": [
      "High customisation",
      "Smooth finish",
      "1600+ shades"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/Woodtech-Insignia-packshot.png",
    "slug": "woodtech-insignia-classic-series"
  },
  {
    "id": 1183,
    "name": "WoodTech Polyester Gold",
    "description": "A paraffined based clear coating, which offers best in class Gloss, excellent hardness and long lasting finish to wooden furniture",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Wood Finishes",
    "price": "₹ 1098.00",
    "properties": [
      "Mirror like Finish",
      "Excellent Hardness",
      "Durability"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/woodtech-polyester-gold-asian-paints-new.png",
    "slug": "woodtech-polyester-gold"
  },
  {
    "id": 1184,
    "name": "WoodTech Epoxy Insulator Neo",
    "description": "Base coat which acts as a barrier to prevent oil from wood from damaging the coating",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Wood Finishes",
    "price": "₹ 1133.00",
    "properties": [
      "Universal undercoat",
      "Polyester Compatible",
      "Prevents damage from oil"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/Woodtech-Epoxy-Insulator-Neo.png",
    "slug": "woodtech-epoxy-insulator-neo"
  },
  {
    "id": 1185,
    "name": "WoodTech Insignia- Chrome Series",
    "description": "WoodTech Insignia Chrome series is acrylic Based super fine special effect paint, which transforms wooden furniture into luxurious & unique masterpiece.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Wood Finishes",
    "price": "₹ 6999.00",
    "properties": [
      "High customisation",
      "Smooth finish",
      "4 shades"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/Woodtech-Insignia-Chrome.png",
    "slug": "woodtech-insignia-chrome-series"
  },
  {
    "id": 1186,
    "name": "WoodTech Polyester Vfm",
    "description": "Paraffin based wood coating that brings unparalleled glossy surface finish",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Wood Finishes",
    "price": "₹ 676.00",
    "properties": [
      "High Film strength",
      "Water like clarity",
      "High Gloss"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/Woodtech-Polyester-UL-Wood-Coating.png",
    "slug": "woodtech-polyester-vfm"
  },
  {
    "id": 1187,
    "name": "WoodTech Emporio Acrylic Pu",
    "description": "An acrylic based clear coating, which offers best in class, long lasting non-yellowing water white clear film.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Wood Finishes",
    "price": "₹ 1781.00",
    "properties": [
      "Solvent based",
      "Excellent long-lasting durability",
      "Non-yellowing"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/woodtech-emporio-pu-asian-paints.png",
    "slug": "woodtech-emporio-acrylic-pu"
  },
  {
    "id": 1188,
    "name": "WoodTech Insignia- Metallics Series",
    "description": "Asian Paints WoodTech Insignia Metallic series is acrylic Based fine metallic special effect paint, which transforms wooden furniture into luxurious & unique masterpiece.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Wood Finishes",
    "price": "₹ 3699.00",
    "properties": [
      "High customisation",
      "Smooth finish",
      "8 shades"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/Woodtech-Insignia-Metallic.png",
    "slug": "woodtech-insignia-metallics-series"
  },
  {
    "id": 1189,
    "name": "WoodTech Emporio Regal Pu Clear",
    "description": "An acrylic based clear coating, which offers excellent weather resistance, light-fastness and UV protection",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Wood Finishes",
    "price": "₹ 1018.00",
    "properties": [
      "Superior Stain Resistance",
      "Superior Water Resistance",
      "Superior Scratch Resistance"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/woodtech-emporio-regal-asian-paints.png",
    "slug": "woodtech-emporio-regal-pu-clear"
  },
  {
    "id": 1190,
    "name": "WoodTech River Resin",
    "description": "WoodTech Resin River is an epoxy based clear coating, which offers long lasting gloss, excellent film hardness and UV protection",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Wood Finishes",
    "price": "₹ 1250.00",
    "properties": [
      "High customisation",
      "Smooth finish",
      "10+ shades"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/Woodtech-Resin-River.png",
    "slug": "woodtech-river-resin"
  },
  {
    "id": 1191,
    "name": "WoodTech Emporio Regal Pu White",
    "description": "An acrylic based clear coating, which offers excellent weather resistance, light-fastness and UV protection",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Wood Finishes",
    "price": "₹ 1498.00",
    "properties": [
      "Superior Stain Resistance",
      "Superior Water Resistance",
      "Superior Scratch Resistance"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/woodtech-emporio-regal-asian-paints.png",
    "slug": "woodtech-emporio-regal-pu-white"
  },
  {
    "id": 1192,
    "name": "WoodTech Pu Palette Metal - Metallics",
    "description": "2500+ Shades | Anti corrosionproperties  | Anti yellowing | All weather resistance",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Wood Finishes",
    "price": "₹ 1262.00",
    "properties": [
      "Anti Corrosion",
      "All Weather resistant",
      "for Exteriors &amp; Interiors"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/Woodtech-PU-Palette-Metal.png",
    "slug": "woodtech-pu-palette-metal-metallics"
  },
  {
    "id": 1193,
    "name": "WoodTech Emporio Gold Pu Clear",
    "description": "A two-pack polyurethane clear coating, which offers excellent weather resistance, fungal resistance and UV protection",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Wood Finishes",
    "price": "₹ 1042.00",
    "properties": [
      "Superior Durability",
      "Fungal Resistance",
      "High Cross Linking Density"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/woodtech-emporio-gold-asian-paints.png",
    "slug": "woodtech-emporio-gold-pu-clear"
  },
  {
    "id": 1194,
    "name": "WoodTech Pu Palette - Interior Satin",
    "description": "3500+ Shades | Anti yellowing | Satin & glossy variants",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Wood Finishes",
    "price": "₹ 1238.00",
    "properties": [
      "3500 + Shades",
      "Anti - yellwoing",
      "Anti - scratch"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/Woodtech-PU-Palette.png",
    "slug": "woodtech-pu-palette-interior-satin"
  },
  {
    "id": 1195,
    "name": "WoodTech Emporio Gold Pu White",
    "description": "A two-pack polyurethane clear coating, which offers excellent weather resistance, fungal resistance and UV protection",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Wood Finishes",
    "price": "₹ 1533.00",
    "properties": [
      "Superior Durability",
      "Fungal Resistance",
      "High Cross Linking Density"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/woodtech-emporio-gold-asian-paints.png",
    "slug": "woodtech-emporio-gold-pu-white"
  },
  {
    "id": 1196,
    "name": "WoodTech Emporio Pu Palette",
    "description": "An acrylic based opaque coating, which offers excellent stain resistance, better hardness and long-lasting durability.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Wood Finishes",
    "price": "₹ 1748.00",
    "properties": [
      "Stain Resistance",
      "High durability",
      "Quick Drying"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/woodtech-emporio-pu-palette-asian-paints.png",
    "slug": "woodtech-emporio-pu-palette"
  },
  {
    "id": 1197,
    "name": "WoodTech Emporio Pu Clear",
    "description": "An acrylic based clear coating, which offers excellent weather resistance, light-fastness and UV protection.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Wood Finishes",
    "price": "₹ 1919.00",
    "properties": [
      "Weather resistance",
      "Light fastness",
      "UV protection"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/woodtech-emporio-pu-asian-paints-old.png",
    "slug": "woodtech-emporio-pu-clear"
  },
  {
    "id": 1198,
    "name": "WoodTech Emporio Pu White",
    "description": "An acrylic based opaque coating, which offers excellent stain resistance, better hardness and long-lasting durability.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Wood Finishes",
    "price": "₹ 1815.00",
    "properties": [
      "Weather resistance",
      "Light fastness",
      "UV protection"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/woodtech-emporio-pu-asian-paints.png",
    "slug": "woodtech-emporio-pu-white"
  },
  {
    "id": 1199,
    "name": "WoodTech Emporio Pu Black",
    "description": "An acrylic based opaque coating, which offers excellent stain resistance, better hardness and long-lasting durability.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Wood Finishes",
    "price": "₹ 2035.00",
    "properties": [
      "Weather resistance",
      "Light fastness",
      "UV protection"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/woodtech-emporio-pu-asian-paints-old.png",
    "slug": "woodtech-emporio-pu-black"
  },
  {
    "id": 1200,
    "name": "WoodTech Pu Palette Interior",
    "description": "An acrylic based opaque coating, which offers excellent stain resistance, better hardness and long-lasting durability.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Wood Finishes",
    "price": "₹ 1199.00",
    "properties": [
      "650+ Shades",
      "Resists Cracking",
      "Superior Resistance"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/woodtech-pu-palette-interiors-asian-paints.png",
    "slug": "woodtech-pu-palette-interior"
  },
  {
    "id": 1201,
    "name": "WoodTech Pu Palette Exterior",
    "description": "An acrylic based clear coating, which offers excellent weather resistance, light-fastness and UV protection.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Wood Finishes",
    "price": "₹ 1402.00",
    "properties": [
      "650+ Shades",
      "Exterior Durability",
      "Superior Resistance"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/woodtech-pu-palette-exteriors-asian-paints.png",
    "slug": "woodtech-pu-palette-exterior"
  },
  {
    "id": 1202,
    "name": "WoodTech Pu Palette Metallic",
    "description": "An acrylic based opaque coating, which offers excellent stain resistance, better hardness and long-lasting durability.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Wood Finishes",
    "price": "₹ 1899.00",
    "properties": [
      "Stain Resistance",
      "High durability",
      "Quick Drying"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/woodtech-wood-stain-for-interiors-asian-paints.png",
    "slug": "woodtech-pu-palette-metallic"
  },
  {
    "id": 1203,
    "name": "WoodTech Aquadur Pu Interior Matt",
    "description": "A low smell and healthsafe (low VOC) water based polyurethane clear coating, which offers smooth finish and good hardness.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Wood Finishes",
    "price": "₹ 1644.00",
    "properties": [
      "Low Smell",
      "Health safe",
      "Child safe"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "kg",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/woodtech-aquadur-pu-interior-asian-paints.png",
    "slug": "woodtech-aquadur-pu-interior-matt"
  },
  {
    "id": 1204,
    "name": "WoodTech Aquadur Pu Interior Gloss",
    "description": "A low smell and healthsafe (low VOC) water based polyurethane clear coating, which offers smooth finish and good hardness.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Wood Finishes",
    "price": "₹ 1644.00",
    "properties": [
      "Low Smell",
      "Health safe",
      "Child safe"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "kg",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/woodtech-aquadur-pu-interior-asian-paints.png",
    "slug": "woodtech-aquadur-pu-interior-gloss"
  },
  {
    "id": 1205,
    "name": "WoodTech Aquadur Pu Exterior Matt",
    "description": "A low smell and healthsafe (low VOC) water based polyurethane clear coating, which offers smooth finish and good hardness.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Wood Finishes",
    "price": "₹ 1705.00",
    "properties": [
      "Low Smell",
      "Health safe",
      "Child safe"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "kg",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/woodtech-aquadur-pu-exterior-asian-paints.png",
    "slug": "woodtech-aquadur-pu-exterior-matt"
  },
  {
    "id": 1206,
    "name": "WoodTech Aquadur Pu Exterior Gloss",
    "description": "A low smell and healthsafe (low VOC) water based polyurethane clear coating, which offers smooth finish and good hardness.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Wood Finishes",
    "price": "₹ 1705.00",
    "properties": [
      "Low Smell",
      "Health safe",
      "Child safe"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "kg",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/woodtech-aquadur-pu-exterior-asian-paints.png",
    "slug": "woodtech-aquadur-pu-exterior-gloss"
  },
  {
    "id": 1207,
    "name": "WoodTech Aquadur 2k Pu For Interior",
    "description": "A low smell and healthsafe (low VOC) water based polyurethane clear coating, which offers smooth finish and good hardness.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Wood Finishes",
    "price": "₹ 1962.00",
    "properties": [
      "Smooth finish",
      "Good hardness",
      "Virtually odourless"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "kg",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/woodtech-aquadur-2k-pu-for-interior-asian-paints.png",
    "slug": "woodtech-aquadur-2k-pu-for-interior"
  },
  {
    "id": 1208,
    "name": "WoodTech Aquadur 2k Pu Parquet",
    "description": "A low smell and healthsafe (low VOC) water based Polyurethane clear coating for interior flooring, which offers smooth finish, hardness and excellent abrasion resistance",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Wood Finishes",
    "price": "₹ 4079.00",
    "properties": [
      "Easy application",
      "Low VOC Odour",
      "Quick dying"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "kg",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/woodtech-aquadur-2k-pu-parquet-asian-paints.png",
    "slug": "woodtech-aquadur-2k-pu-parquet"
  },
  {
    "id": 1209,
    "name": "WoodTech Pu Luxury Wood Finish For Interior",
    "description": "An acrylic based clear coating, which offers excellent stain resistance, better hardness and long-lasting durability.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Wood Finishes",
    "price": "₹ 1022.00",
    "properties": [
      "Solvent finish",
      "High Durability",
      "Stain resistance"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/woodtech-pu-luxury-wood-finish-for-interior-asian-paints.png",
    "slug": "woodtech-pu-luxury-wood-finish-for-interior"
  },
  {
    "id": 1210,
    "name": "WoodTech Pu Luxury Wood Finish For Exterior",
    "description": "An acrylic based clear coating, which offers excellent weather resistance, light-fastness and UV protection.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Wood Finishes",
    "price": "₹ 1135.00",
    "properties": [
      "High Durability",
      "Stain resistance",
      "Weather resistance"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/woodtech-pu-luxury-wood-finish-for-exterior-asian-paints.png",
    "slug": "woodtech-pu-luxury-wood-finish-for-exterior"
  },
  {
    "id": 1211,
    "name": "WoodTech Epoxy Insulator",
    "description": "A universal undercoat that protects all kind of wood coatings from impurities and resins present in wood & veneers.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Wood Finishes",
    "price": "₹ 1385.00",
    "properties": [
      "Universal undercoat",
      "For all kinds of wood",
      "Can be used in exterior"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/woodtech-epoxy-insulator-asian-paints.png",
    "slug": "woodtech-epoxy-insulator"
  },
  {
    "id": 1212,
    "name": "WoodTech Wood Stains Interior",
    "description": "A solvent based dye, which offers excellent transparent shades, better durability and uniform finish.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Wood Finishes",
    "price": "₹ 527.00",
    "properties": [
      "Transparent shades",
      "Uniform finish",
      "Better durability"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/woodtech-wood-stain-for-interiors-asian-paints.png",
    "slug": "woodtech-wood-stains-interior"
  },
  {
    "id": 1213,
    "name": "WoodTech Ingenio Pu",
    "description": "Asian Paints WoodTech Ingenio PU is 2K acrylic based polyurethane clear coating which offers excellent weather resistance, light fastness, and UV protection.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Wood Finishes",
    "price": "₹ 1159.00",
    "properties": [
      "Quick Drying Time",
      "Superior Durability",
      "German Technology"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/woodtech-ingenio-packshot-asain-paints.png",
    "slug": "woodtech-ingenio-pu"
  },
  {
    "id": 1214,
    "name": "WoodTech Nc Sanding Sealer",
    "description": "High performance Nitro Cellulose based sealer",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Wood Finishes",
    "price": "₹ 385.00",
    "properties": [
      "Quick Drying Time",
      "Superior Durability",
      "German Technology"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/woodtech-sanding-sealer-packshot-asian-paints.png",
    "slug": "woodtech-nc-sanding-sealer"
  },
  {
    "id": 1215,
    "name": "WoodTech Filler",
    "description": "Universal undercoat for dent/grain filling",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Wood Finishes",
    "price": "₹ 451.00",
    "properties": [
      "Quick Drying Time",
      "Superior Durability",
      "German Technology"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "kg",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/woodtech-filler-packshot-asian-paints.png",
    "slug": "woodtech-filler"
  },
  {
    "id": 1216,
    "name": "WoodTech Wood Stains Exterior",
    "description": "A water based pigmented dies, which offers excellent shades, better durability and uniform finish.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Wood Finishes",
    "price": "₹ 920.00",
    "properties": [
      "Easy Application",
      "Durable",
      "Low VOC &amp; Odour"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/woodtech-wood-stains-for-exterior-asian-paints-.png",
    "slug": "woodtech-wood-stains-exterior"
  },
  {
    "id": 1217,
    "name": "WoodTech Melamyne Gold Clear",
    "description": "Clear, acid-cured coating with smooth finish and high hardness. Non-yellowing formula preserves furniture’s natural beauty for long-lasting clarity.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Wood Finishes",
    "price": "₹ 555.00",
    "properties": [
      "Good Hardness",
      "Value for Money",
      "Non Yellowing"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/WT-Melamyne-Gold.png",
    "slug": "woodtech-melamyne-gold-clear"
  },
  {
    "id": 1218,
    "name": "WoodTech Melamyne",
    "description": "Solvent-based, acid-cured clear coat with smooth finish and good hardness—ideal for enhancing and protecting interior wood surfaces.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Wood Finishes",
    "price": "₹ 483.00",
    "properties": [
      "Good Hardness",
      "Value for Money",
      "Reliable"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/WT-Melamyne-Wood.png",
    "slug": "woodtech-melamyne"
  },
  {
    "id": 1219,
    "name": "WoodTech Touchwood Interior & Exterior 1kpu",
    "description": "Single component Polyurethane modified clear coating, which offers good smooth finish for both Interior & Exterior wooden surface.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Wood Finishes",
    "price": "₹ 488.00",
    "properties": [
      "Smooth Finish",
      "Interior &amp; Exterior",
      "Good Gloss"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/woodtech-touchwood-packshot-asian-paints.png",
    "slug": "woodtech-touchwood-interior-exterior-1kpu"
  },
  {
    "id": 1220,
    "name": "WoodTech Touchwood 1kpu Interior Shades",
    "description": "Single component Polyurethane modified clear coating, which offers good smooth finish in different shades",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Wood Finishes",
    "price": "₹ 434.00",
    "properties": [
      "Smooth Finish",
      "Interior &amp; Exterior",
      "Good Gloss"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/woodtech-1K-PU-shades-for-interior-packshot-asian-paints.png",
    "slug": "woodtech-touchwood-1kpu-interior-shades"
  },
  {
    "id": 1221,
    "name": "WoodTech Termishield",
    "description": "A herbal oil based clear additive, which offers excellent protection from termites and borers.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Wood Finishes",
    "price": "₹ 460.00",
    "properties": [
      "Anti Termite Solution",
      "Herbal Product"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/woodtech-termishield-asian-paints.png",
    "slug": "woodtech-termishield"
  },

  {
    "id": 1250,
    "name": "SmartCare High Performance Red Oxide Metal Primer",
    "description": "Choose this easy to use primer for all metal surfaces. It doesn't require any dilution and offers superior rust protection.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Primers",
    "price": "₹ 300.00",
    "properties": [
      "Supreme rust protection",
      "Ready to use primer",
      "Excellent adhesion property"
    ],
    "sizes": [1, 4, 20],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/metals-high-performance-redoxide-metal-primer-asian-paints.png",
    "slug": "smartcare-high-performance-red-oxide-metal-primer"
  },
  {
    "id": 1251,
    "name": "Decoprime Premium Metal Primer",
    "description": "Serves as a good quality metal primer due to its corrosion resistance ability. This easy to apply primer is ideal for household use.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Primers",
    "price": "₹ 300.00",
    "properties": [
      "Good corrosion resistance",
      "Good adherent coating",
      "Saves money in long run"
    ],
    "sizes": [1, 4, 20],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/metals-decoprime-premium-metal-primer-asian-paints.png",
    "slug": "decoprime-premium-metal-primer"
  },
  {
    "id": 1252,
    "name": "Apcolite Premium Gloss Enamel",
    "description": "Get that shiny new look on metal surfaces by using this enamel. Its tough film is highly resistant to household stains.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Synthetic Enamels",
    "price": "₹ 300.00",
    "properties": [
      "High Coverage",
      "Superior Hiding",
      "Stain Guard"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/metals-apcolite-premium-gloss-enamel-asian-paints.png",
    "slug": "apcolite-premium-gloss-enamel"
  },
  {
    "id": 1253,
    "name": "Apcolite Rustshield Pu Enamel",
    "description": "An Anti – Rust PU Enamel with quick drying capabilities and 4 years Rust protection warranty.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Synthetic Enamels",
    "price": "₹ 173.00",
    "properties": [
      "No Primer Required",
      "Quick Drying",
      "4 Years Warranty"
    ],
    "sizes": [0.5, 1, 4, 20],
    "sizePrices": {
      "0.5": 173,
      "1": 316,
      "4": 1234,
      "20": 5842
    },
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/Apcolite_RustShield-packshot.png",
    "slug": "apcolite-rustshield-pu-enamel"
  },
  {
    "id": 1254,
    "name": "Apcolite Advanced Pu Enamel",
    "description": "Excellent finish and long lasting gloss for doors and windows which makes them look timeless. With its non yellowing property, shades look vibrant for a long.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Synthetic Enamels",
    "price": "₹ 300.00",
    "properties": [
      "Enamel",
      "High gloss",
      "Non-yellowing"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/Apcolite-advanced-PU-Enamel.png",
    "slug": "apcolite-advanced-pu-enamel"
  },
  {
    "id": 1255,
    "name": "Apcolite Premium Satin Enamel",
    "description": "A paint that is rich and sophisticated, yet a dependable solution that provides stain resistance and satin smooth finish.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Synthetic Enamels",
    "price": "₹ 300.00",
    "properties": [
      "Soft Sheen Finish",
      "Anti Fungal Shield",
      "2 Years Warranty"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/metals-apcolite-premium-satin-enamel-asian-paints.png",
    "slug": "apcolite-premium-satin-enamel"
  },
  {
    "id": 1256,
    "name": "Apcolite Advanced 2-pack Epoxy Finish",
    "description": "It provides ultimate rust protection and corrosion resistance for metal surfaces exposed to atmospheric land and marine conditions.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Synthetic Enamels",
    "price": "₹ 300.00",
    "properties": [
      "Rust Protection",
      "Water &amp; Mild Chemical Resistance",
      "5 Years Warranty"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/metals-apcolite-2pack-epoxy-finish-asian-paints.png",
    "slug": "apcolite-advanced-2-pack-epoxy-finish"
  },
  {
    "id": 1257,
    "name": "Tractor Sparc Enamel",
    "description": "A product that imparts a long lasting glossy finish to wood, metal and masonry surfaces. Tractor Sparc Enamel gives you a durable finish at an economical price",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Synthetic Enamels",
    "price": "₹ 300.00",
    "properties": [
      "Glossy Finish",
      "Long Lasting",
      "Economical"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/pis-sheets/AP-Tractor-Sparc-Enamel-Packaging.png",
    "slug": "tractor-sparc-enamel"
  },
  {
    "id": 1258,
    "name": "Tractor Enamel",
    "description": "An economical choice for your household, this enamel can be used on multiple surfaces - be it wood, metal or masonry surfaces.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Synthetic Enamels",
    "price": "₹ 300.00",
    "properties": [
      "Glossy Finish",
      "Affordable",
      "Durable"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/metals-tractor-enamel-asian-paints.png",
    "slug": "tractor-enamel"
  },
  {
    "id": 1259,
    "name": "Apcolite Insect Shield Enamel",
    "description": "Now Hidden corners of your home won’t hide insects anymore. Make your home insect free with Apcolite Insectshield Enamel.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Synthetic Enamels",
    "price": "₹ 300.00",
    "properties": [
      "Long term protection against insects",
      "800+ shades",
      "Effective against cockroaches"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/Apcolite-Insect-Shield-Updated-packshot.png",
    "slug": "apcolite-insect-shield-enamel"
  },
  {
    "id": 1260,
    "name": "Apcolite Suprema Premium Gloss Enamel",
    "description": "Serving as a protective armour around the painted surface, this enamel imparts a shiny new look to multiple surfaces",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Synthetic Enamels",
    "price": "₹ 300.00",
    "properties": [
      "IS 2933 Certified",
      "Extremely tough and durable",
      "High resistance to stains"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/apcolite-suprema.png",
    "slug": "apcolite-suprema-premium-gloss-enamel"
  },
  {
    "id": 1261,
    "name": "Suprema Advanced Premium Gloss Enamel",
    "description": "A topcoat paint which is highly washable and provides superior resistance to household stains",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Synthetic Enamels",
    "price": "₹ 300.00",
    "properties": [
      "IS 2932 Certified",
      "High Gloss Finish",
      "Faster Drying Time"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/pis-sheets/Apcolite_Suprema_Advanced_20Ltr.png",
    "slug": "suprema-advanced-premium-gloss-enamel"
  },
  {
    "id": 1262,
    "name": "3 Mangoes Black Board Paint",
    "description": "A paint which exhibits good flow and levelling performance offering superior resistance to slippage of chalk during writing.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Synthetic Enamels",
    "price": "₹ 300.00",
    "properties": [
      "Suitable for use as Black Board",
      "Good flow and superior leveling"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/mangoes-blackboard-paint.png",
    "slug": "3-mangoes-black-board-paint"
  },
  {
    "id": 1263,
    "name": "Apcolite Aluminium Paint",
    "description": "Excellent durability, high corrosion resistance and brilliant lustre finish are the attributes which best define Apco Aluminium Paint",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Synthetic Enamels",
    "price": "₹ 300.00",
    "properties": [
      "Excellent durability",
      "Corrosion Resistance",
      "Fast Drying"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/apcolite-aluminium-paint.png",
    "slug": "apcolite-aluminium-paint"
  },
  {
    "id": 1264,
    "name": "3 Mangoes Aluminium Paint",
    "description": "A paint which is fast drying and has excellent adhesion when applied on steel structures, wagons, oil tanks and ferrous metal substrates",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Synthetic Enamels",
    "price": "₹ 300.00",
    "properties": [
      "Brilliant Lustre Finish",
      "Corrosion Resistance",
      "High Coverage"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/mangoes-aluminium-paint.png",
    "slug": "3-mangoes-aluminium-paint"
  },
  {
    "id": 1265,
    "name": "Apcolite Clear Synthetic Varnish",
    "description": "Recommended as a finishing varnish for interior wood applications, this product can also be mixed with synthetic enamels for gloss enhancement",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Wood Finishes",
    "price": "₹ 300.00",
    "properties": [
      "Gloss Retention",
      "Finishing varnish for wood",
      "Good durability"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/clear-synthtic-varnish.png",
    "slug": "apcolite-clear-synthetic-varnish"
  },
  {
    "id": 9011,
    "name": "Royale Wall Base Coat Interior Primer",
    "description": "Create the perfect base coat that primes for a smooth finish, better paint adhesion, and added moisture protection.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Primers",
    "price": "₹ 150.00",
    "properties": [
      "Special acrylic binders",
      "Adhesion",
      "Whiteness and smoothness"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/interior-walls-undercoats-royale-wall-basecoat-asian-paints.png",
    "slug": "royale-wall-base-coat"
  },
  {
    "id": 9012,
    "name": "TruCare Interior Wall Primer - Water thinnable",
    "description": "A true hero product when it comes to water-based wall finishes. It proves to be an effective primer for luxury finishes of top coats.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Primers",
    "price": "₹ 150.00",
    "properties": [
      "SUPERIOR WHITENESS",
      "ALKALI RESISTANCE",
      "MOISTURE RESISTANCE"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/0360.png",
    "slug": "trucare-interior-wall-primer-water-thinnable"
  },
  {
    "id": 9013,
    "name": "TruCare Interior Wall Primer - Solvent Thinnable",
    "description": "Let your walls stand out! All you need for an everlasting paint is aprimer with good sealing properties.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Primers",
    "price": "₹ 150.00",
    "properties": [
      "OPACITY AND WHITENESS",
      "ALKALI RESISTANCE",
      "GOOD SEALING PROPERTIES"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/0359_undercoats.png",
    "slug": "trucare-interior-wall-primer-solvent-thinnable"
  },
  {
    "id": 9014,
    "name": "TruCare Sparc Ultraa Interior Primer- Water Thinnable",
    "description": "Upgraded performance with great whiteness and topcoat adhesion for a wonderful wall with a superior finish",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Primers",
    "price": "₹ 150.00",
    "properties": [
      "BETTER OPACITY AND WHITENESS",
      "BETTER TOPCOAT ADHESION",
      "ECONIMICAL PRICE POINT"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/TRUCARE_SPARC-ULTRAA-INTERIOR.png",
    "slug": "trucare-sparc-ultraa-interior-primer-water-thinnable"
  },
  {
    "id": 9015,
    "name": "TruCare Sparc Interior Primer-water Thinnable",
    "description": "Provides good whiteness, a smooth surface and great adhesion to the topcoat for smooth interior walls",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Primers",
    "price": "₹ 150.00",
    "properties": [
      "OPACITY AND WHITENESS",
      "BETTER TOPCOAT ADHESION",
      "ECONOMICAL PRICE POINT"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/sparc_interior.png",
    "slug": "trucare-sparc-interior-primer-water-thinnable"
  },
  {
    "id": 9016,
    "name": "SmartCare Terrace Tile Primer",
    "description": "Lock in durability with our eco-friendly primer that waterproofs terrace tiles and keeps them strong for the long haul.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Primers",
    "price": "₹ 526.00",
    "properties": [
      "Adhesion",
      "Flexibility",
      "Hybrid Technology"
    ],
    "sizes": [1, 5],
    "sizePrices": {
      "1": 526,
      "5": 2499
    },
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/smartcare-terrace-tile-primer-asian-paints.png",
    "slug": "smartcare-terrace-tile-primer"
  },
  {
    "id": 9017,
    "name": "SmartCare Primero Exterior Primer",
    "description": "Make your paint job last with our water-based primer that adds extra durability and moisture resistance to your exterior walls.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Primers",
    "price": "₹ 248.00",
    "properties": [
      "Applicable on multiple surfaces",
      "Excellent sealing property",
      "Higher top coat coverage"
    ],
    "sizes": [1, 4, 20],
    "sizePrices": {
      "1": 248,
      "4": 927,
      "20": 4110
    },
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/exterior-walls-smartcare-primero-advanced-asian-paints.png",
    "slug": "smartcare-primero"
  },
  {
    "id": 9018,
    "name": "TruCare Exterior Wall Primer",
    "description": "Prime your walls the right way with our water-based primer that locks in paint better and gives your exterior walls a smooth, even base.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Primers",
    "price": "₹ 150.00",
    "properties": [
      "Opacity and whiteness",
      "Better topcoat adhesio",
      "Resists peeling"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/exterior-walls-trucare-exterior-wall-primer-advanced-asian-paints.png",
    "slug": "trucare-exterior-wall-primer"
  },
  {
    "id": 9019,
    "name": "TruCare Exterior Wall Primer Advanced",
    "description": "The perfect balance between whiteness, surface adhesion and topcoat finish to enusre all round satistaction with the surface finish",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Primers",
    "price": "₹ 150.00",
    "properties": [
      "BETTER OPACITY AND WHITENESS",
      "BETTER TOPCOAT ADHESION",
      "ECONIMICAL PRICE POINT"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/5633-new1.png",
    "slug": "trucare-exterior-wall-primer-advanced"
  },
  {
    "id": 9020,
    "name": "TruCare Sparc Ultraa Exterior Primer",
    "description": "Upgraded performance with great whiteness and topcoat adhesion for a wonderful wall with a superior finish",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Primers",
    "price": "₹ 150.00",
    "properties": [
      "BETTER OPACITY AND WHITENESS",
      "BETTER TOPCOAT ADHESION",
      "ECONIMICAL PRICE POINT"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/6A51-new1.png",
    "slug": "trucare-sparc-ultraa-exterior-primer"
  },
  {
    "id": 9021,
    "name": "TruCare Sparc Exterior Primer",
    "description": "Provides good whiteness, a smooth surface and great adhesion to the topcoat for smooth exterior walls",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Primers",
    "price": "₹ 150.00",
    "properties": [
      "OPACITY AND WHITENESS",
      "BETTER TOPCOAT ADHESION",
      "ECONOMICAL PRICE POINT"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/6A24-new1.png",
    "slug": "trucare-sparc-exterior-primer"
  },
  {
    "id": 9022,
    "name": "TruCare Grey 1-pack Epoxy Primer",
    "description": "Say goodbye to rust with this primer that promises supreme protection against rust that is 50 times stronger than ordinary metal primer.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Primers",
    "price": "₹ 150.00",
    "properties": [
      "Primer with anti-corrosion properties",
      "Ready to use primer",
      "Excellent adhesion property"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/metals-trucare-grey-1-pack-epoxy-primer-asian-paints.png",
    "slug": "trucare-grey-1-pack-epoxy-primer"
  },
  {
    "id": 9023,
    "name": "Apcolite Advanced 2-pack Epoxy Primer Grey",
    "description": "Give a perfect anti-rust finish to your metal surfaces with this primer, while enhancing adhesion and protects the metal.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Primers",
    "price": "₹ 405.00",
    "properties": [
      "Has overcoating property",
      "Excellent adhesion property",
      "Dual coat system with high performance"
    ],
    "sizes": [1, 4, 10, 20],
    "sizePrices": {
      "1": 405,
      "4": 1493,
      "10": 3796,
      "20": 7169
    },
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/metals-apcolite-advanced-2pack-epoxy-primer-grey-asian-paints.png",
    "slug": "apcolite-advanced-2-pack-epoxy-primer-grey"
  },
  {
    "id": 9024,
    "name": "TruCare Yellow Metal Primer",
    "description": "Say bye to rust and corrosion, with our metal primer that gives a lasting defence and improved paint adhesion.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Primers",
    "price": "₹ 150.00",
    "properties": [
      "Excellent adhesion property",
      "Supreme rust protection",
      "Free of hazardous material of chrome"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/1087.png",
    "slug": "trucare-yellow-metal-primer"
  },
  {
    "id": 9025,
    "name": "TruCare Wood Primer",
    "description": "Tackles wood's natural porosity to provide a pristine, workable surface",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Primers",
    "price": "₹ 150.00",
    "properties": [
      "Made Especially for Wood",
      "Good Sealing",
      "Topcoat Adherance"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/0007.png",
    "slug": "trucare-wood-primer"
  },
  {
    "id": 9026,
    "name": "TruCare Red Oxide Metal Primer",
    "description": "Give your metal surfaces the right protection with this primer, which will provide a good coverage, equal levelling, and good adhesion to your surfaces.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Primers",
    "price": "₹ 150.00",
    "properties": [
      "Excellent opacity",
      "Offers good coverage",
      "Good adhesion on all metal surfaces"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/metals-trucare-red-oxide-metal-primer-asian-paints.png",
    "slug": "trucare-red-oxide-metal-primer"
  },
  {
    "id": 9027,
    "name": "TruCare Sparc Red Oxide Primer",
    "description": "Great surface adhesion with metals to ensure a resilient topcoat finish at an economical price point",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Primers",
    "price": "₹ 150.00",
    "properties": [
      "Good corrosion resistance",
      "Good adherent coating",
      "Economical Pricing"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/6793.png",
    "slug": "trucare-sparc-red-oxide-primer"
  },
  {
    "id": 9028,
    "name": "TruCare Knifing Paste Filler",
    "description": "Create beautiful walls with this filler that smooths out cracks and dents, leaving you with a perfect wall finish.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Primers",
    "price": "₹ 150.00",
    "properties": [
      "Easy Cutting",
      "Hard Dry Feature",
      "Can be thinned"
    ],
    "sizes": [1, 5, 20],
    "unit": "kg",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/metals-trucare-knifing-paste-filler-asian-paints.png",
    "slug": "trucare-knifing-paste-filler"
  },
  {
    "id": 9029,
    "name": "Damp Sheath Exterior Primer",
    "description": "Keep moisture out with our damp-proof coating that protects your exterior walls and keeps your paint looking fresh.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Primers",
    "price": "₹ 150.00",
    "properties": [
      "5 years warranty",
      "Crack bridging ability",
      "Top coat coverage increase up to 10%"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/sc-Dampsheath-exterior-new.png",
    "slug": "damp-sheath-exterior"
  },
  {
    "id": 9030,
    "name": "Acrylic Wall Putty",
    "description": "Perfect your finish with our water-based putty that fills imperfections and leaves a smooth, white base for your topcoat.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Primers",
    "price": "₹ 150.00",
    "properties": [
      "No primer required",
      "Cost effective",
      "Time saving system"
    ],
    "sizes": [1, 5, 20],
    "unit": "kg",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/interior-walls-undercoats-trucare-acrylic-wall-putty-asian-paints.png",
    "slug": "acrylic-wall-putty"
  },
  {
    "id": 9031,
    "name": "TruCare Wall Putty",
    "description": "Perfect the art of smooth walls, with our putty which will fill cracks and gaps, ensuring a perfect surface inside and out.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Primers",
    "price": "₹ 150.00",
    "properties": [
      "Smooth finish",
      "Good workability",
      "Excellent strength"
    ],
    "sizes": [1, 5, 20],
    "unit": "kg",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/exterior-walls-trucare-wall-putty-asian-paints.png",
    "slug": "trucare-wall-putty"
  },
  {
    "id": 9032,
    "name": "TruCare Filling Putty",
    "description": "Smooth out every bump with our white cement-based putty giving your walls a flawless base coat for painting.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Primers",
    "price": "₹ 150.00",
    "properties": [
      "Excellent levelling",
      "Abrasion Resistance",
      "Built-up thickness upto 10 mm"
    ],
    "sizes": [1, 5, 20],
    "unit": "kg",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/exterior-walls-trucare-filling-Putty-asian-paints.png",
    "slug": "trucare-filling-putty"
  },
  {
    "id": 9033,
    "name": "TruCare Powder Acrylic Putty",
    "description": "Provides an ultra smooth, glossy, marble-like finish to ensure the smoothest and shiniest topcoat finish",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Primers",
    "price": "₹ 150.00",
    "properties": [
      "Smooth Finish",
      "Good Workability and Mixing",
      "Catwrs to both Filling and Finish"
    ],
    "sizes": [1, 5, 20],
    "unit": "kg",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/6A46.png",
    "slug": "trucare-powder-acrylic-putty"
  },
  {
    "id": 9034,
    "name": "SmartCare Damp Sheath Exterior Primer Advanced",
    "description": "Keep your exteriors water-tight with this high-performance coating that lasts longer and provides good adhesion.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Primers",
    "price": "₹ 150.00",
    "properties": [
      "5 years warranty",
      "Crack bridging ability",
      "Top coat coverage increase up to 10%"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/smartcare-damp-sheath-exterior-advanced-asian-paints.png",
    "slug": "smartcare-damp-sheath-exterior-advanced"
  },
  {
    "id": 9035,
    "name": "Damp Secure Exterior Primer",
    "description": "Protect your walls the secure way with our primer that offers 3 years of waterproofing warranty. Designed for exterior vertical walls, it locks in paint better while providing a strong, protective base against dampness.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Primers",
    "price": "₹ 150.00",
    "properties": [
      "Better Whiteness &amp; Coverage",
      "3 Years Waterproofing warranty",
      "Superior Topcoat Performance"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/Damp-secure.png",
    "slug": "damp-secure"
  },
  {
    "id": 9036,
    "name": "Decoprime Interior Wall Primer Advanced - Water Thinnable",
    "description": "An essential undercoat for paints! This paint provides superior hiding and superior whiteness before you apply your final paint.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Primers",
    "price": "₹ 150.00",
    "properties": [
      "OPACITY AND WHITENESS",
      "ALKALI RESISTANCE",
      "GOOD SEALING PROPERTIES"
    ],
    "sizes": [1, 4, 10, 20],
    "unit": "L",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": Math.floor(Math.random() * 200) + 50,
    "image": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/metals-decoprime-premium-metal-primer-asian-paints.png",
    "slug": "decoprime-interior-wall-primer-advanced-water-thinnable"
  }
,
  {
    "id": 9901,
    "name": "TruCare Laser Distance Meter",
    "description": "Smart and accurate laser distance meter for quick measurements up to 60 meters. Features area, volume, and Pythagorean measurement with high precision, ideal for quick site surveys before painting.",
    "brand": "Asian Paints",
    "topCategory": "Power Tools",
    "subCategory": "Power Tools",
    "price": "₹ 2950.00",
    "properties": [
      "Range up to 60 meters",
      "High precision measurement",
      "Digital LCD display"
    ],
    "sizes": [1],
    "unit": "piece",
    "isAuthorised": true,
    "rating": 4.9,
    "reviews": 124,
    "image": "https://static.asianpaints.com/content/dam/asian_paints/products/Tools/packshots/mech-tools/5057AA98122-asian-paints.png",
    "slug": "trucare-laser-distance-meter"
  },
  {
    "id": 9902,
    "name": "TruCare Moisture Meter",
    "description": "Compact pin-type moisture meter to accurately check moisture levels on walls and wood before painting. Essential tool to ensure surfaces are dry enough for long-lasting paint application.",
    "brand": "Asian Paints",
    "topCategory": "Power Tools",
    "subCategory": "Power Tools",
    "price": "₹ 1450.00",
    "properties": [
      "Accurate moisture detection",
      "Suitable for walls and wood",
      "Portable and easy to use"
    ],
    "sizes": [1],
    "unit": "piece",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": 98,
    "image": "https://static.asianpaints.com/content/dam/asian_paints/products/Tools/packshots/mech-tools/5057AI10122-asian-paints.png",
    "slug": "trucare-moisture-meter"
  },
  {
    "id": 9903,
    "name": "TruCare Electric Wall Sander",
    "description": "High-performance electric wall sander (750W) with vacuum dust collection for a dust-free and smooth sanding experience. Reduces effort and saves time significantly.",
    "brand": "Asian Paints",
    "topCategory": "Power Tools",
    "subCategory": "Power Tools",
    "price": "₹ 8500.00",
    "properties": [
      "750W powerful motor",
      "Integrated dust vacuum",
      "Professional grade finish"
    ],
    "sizes": [1],
    "unit": "piece",
    "isAuthorised": true,
    "rating": 4.9,
    "reviews": 156,
    "image": "https://static.asianpaints.com/content/dam/asian_paints/products/Tools/packshots/mech-tools/50571015100-asian-paints.png",
    "slug": "trucare-electric-wall-sander"
  },
  {
    "id": 9904,
    "name": "TruCare Paint Sprayer",
    "description": "TruCare Graco Ultra Hand Held Paint Sprayer for smooth and even application of paint on walls and furniture. Perfect for spraying Royale Paints with adjustable flow and fast turnaround.",
    "brand": "Asian Paints",
    "topCategory": "Power Tools",
    "subCategory": "Power Tools",
    "price": "₹ 3200.00",
    "properties": [
      "Superior finish for Royale & interior/exterior paints",
      "Uniform paint application with faster turnaround",
      "Adjustable flow control and easy cleanup"
    ],
    "sizes": [1],
    "unit": "piece",
    "isAuthorised": true,
    "rating": 4.7,
    "reviews": 75,
    "image": "https://static.asianpaints.com/content/dam/asian_paints/products/Tools/packshots/mech-tools/8057AP71122-asian-paints.png",
    "slug": "trucare-paint-sprayer"
  },
  {
    "id": 9905,
    "name": "TruCare Economy Putty Mixer",
    "description": "Heavy-duty TruCare Economy Mixer M-02 with variable speed control designed for uniform and smooth mixing of wall putty and paint. Ergonomic design for comfortable long-duration usage.",
    "brand": "Asian Paints",
    "topCategory": "Power Tools",
    "subCategory": "Power Tools",
    "price": "₹ 3200.00",
    "properties": [
      "Variable speed control for fine blending",
      "Higher coverage and better finish",
      "Ergonomic handle and durable build"
    ],
    "sizes": [1],
    "unit": "piece",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": 112,
    "image": "https://static.asianpaints.com/content/dam/asian_paints/products/Tools/packshots/mech-tools/5057HO56122-asian-paints.png",
    "slug": "trucare-economy-putty-mixer"
  }
,
  {
    "id": 9911,
    "name": "Berger Express Painting Sander",
    "description": "High-performance wall sander machine designed for Berger Express Painting. Features variable speed control and an integrated vacuum for a dust-free and smooth sanding experience.",
    "brand": "Berger Paints",
    "topCategory": "Power Tools",
    "subCategory": "Power Tools",
    "price": "₹ 7500.00",
    "properties": [
      "Integrated dust vacuum",
      "Variable speed control",
      "Professional grade finish"
    ],
    "sizes": [1],
    "unit": "piece",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": 115,
    "image": "https://img2.exportersindia.com/product_images/bc-full/2025/12/14964474/berger-express-painting-sanding-machine-1765169953-8472212.jpeg",
    "slug": "berger-express-painting-sander"
  },
  {
    "id": 9912,
    "name": "Berger Moisture Meter",
    "description": "Accurate digital moisture meter for measuring moisture content in walls, wood, and concrete. Essential for surface preparation before starting any painting or waterproofing work.",
    "brand": "Berger Paints",
    "topCategory": "Power Tools",
    "subCategory": "Power Tools",
    "price": "₹ 1250.00",
    "properties": [
      "Accurate digital display",
      "Suitable for walls and wood",
      "Portable and easy to use"
    ],
    "sizes": [1],
    "unit": "piece",
    "isAuthorised": true,
    "rating": 4.6,
    "reviews": 84,
    "image": "https://m.media-amazon.com/images/S/aplus-media-library-service-media/9d2e5bcf-9ee9-473e-986e-59662c46f886.__CR0,0,300,300_PT0_SX300_V1___.png",
    "slug": "berger-moisture-meter"
  },
  {
    "id": 9913,
    "name": "Berger Airless Paint Sprayer",
    "description": "Professional-grade airless paint sprayer for fast, smooth, and even application of paint on large interior and exterior surfaces. Part of the Express Painting toolkit.",
    "brand": "Berger Paints",
    "topCategory": "Power Tools",
    "subCategory": "Power Tools",
    "price": "₹ 18500.00",
    "properties": [
      "High pressure delivery",
      "Uniform paint application",
      "Fast coverage for large areas"
    ],
    "sizes": [1],
    "unit": "piece",
    "isAuthorised": true,
    "rating": 4.9,
    "reviews": 142,
    "image": "https://5.imimg.com/data5/ANDROID/Default/2022/9/ZM/UO/LI/2303315/product-jpeg-1000x1000.jpg",
    "slug": "berger-airless-paint-sprayer"
  },
  {
    "id": 9914,
    "name": "Berger Express Putty Mixer",
    "description": "Heavy-duty electric putty and paint mixer designed for uniform and fast mixing. Ergonomic handle and powerful motor ensure smooth consistency.",
    "brand": "Berger Paints",
    "topCategory": "Power Tools",
    "subCategory": "Power Tools",
    "price": "₹ 3100.00",
    "properties": [
      "Smooth and quick mixing",
      "Heavy-duty copper motor",
      "Ergonomic handle"
    ],
    "sizes": [1],
    "unit": "piece",
    "isAuthorised": true,
    "rating": 4.7,
    "reviews": 92,
    "image": "https://5.imimg.com/data5/SELLER/Default/2023/11/361878963/ZD/KZ/EA/127283796/berger-multipurpose-mixture-machine-1000x1000.jpg",
    "slug": "berger-express-putty-mixer"
  },
  {
    "id": 9915,
    "name": "Berger High Pressure Washer",
    "description": "Powerful 120 Bar high-pressure washer for cleaning exterior walls, driveways, and concrete surfaces before painting. Removes dirt, algae, and loose paint easily.",
    "brand": "Berger Paints",
    "topCategory": "Power Tools",
    "subCategory": "Power Tools",
    "price": "₹ 5400.00",
    "properties": [
      "120 Bar pressure",
      "Removes dirt and algae",
      "Ideal for surface prep"
    ],
    "sizes": [1],
    "unit": "piece",
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": 210,
    "image": "https://5.imimg.com/data5/SELLER/Default/2023/11/361872309/JR/UL/VP/127283796/berger-high-pressure-washer-1000x1000.jpg",
    "slug": "berger-high-pressure-washer"
  },
  {
    "id": 9921,
    "name": "ASPA Car Finish Automotive Paint",
    "seoTitle": "ASPA Car Finish Automotive Paint 1L & 4L | Best Price Online",
    "seoDescription": "Buy ASPA Car Finish automotive paint online at wholesale prices. Super finish high-gloss car paint for vehicles and metal with fast delivery in Coimbatore.",
    "seoKeywords": "ASPA Car Finish, ASPA automotive paint, car paint 1L 4L price, PPG Asian Paints ASPA, vehicle paint finish, car enamel paint Coimbatore",
    "description": "ASPA Car Finish is a premium high-gloss automotive paint engineered for superior finish on cars, commercial vehicles, and metal substrates. Features exceptional gloss retention, weather resistance, fast drying, and mirror-like smoothness ('Super Finish for Super Vehicles').",
    "brand": "PPG Asian Paints",
    "topCategory": "Industrial",
    "subCategory": "Industrial Paint and Coatings",
    "price": "₹ 490.00",
    "sizes": [1, 4],
    "sizePrices": { "1": 490, "4": 1850 },
    "unit": "L",
    "properties": [
      "Super Finish for Super Vehicles (Car & Automotive Grade)",
      "Exceptional high gloss retention and mirror-like shine",
      "Weather, UV, and scratch resistant finish",
      "Fast drying formula for automotive touch-ups and full repainting"
    ],
    "isAuthorised": true,
    "rating": 4.9,
    "reviews": 118,
    "image": "/assets/aistudio/525e6eea-0c10-4017-b2d7-fcc4b407b4b9_ba0e2ea6.webp",
    "slug": "aspa-car-finish-automotive-paint"
  },
  {
    "id": 9922,
    "name": "PPG Asian Paints Bilux Putty (970g + 30g Hardener)",
    "seoTitle": "PPG Asian Paints Bilux Putty 1kg Combo | Best Price Online",
    "seoDescription": "Buy PPG Asian Paints Bilux Putty (970g base + 30g hardener tube making 1kg) online at wholesale prices. High-performance automotive and metal filling putty with fast delivery in Coimbatore.",
    "seoKeywords": "PPG Asian Paints Bilux Putty, Bilux putty 970g, car body filler putty, automotive putty 1kg, PPG Bilux price Coimbatore, metal filling putty",
    "description": "PPG Asian Paints Bilux Putty is a high-performance two-pack polyester/synthetic putty designed for leveling and filling surface imperfections, dents, and scratches on cars, metal, and automotive substrates. Supplied with a 970g base tin and a 30g hardener tube (making 1kg of mixed putty), it offers exceptionally fast drying, zero shrinkage, and effortless sanding smoothness.",
    "brand": "PPG Asian Paints",
    "topCategory": "Industrial",
    "subCategory": "Industrial Paint and Coatings",
    "price": "₹ 350.00",
    "sizes": [1, 5],
    "sizePrices": { "1": 350, "5": 1650 },
    "unit": "kg",
    "properties": [
      "Two-pack polyester putty (970g base tin + 30g hardener tube = 1kg mixed)",
      "Fills dents, scratches, and surface imperfections instantly",
      "Zero shrinkage with rapid drying and smooth sanding",
      "Provides an exceptionally strong foundation for automotive topcoats"
    ],
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": 145,
    "image": "/assets/aistudio/99677ee9-5a01-4ff3-b1a5-8b38262d4e2c_77d9dc70.webp",
    "slug": "ppg-asian-paints-bilux-putty"
  },
  {
    "id": 9931,
    "name": "Astral Gem Synthetic Yellow Primer",
    "seoTitle": "Astral Gem Synthetic Yellow Metal Primer 1L, 4L & 20L | Buy Online",
    "seoDescription": "Buy Astral Gem Synthetic Yellow Primer online at wholesale prices. Anti-corrosive alkyd metal primer for steel and iron in 1L, 4L, and 20L packs with fast Coimbatore delivery.",
    "seoKeywords": "Astral Gem Synthetic Yellow Primer, Astral Gem metal primer, yellow primer paint, anti-corrosive primer 1L 4L 20L, steel primer Coimbatore",
    "description": "Astral Gem Synthetic Yellow Primer is a high-performance alkyd anti-corrosive primer formulated with active zinc chrome pigments. Provides exceptional rust prevention and superior adhesion on steel and iron surfaces.",
    "brand": "Astral Gem",
    "topCategory": "Industrial",
    "subCategory": "Primers",
    "price": "₹ 340.00",
    "sizes": [1, 4, 20],
    "sizePrices": { "1": 340, "4": 1320, "20": 5900 },
    "unit": "L",
    "properties": [
      "Active alkyd anti-corrosive metal primer",
      "Superior rust prevention on steel and iron",
      "Excellent adhesion and foundation for enamel topcoats",
      "Quick drying formula for industrial fabrication"
    ],
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": 92,
    "image": "/assets/aistudio/d2e04f49-0f63-4174-bca0-200c33b5a76b_7df0c401.webp",
    "slug": "astral-gem-synthetic-yellow-primer"
  },
  {
    "id": 9932,
    "name": "Astral Gem Hammertone Finish Paint",
    "seoTitle": "Astral Gem Hammertone Finish Paint 1L, 4L & 20L | Buy Online",
    "seoDescription": "Buy Astral Gem Hammertone Finish textured metal paint online at wholesale prices. Hammered finish protective coating for machinery and steel in 1L, 4L, and 20L.",
    "seoKeywords": "Astral Gem Hammertone Finish, hammertone paint, textured metal paint, hammered finish enamel, Astral Gem 1L 4L 20L, machinery paint Coimbatore",
    "description": "Astral Gem Hammertone Finish is a specialized heavy-duty decorative and protective paint that creates a hammered metal texture. Effectively masks surface imperfections on machinery, metal cabinets, and tools while offering excellent impact and corrosion resistance.",
    "brand": "Astral Gem",
    "topCategory": "Industrial",
    "subCategory": "Industrial Paint and Coatings",
    "price": "₹ 480.00",
    "sizes": [1, 4, 20],
    "sizePrices": { "1": 480, "4": 1850, "20": 8400 },
    "unit": "L",
    "properties": [
      "Specialized hammered metal texture finish",
      "Effectively masks surface dents and imperfections",
      "High impact, scratch, and corrosion resistance",
      "Ideal for industrial machinery, electrical panels, and metal furniture"
    ],
    "isAuthorised": true,
    "rating": 4.9,
    "reviews": 110,
    "image": "/assets/aistudio/bd32cdb8-2f63-43ab-a989-ab9656be9b53_5dfd1491.webp",
    "slug": "astral-gem-hammertone-finish-paint"
  },
  {
    "id": 9933,
    "name": "Astral Gem Aluminium Paint",
    "seoTitle": "Astral Gem Aluminium Paint Heat Resisting 1L, 4L & 20L | Buy Online",
    "seoDescription": "Buy Astral Gem Aluminium Paint online at wholesale prices. Heat and weather-resistant silver protective coating for tanks and pipes in 1L, 4L, and 20L packs.",
    "seoKeywords": "Astral Gem Aluminium Paint, heat resistant aluminium paint, silver paint for pipes, Astral Gem 1L 4L 20L, boiler paint Coimbatore",
    "description": "Astral Gem Aluminium Paint is a heat and weather-resisting metallic protective coating formulated with fine leafing aluminum flakes. Ideal for storage tanks, pipelines, boilers, and structural steel exposed to sunlight and elevated temperatures.",
    "brand": "Astral Gem",
    "topCategory": "Industrial",
    "subCategory": "Industrial Paint and Coatings",
    "price": "₹ 390.00",
    "sizes": [1, 4, 20],
    "sizePrices": { "1": 390, "4": 1520, "20": 6800 },
    "unit": "L",
    "properties": [
      "Heat and weather-resisting silver metallic finish",
      "Fine leafing aluminum flakes for radiant heat reflection",
      "Excellent protection for outdoor tanks, pipelines, and structural steel",
      "Long-lasting anti-corrosive barrier"
    ],
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": 84,
    "image": "/assets/aistudio/dce9e926-8506-479b-90c1-0ade16df4d79_880a6448.webp",
    "slug": "astral-gem-aluminium-paint"
  },
  {
    "id": 9934,
    "name": "Astral Gem Floorcoat Enamel",
    "seoTitle": "Astral Gem Floorcoat Enamel Concrete Paint 4L & 20L | Buy Online",
    "seoDescription": "Buy Astral Gem Floorcoat Enamel concrete paint online at wholesale prices. Heavy-duty abrasion-resistant floor coating for garages and workshops in 4L and 20L.",
    "seoKeywords": "Astral Gem Floorcoat Enamel, concrete floor paint, workshop floor coating, Astral Gem 4L 20L, garage floor enamel Coimbatore",
    "description": "Astral Gem Floorcoat Enamel is a tough, abrasion-resistant coating designed for concrete floors, walkways, garage bays, and industrial workshops. Resists heavy foot and vehicular traffic, oil spills, and cleaning chemicals.",
    "brand": "Astral Gem",
    "topCategory": "Industrial",
    "subCategory": "Industrial Paint and Coatings",
    "price": "₹ 520.00",
    "sizes": [4, 20],
    "sizePrices": { "4": 1980, "20": 8900 },
    "unit": "L",
    "properties": [
      "Tough abrasion-resistant concrete floor coating",
      "Resists heavy foot, forklift, and vehicle traffic",
      "Withstands oil, grease, and chemical detergent spills",
      "Ideal for warehouses, garages, and industrial walkways"
    ],
    "isAuthorised": true,
    "rating": 4.9,
    "reviews": 126,
    "image": "/assets/aistudio/ab58b3b9-981b-4745-ba6a-5518da601b89_ba3cada8.webp",
    "slug": "astral-gem-floorcoat-enamel"
  },
  {
    "id": 9935,
    "name": "Astral Gem Steel Furniture Enamel",
    "seoTitle": "Astral Gem Steel Furniture Enamel Paint 1L, 4L & 20L | Buy Online",
    "seoDescription": "Buy Astral Gem Steel Furniture Enamel online at wholesale prices. High-gloss anti-scratch synthetic enamel for steel almirahs and metal furniture in 1L, 4L, and 20L.",
    "seoKeywords": "Astral Gem Steel Furniture Enamel, steel furniture paint, almirah enamel paint, metal cupboard paint, Astral Gem 1L 4L 20L, synthetic enamel Coimbatore",
    "description": "Astral Gem Steel Furniture Enamel is a high-gloss synthetic enamel specially formulated for steel lockers, almirahs, office furniture, and metal gates. Provides a mirror-like finish with high hardness and scratch resistance.",
    "brand": "Astral Gem",
    "topCategory": "Home Paint",
    "subCategory": "Enamel Paint",
    "price": "₹ 320.00",
    "sizes": [1, 4, 20],
    "sizePrices": { "1": 320, "4": 1250, "20": 5600 },
    "unit": "L",
    "properties": [
      "High-gloss anti-scratch synthetic enamel",
      "Formulated specifically for steel almirahs, lockers, and metal furniture",
      "Smooth brush and spray flow with mirror gloss",
      "Superior color retention and toughness"
    ],
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": 104,
    "image": "/assets/aistudio/d618f4c6-6905-43ba-8dea-83eb55cbe886_75ab1e8a.webp",
    "slug": "astral-gem-steel-furniture-enamel"
  },
  {
    "id": 9939,
    "name": "Duco Automotive Paint",
    "seoTitle": "Duco Automotive Paint Gloss Finish 1L, 4L & 20L | Buy Online",
    "seoDescription": "Buy Duco Automotive Paint online at wholesale prices. Premium nitrocellulose lacquer finish for cars, trucks, and metal body panels in 1L, 4L, and 20L.",
    "seoKeywords": "Duco Automotive Paint, car paint, vehicle enamel, Duco 1L 4L 20L, auto body coating Coimbatore",
    "description": "Duco Automotive Paint is the legendary choice for professional vehicle repainting. Formulated to provide exceptional gloss, rapid air drying, and robust weatherability for cars, commercial vehicles, and metal fabrications.",
    "brand": "Duco",
    "topCategory": "Home Paint",
    "subCategory": "Enamel Paint",
    "price": "₹ 395.00",
    "sizes": [1, 4, 20],
    "sizePrices": { "1": 395, "4": 1550, "20": 6900 },
    "unit": "L",
    "properties": [
      "Legendary professional automotive lacquer finish",
      "Rapid air drying with superior gloss retention",
      "Excellent flow and leveling for spray application",
      "High durability against harsh sunlight and weather"
    ],
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": 108,
    "image": "/assets/aistudio/587f153b-7ff5-4d52-bed7-b2a3ccccfc28_7c4e6bbe.webp",
    "slug": "duco-automotive-paint"
  },
  {
    "id": 9940,
    "name": "Duco Regent Automotive Paint",
    "seoTitle": "Duco Regent Automotive Paint Premium Finish 1L, 4L & 20L | Buy Online",
    "seoDescription": "Buy Duco Regent Automotive Paint online at wholesale prices. Ultra-luxurious high-gloss automotive finish for premium vehicles and touch-ups in 1L, 4L, and 20L.",
    "seoKeywords": "Duco Regent Automotive Paint, Regent car paint, luxury vehicle enamel, Duco Regent 1L 4L 20L, auto finish Coimbatore",
    "description": "Duco Regent Automotive Paint represents the pinnacle of vehicle finishing quality. Offers deeper color richness, mirror-like gloss reflection, and superior film hardness for high-end automotive restoration and touch-ups.",
    "brand": "Duco",
    "topCategory": "Home Paint",
    "subCategory": "Enamel Paint",
    "price": "₹ 440.00",
    "sizes": [1, 4, 20],
    "sizePrices": { "1": 440, "4": 1720, "20": 7600 },
    "unit": "L",
    "properties": [
      "Ultra-luxurious high-gloss finish for premium vehicle restoration",
      "Deep color richness and exceptional gloss depth",
      "Enhanced resistance to stone chips and weathering",
      "Smooth spray application with flawless buffing properties"
    ],
    "isAuthorised": true,
    "rating": 4.9,
    "reviews": 142,
    "image": "/assets/aistudio/838db0e4-b012-4e39-9e2d-d5fe2df3b102_76209721.webp",
    "slug": "duco-regent-automotive-paint"
  },
  {
    "id": 9942,
    "name": "Duco Primer",
    "seoTitle": "Duco Metal & Auto Primer Surface Undercoat 1L, 4L & 20L | Buy Online",
    "seoDescription": "Buy Duco Primer online at wholesale prices. Fast-drying metal and automotive primer surfacer for superior topcoat adhesion in 1L, 4L, and 20L packs.",
    "seoKeywords": "Duco Primer, automotive primer, metal surfacer, Duco undercoat 1L 4L 20L, car primer Coimbatore",
    "description": "Duco Primer is a versatile, quick-drying surfacer primer designed to prepare metal, steel, and wooden surfaces. Provides an exceptional foundation with high rust inhibition and smooth sanding capabilities.",
    "brand": "Duco",
    "topCategory": "Home Paint",
    "subCategory": "Primers",
    "price": "₹ 310.00",
    "sizes": [1, 4, 20],
    "sizePrices": { "1": 310, "4": 1200, "20": 5400 },
    "unit": "L",
    "properties": [
      "Fast-drying metal and automotive primer surfacer",
      "Provides superior adhesion for Duco enamels and lacquers",
      "Fills surface imperfections and sands to a silky smoothness",
      "Excellent rust and corrosion protection"
    ],
    "isAuthorised": true,
    "rating": 4.7,
    "reviews": 95,
    "image": "/assets/aistudio/7142b76c-4e8b-44c4-9099-23b896b55c8c_fc1eacd0.webp",
    "slug": "duco-primer"
  },
  {
    "id": 9943,
    "name": "Duco Thinner",
    "seoTitle": "Duco Thinner for Automotive Paints & Lacquers 1L, 5L & 20L | Buy Online",
    "seoDescription": "Buy professional Duco Thinner online at wholesale prices. High-grade solvent reducer for Duco automotive lacquers, enamels, and PU systems in 1L, 5L, and 20L.",
    "seoKeywords": "Duco Thinner, automotive thinner, paint reducer, Duco solvent 1L 5L 20L, lacquer thinner Coimbatore",
    "description": "Duco Thinner is a specially formulated premium solvent blend for diluting Duco automotive paints, lacquers, and primers. Ensures ideal spray atomization, blush control, and smooth leveling for flawless finishes.",
    "brand": "Duco",
    "topCategory": "Home Paint",
    "subCategory": "Thinners & Solvents",
    "price": "₹ 280.00",
    "sizes": [1, 5, 20],
    "sizePrices": { "1": 280, "5": 1300, "20": 5000 },
    "unit": "L",
    "properties": [
      "Premium solvent blend formulated for Duco automotive systems",
      "Ensures perfect viscosity and spray atomization",
      "Controls drying rate and prevents moisture blushing",
      "Suitable for equipment cleaning and paint thinning"
    ],
    "isAuthorised": true,
    "rating": 4.9,
    "reviews": 118,
    "image": "/assets/aistudio/3cedc237-7d93-4c4d-ae8a-1bc80c94ea3c_b1b80c6c.webp",
    "slug": "duco-thinner"
  },
  {
    "id": 9944,
    "name": "Indigo Stone and Tile Topcoat Clear - For all stones/tiles",
    "seoTitle": "Indigo Stone and Tile Topcoat Clear - For all stones/tiles | Glossy & Matt 1L & 4L",
    "seoDescription": "Buy Indigo Stone and Tile Topcoat Clear online at wholesale prices. Universal protective clear coat for all stones and tiles available in glossy and matt finish in 1L and 4L.",
    "seoKeywords": "Indigo Stone and Tile Topcoat Clear, stone sealer, tile topcoat, glossy and matt stone paint, Indigo stone tile 1L 4L Coimbatore",
    "description": "Indigo Stone and Tile Topcoat Clear is a universal protective clear coat designed for all types of natural stones, tiles, slates, and masonry surfaces. Available in both rich glossy and elegant matt finishes, it provides superior water repellency, UV protection, and long-lasting resistance against efflorescence and fungal growth in 1L and 4L packs.",
    "brand": "Indigo Paints",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 580.00",
    "sizes": [1, 4],
    "sizePrices": { "1": 580, "4": 2200 },
    "unit": "L",
    "properties": [
      "Universal clear topcoat for all natural stones, tiles, and slates",
      "Available in both Glossy and Matt finish variants",
      "Provides exceptional water repellency and efflorescence defense",
      "Prevents fungal, algal, and weather degradation on stone surfaces",
      "Available in 1 Litre and 4 Litre pack sizes"
    ],
    "isAuthorised": true,
    "rating": 4.9,
    "reviews": 148,
    "image": "/assets/aistudio/4b80427d-d25a-4f2e-9191-b692a9c8fc83_192b4a08.webp",
    "slug": "indigo-stone-and-tile-topcoat-clear"
  },
  {
    "id": 9951,
    "name": "AP TruCare Brush 10",
    "seoTitle": "Asian Paints AP TruCare Brush 10 Small Paint Brush | Buy Online",
    "seoDescription": "Buy genuine Asian Paints AP TruCare Brush 10 online. Affordable small brush for solvent-based and water-based paints with superior edge cutting and smooth finish.",
    "seoKeywords": "AP TruCare Brush 10, Asian Paints small paint brush, TruCare brush price, edge cutting brush Coimbatore",
    "description": "AP TruCare Brush 10 is an affordable small paint brush from Asian Paints suitable for both solvent-based enamels and water-based emulsions across interior and exterior detailing.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Painting Tools",
    "price": "₹ 30.00",
    "sizes": [1, 1.5, 2],
    "sizePrices": { "1": 30, "1.5": 42, "2": 55 },
    "unit": " inch",
    "properties": [
      "Superior edge cutting for trims, grills, and tight corners",
      "Delivers superior smooth finish on water and solvent-based paints",
      "Suitable for both interior and exterior surface applications",
      "Genuine Asian Paints TruCare SKU 1057AH73122"
    ],
    "popular": true,
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": 146,
    "image": "https://static.asianpaints.com/content/dam/asian_paints/products/Tools/packshots/brush/1057AH73122-asian-paints.png",
    "slug": "ap-trucare-brush-10"
  },
  {
    "id": 9952,
    "name": "AP TruCare Brush 20",
    "seoTitle": "Asian Paints AP TruCare Brush 20 Small Paint Brush | Buy Online",
    "seoDescription": "Buy genuine Asian Paints AP TruCare Brush 20 online. Precision economy small brush for enamel, wood, metal & wall touch-ups with superior edge cutting.",
    "seoKeywords": "AP TruCare Brush 20, Asian Paints Brush 20 price, small enamel brush, TruCare painting brush Coimbatore",
    "description": "AP TruCare Brush 20 is an affordable small paint brush built for clean application of both solvent-based and water-based paints on interior and exterior trims, doors, and grills.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Painting Tools",
    "price": "₹ 35.00",
    "sizes": [1, 2, 3],
    "sizePrices": { "1": 35, "2": 62, "3": 92 },
    "unit": " inch",
    "properties": [
      "Superior edge cutting and precision line control",
      "Superior finish with both solvent-based and water-based coatings",
      "Suitable for interior and exterior walls, wood, and metal grills",
      "Genuine Asian Paints TruCare SKU 1057AH74122"
    ],
    "popular": true,
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": 134,
    "image": "https://static.asianpaints.com/content/dam/asian_paints/products/Tools/packshots/brush/1057AH74122-asian-paints.png",
    "slug": "ap-trucare-brush-20"
  },
  {
    "id": 9953,
    "name": "AP TruCare Brush 30",
    "seoTitle": "Asian Paints AP TruCare Brush 30 Small Paint Brush | Buy Online",
    "seoDescription": "Buy genuine Asian Paints AP TruCare Brush 30 online. Fine filament small brush for solvent & water-based paints delivering crisp edge cutting and uniform finish.",
    "seoKeywords": "AP TruCare Brush 30, Asian Paints Brush 30, precision trim paint brush, TruCare brush Coimbatore",
    "description": "AP TruCare Brush 30 is a versatile small paint brush engineered for fine cutting-in and smooth finish across solvent-based enamels and water-based emulsions.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Painting Tools",
    "price": "₹ 40.00",
    "sizes": [1, 2, 3],
    "sizePrices": { "1": 40, "2": 72, "3": 108 },
    "unit": " inch",
    "properties": [
      "Superior edge cutting for sharp borders and window frames",
      "Superior smooth finish with minimal brush marks",
      "Works seamlessly with emulsions, primers, and synthetic enamels",
      "Genuine Asian Paints TruCare SKU 1057AS68122"
    ],
    "popular": false,
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": 98,
    "image": "https://static.asianpaints.com/content/dam/asian_paints/products/Tools/packshots/brush/1057AS68122-asian-paints.png",
    "slug": "ap-trucare-brush-30"
  },
  {
    "id": 9954,
    "name": "AP TruCare Brush 140",
    "seoTitle": "Asian Paints AP TruCare Brush 140 (4 Inch Economy Brush) | Buy Online",
    "seoDescription": "Buy genuine Asian Paints AP TruCare Brush 140 4-inch wall brush. High-quality filaments with high coverage per dip, smooth deposition & superior edge cutting.",
    "seoKeywords": "AP TruCare Brush 140, Asian Paints 4 inch brush, TruCare economy wall brush Coimbatore",
    "description": "AP TruCare Brush 140 is a 4-inch economy wall paint brush with high-quality filaments offering excellent paint pick-up, even deposition, and crisp edge cutting for interior and exterior walls.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Painting Tools",
    "price": "₹ 125.00",
    "sizes": [4],
    "sizePrices": { "4": 125 },
    "unit": " inch",
    "properties": [
      "4-inch wide filament head for high coverage per dip",
      "High-quality bristles ensure smooth paint pickup and deposition",
      "Superior edge cutting along ceiling and trim joints",
      "Genuine Asian Paints TruCare SKU 1057AN08122"
    ],
    "popular": false,
    "isAuthorised": true,
    "rating": 4.7,
    "reviews": 86,
    "image": "https://static.asianpaints.com/content/dam/asian_paints/products/Tools/packshots/brush/1057AN08122-asian-paints.png",
    "slug": "ap-trucare-brush-140"
  },
  {
    "id": 9955,
    "name": "AP TruCare Brush 160",
    "seoTitle": "Asian Paints AP TruCare Brush 160 (4 Inch Wall Brush) | Buy Online",
    "seoDescription": "Buy Asian Paints AP TruCare Brush 160 4-inch economy brush online. Built for high paint pick-up, uniform wall deposition & superior edge cutting.",
    "seoKeywords": "AP TruCare Brush 160, Asian Paints 4 inch paint brush, TruCare wall brush Coimbatore",
    "description": "AP TruCare Brush 160 is a dependable 4-inch wall painting brush featuring high-grade filaments designed for generous paint loading, smooth release, and clean edge lines.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Painting Tools",
    "price": "₹ 135.00",
    "sizes": [4],
    "sizePrices": { "4": 135 },
    "unit": " inch",
    "properties": [
      "High coverage per dip speeds up interior and exterior wall work",
      "Superior edge cutting with resilient tapered filaments",
      "Balanced handle minimizes wrist fatigue on large surfaces",
      "Genuine Asian Paints TruCare SKU 1057AM99122"
    ],
    "popular": false,
    "isAuthorised": true,
    "rating": 4.7,
    "reviews": 79,
    "image": "https://static.asianpaints.com/content/dam/asian_paints/products/Tools/packshots/brush/1057AM99122-asian-paints.png",
    "slug": "ap-trucare-brush-160"
  },
  {
    "id": 9956,
    "name": "AP TruCare Brush 180",
    "seoTitle": "Asian Paints AP TruCare Brush 180 (4 Inch Paint Brush) | Buy Online",
    "seoDescription": "Buy Asian Paints AP TruCare Brush 180 4-inch brush online. Quality filaments with high coverage per dip and clean deposition on walls & primers.",
    "seoKeywords": "AP TruCare Brush 180, Asian Paints Brush 180, 4 inch wall paint brush Coimbatore",
    "description": "AP TruCare Brush 180 is a 4-inch Asian Paints economy brush crafted with durable filaments for high paint pickup, smooth spreading, and sharp edge cutting.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Painting Tools",
    "price": "₹ 145.00",
    "sizes": [4],
    "sizePrices": { "4": 145 },
    "unit": " inch",
    "properties": [
      "High coverage per dip with dense filament pack",
      "Superior edge cutting for interior and exterior painting",
      "Smooth paint deposition reduces lap marks and streaks",
      "Genuine Asian Paints TruCare SKU 1057HW06122"
    ],
    "popular": false,
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": 84,
    "image": "https://static.asianpaints.com/content/dam/asian_paints/products/Tools/packshots/brush/1057HW06122-asian-paints.png",
    "slug": "ap-trucare-brush-180"
  },
  {
    "id": 9957,
    "name": "AP TruCare Brush 210",
    "seoTitle": "Asian Paints AP TruCare Brush 210 (4 Inch Paint Brush) | Buy Online",
    "seoDescription": "Buy Asian Paints AP TruCare Brush 210 4-inch paint brush online. Smooth filament pick-up, high coverage per dip, and durable ferrule for walls.",
    "seoKeywords": "AP TruCare Brush 210, Asian Paints 4 inch brush, TruCare painting brush Coimbatore",
    "description": "AP TruCare Brush 210 is a 4-inch professional economy brush featuring quality filaments that hold ample paint per dip and release evenly across interior and exterior walls.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Painting Tools",
    "price": "₹ 155.00",
    "sizes": [4],
    "sizePrices": { "4": 155 },
    "unit": " inch",
    "properties": [
      "High coverage per dip with minimal paint dripping",
      "Superior edge cutting for neat wall and ceiling borders",
      "Sturdy rust-resistant ferrule built for daily contractor shifts",
      "Genuine Asian Paints TruCare SKU 1057AM95122"
    ],
    "popular": false,
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": 91,
    "image": "https://static.asianpaints.com/content/dam/asian_paints/products/Tools/packshots/brush/1057AM95122-asian-paints.png",
    "slug": "ap-trucare-brush-210"
  },
  {
    "id": 9958,
    "name": "AP TruCare Brush 220",
    "seoTitle": "Asian Paints AP TruCare Brush 220 (4 Inch Paint Brush) | Buy Online",
    "seoDescription": "Buy genuine Asian Paints AP TruCare Brush 220 online. 4-inch wall brush engineered for high paint pick-up, smooth deposition, and sharp edge cutting.",
    "seoKeywords": "AP TruCare Brush 220, Asian Paints Brush 220 price, 4 inch emulsion brush Coimbatore",
    "description": "AP TruCare Brush 220 delivers reliable 4-inch coverage with high-quality filaments engineered for smooth paint deposition and crisp edge cutting on interior and exterior walls.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Painting Tools",
    "price": "₹ 165.00",
    "sizes": [4],
    "sizePrices": { "4": 165 },
    "unit": " inch",
    "properties": [
      "High coverage per dip ideal for primers and wall emulsions",
      "Superior edge cutting and uniform stroke leveling",
      "Ergonomic handle ensures comfortable grip during long painting hours",
      "Genuine Asian Paints TruCare SKU 1057AS87122"
    ],
    "popular": true,
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": 118,
    "image": "https://static.asianpaints.com/content/dam/asian_paints/products/Tools/packshots/brush/1057AS87122-asian-paints.png",
    "slug": "ap-trucare-brush-220"
  },
  {
    "id": 9959,
    "name": "AP TruCare Brush 280",
    "seoTitle": "Asian Paints AP TruCare Brush 280 (4 Inch Paint Brush) | Buy Online",
    "seoDescription": "Buy Asian Paints AP TruCare Brush 280 4-inch brush online. Dense filaments for high coverage per dip, smooth deposition & superior edge cutting.",
    "seoKeywords": "AP TruCare Brush 280, Asian Paints Brush 280, 4 inch wall brush Coimbatore",
    "description": "AP TruCare Brush 280 is a contractor-preferred 4-inch wall paint brush offering high paint pick-up, even coat deposition, and sharp edge control across masonry and plastered walls.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Painting Tools",
    "price": "₹ 180.00",
    "sizes": [4],
    "sizePrices": { "4": 180 },
    "unit": " inch",
    "properties": [
      "High coverage per dip with rich filament volume",
      "Superior edge cutting for precision interior and exterior work",
      "Durable bristle bond minimizes shedding across multiple washes",
      "Genuine Asian Paints TruCare SKU 1057AS83122"
    ],
    "popular": false,
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": 93,
    "image": "https://static.asianpaints.com/content/dam/asian_paints/products/Tools/packshots/brush/1057AS83122-asian-paints.png",
    "slug": "ap-trucare-brush-280"
  },
  {
    "id": 9960,
    "name": "AP TruCare Brush 710",
    "seoTitle": "Asian Paints AP TruCare Brush 710 (4 Inch Wall Brush) | Buy Online",
    "seoDescription": "Buy genuine Asian Paints AP TruCare Brush 710 online. 4-inch 700-series brush with high-density filaments for superior pick-up and clean edge cutting.",
    "seoKeywords": "AP TruCare Brush 710, Asian Paints 710 brush, TruCare 4 inch brush Coimbatore",
    "description": "AP TruCare Brush 710 belongs to Asian Paints' popular 700-series 4-inch brush range, built with high-quality filaments for smooth paint transfer and reliable edge cutting.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Painting Tools",
    "price": "₹ 175.00",
    "sizes": [4],
    "sizePrices": { "4": 175 },
    "unit": " inch",
    "properties": [
      "High coverage per dip from 700-series filament architecture",
      "Superior edge cutting for crisp interior and exterior trims",
      "Consistent paint release minimizes splatter and rework",
      "Genuine Asian Paints TruCare SKU 1057AI54122"
    ],
    "popular": false,
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": 102,
    "image": "https://static.asianpaints.com/content/dam/asian_paints/products/Tools/packshots/brush/1057AI54122-asian-paints.png",
    "slug": "ap-trucare-brush-710"
  },
  {
    "id": 9961,
    "name": "AP TruCare Brush 740",
    "seoTitle": "Asian Paints AP TruCare Brush 740 (4 Inch Wall Brush) | Buy Online",
    "seoDescription": "Buy Asian Paints AP TruCare Brush 740 online. 4-inch high-filament brush delivering superior edge cutting, high coverage per dip & smooth deposition.",
    "seoKeywords": "AP TruCare Brush 740, Asian Paints 740 brush price, 4 inch wall paint brush Coimbatore",
    "description": "AP TruCare Brush 740 is a 4-inch professional painting brush engineered for excellent paint loading, smooth flow across walls, and superior edge cutting on emulsions and primers.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Painting Tools",
    "price": "₹ 190.00",
    "sizes": [4],
    "sizePrices": { "4": 190 },
    "unit": " inch",
    "properties": [
      "High coverage per dip with responsive fine filaments",
      "Superior edge cutting for sharp architectural lines",
      "Suitable for both interior luxury emulsions and exterior coatings",
      "Genuine Asian Paints TruCare SKU 1057AI56122"
    ],
    "popular": false,
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": 111,
    "image": "https://static.asianpaints.com/content/dam/asian_paints/products/Tools/packshots/brush/1057AI56122-asian-paints.png",
    "slug": "ap-trucare-brush-740"
  },
  {
    "id": 9962,
    "name": "AP TruCare Brush 765",
    "seoTitle": "Asian Paints AP TruCare Brush 765 (4 Inch Wall Brush) | Buy Online",
    "seoDescription": "Buy genuine Asian Paints AP TruCare Brush 765 4-inch paint brush online. High paint pick-up, smooth deposition & superior edge cutting.",
    "seoKeywords": "AP TruCare Brush 765, Asian Paints Brush 765, 4 inch painting brush Coimbatore",
    "description": "AP TruCare Brush 765 is a 4-inch TruCare series brush designed for painters who want fast coverage per dip, smooth emulsion laydown, and clean cutting-in control.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Painting Tools",
    "price": "₹ 210.00",
    "sizes": [4],
    "sizePrices": { "4": 210 },
    "unit": " inch",
    "properties": [
      "High coverage per dip for faster wall completion",
      "Superior edge cutting with neatly trimmed filament tips",
      "Comfortable contoured handle for interior and exterior shifts",
      "Genuine Asian Paints TruCare SKU 1057AI58122"
    ],
    "popular": false,
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": 95,
    "image": "https://static.asianpaints.com/content/dam/asian_paints/products/Tools/packshots/brush/1057AI58122-asian-paints.png",
    "slug": "ap-trucare-brush-765"
  },
  {
    "id": 9963,
    "name": "AP TruCare Brush 770",
    "seoTitle": "Asian Paints AP TruCare Brush 770 (4 Inch Wall Brush) | Buy Online",
    "seoDescription": "Buy genuine Asian Paints AP TruCare Brush 770 online. Popular 4-inch wall brush featuring high-density filaments for superior edge cutting & high coverage per dip.",
    "seoKeywords": "AP TruCare Brush 770, Asian Paints 770 brush price, 4 inch TruCare wall brush Coimbatore",
    "description": "AP TruCare Brush 770 is one of Asian Paints' most trusted 4-inch brushes, engineered with high-quality filaments for generous paint pick-up, streak-free deposition, and crisp edge cutting.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Painting Tools",
    "price": "₹ 225.00",
    "sizes": [4],
    "sizePrices": { "4": 225 },
    "unit": " inch",
    "properties": [
      "High coverage per dip with densely packed TruCare filaments",
      "Superior edge cutting for Royale, Apcolite, and Apex walls",
      "Low bristle loss and effortless rinsing after water-based jobs",
      "Genuine Asian Paints TruCare SKU 1057AI59122"
    ],
    "popular": true,
    "isAuthorised": true,
    "rating": 4.9,
    "reviews": 224,
    "image": "https://static.asianpaints.com/content/dam/asian_paints/products/Tools/packshots/brush/1057AI59122-asian-paints.png",
    "slug": "ap-trucare-brush-770"
  },
  {
    "id": 9964,
    "name": "AP TruCare Brush 770 Baked",
    "seoTitle": "Asian Paints AP TruCare Brush 770 Baked (4 Inch Brush) | Buy Online",
    "seoDescription": "Buy Asian Paints AP TruCare Brush 770 Baked 4-inch brush online. Heat-set baked bristles for superior stiffness, high coverage per dip & smooth deposition.",
    "seoKeywords": "AP TruCare Brush 770 Baked, Asian Paints baked bristle brush, 4 inch TruCare brush Coimbatore",
    "description": "AP TruCare Brush 770 Baked upgrades the 770 series with baked, shape-retaining filaments that hold superior spring and deliver crisp edge cutting across interior and exterior walls.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Painting Tools",
    "price": "₹ 245.00",
    "sizes": [4],
    "sizePrices": { "4": 245 },
    "unit": " inch",
    "properties": [
      "Baked bristle treatment retains straight alignment and snap over time",
      "High coverage per dip with clean, even paint release",
      "Superior edge cutting for interior and exterior finishes",
      "Genuine Asian Paints TruCare SKU 1057AN09122"
    ],
    "popular": true,
    "isAuthorised": true,
    "rating": 4.9,
    "reviews": 138,
    "image": "https://static.asianpaints.com/content/dam/asian_paints/products/Tools/packshots/brush/1057AN09122-asian-paints.png",
    "slug": "ap-trucare-brush-770-baked"
  },
  {
    "id": 9965,
    "name": "AP TruCare Brush 790",
    "seoTitle": "Asian Paints AP TruCare Brush 790 (5 Inch Wall Brush) | Buy Online",
    "seoDescription": "Buy genuine Asian Paints AP TruCare Brush 790 5-inch wide wall brush online at ₹300. High-capacity filaments for fast interior & exterior painting and sharp edge cutting.",
    "seoKeywords": "AP TruCare Brush 790, Asian Paints 5 inch brush price, wide wall paint brush Coimbatore",
    "description": "AP TruCare Brush 790 is a wide 5-inch heavy-capacity wall brush from Asian Paints featuring high-quality filaments for maximum coverage per dip, smooth deposition, and superior edge cutting.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Painting Tools",
    "price": "₹ 300.00",
    "sizes": [5],
    "sizePrices": { "5": 300 },
    "unit": " inch",
    "properties": [
      "Extra-wide 5-inch bristle head accelerates large wall & exterior coats",
      "High coverage per dip with smooth, uniform paint deposition",
      "Superior edge cutting for interior emulsions and exterior masonry",
      "Genuine Asian Paints TruCare SKU 1057AI60122"
    ],
    "popular": true,
    "isAuthorised": true,
    "rating": 4.9,
    "reviews": 182,
    "image": "https://static.asianpaints.com/content/dam/asian_paints/products/Tools/packshots/brush/1057AI60122-asian-paints.png",
    "slug": "ap-trucare-brush-790"
  },
  {
    "id": 9966,
    "name": "TruCare Elite Roller 1000",
    "seoTitle": "Asian Paints TruCare Elite Roller 1000 (9 Inch Luxury Interior Roller)",
    "seoDescription": "Buy genuine Asian Paints TruCare Elite Roller 1000 9-inch luxury interior felt roller online. Best-in-class super smooth finish and coverage for Royale luxury walls.",
    "seoKeywords": "Asian Paints Elite Roller 1000, TruCare Elite Roller 1000 price, 9 inch luxury felt roller, Royale paint roller Coimbatore",
    "description": "Asian Paints TruCare Elite Roller 1000 is a flagship 9-inch luxury interior felt roller with medium pile designed to deliver best-in-class super smooth finish and maximum coverage on luxury interior emulsions.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Painting Tools",
    "price": "₹ 600.00",
    "sizes": [9],
    "sizePrices": { "9": 600 },
    "unit": " inch",
    "properties": [
      "Flagship 9-inch luxury interior felt roller for Royale & luxury emulsions",
      "Medium-pile high-density felt delivers best-in-class super smooth finish",
      "Superior paint loading and low-splatter transfer across wide walls",
      "Genuine Asian Paints TruCare SKU 1057AN06122"
    ],
    "popular": true,
    "isAuthorised": true,
    "rating": 4.9,
    "reviews": 214,
    "image": "https://static.asianpaints.com/content/dam/asian_paints/products/Tools/packshots/roller/1057AN06122-asian-paints.png",
    "slug": "trucare-elite-roller-1000"
  },
  {
    "id": 9967,
    "name": "TruCare Elite Roller 600",
    "seoTitle": "Asian Paints TruCare Elite Roller 600 (9 Inch Luxury Exterior Roller)",
    "seoDescription": "Buy Asian Paints TruCare Elite Roller 600 9-inch luxury exterior felt roller online. Long-pile high-endurance exterior roller for Apex Ultima & rough facades.",
    "seoKeywords": "Asian Paints Elite Roller 600, 9 inch luxury exterior roller, Apex Ultima paint roller Coimbatore",
    "description": "Asian Paints TruCare Elite Roller 600 is a 9-inch luxury exterior felt roller featuring long pile fibers engineered for best-in-class coverage, thick film build, and extreme endurance on exterior facades.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Painting Tools",
    "price": "₹ 550.00",
    "sizes": [9],
    "sizePrices": { "9": 550 },
    "unit": " inch",
    "properties": [
      "9-inch luxury exterior felt roller built for demanding outdoor facades",
      "Long-pile fabric reaches deep into textured cement plaster and grooves",
      "Higher endurance sleeve maintains resilience over multi-storey projects",
      "Genuine Asian Paints TruCare SKU 1057AN07122"
    ],
    "popular": true,
    "isAuthorised": true,
    "rating": 4.9,
    "reviews": 148,
    "image": "https://static.asianpaints.com/content/dam/asian_paints/products/Tools/packshots/roller/1057AN07122-asian-paints.png",
    "slug": "trucare-elite-roller-600"
  },
  {
    "id": 9968,
    "name": "TruCare Roller 990+",
    "seoTitle": "Asian Paints TruCare Roller 990+ (9 Inch Premium Interior Felt Roller)",
    "seoDescription": "Buy genuine Asian Paints TruCare Roller 990+ 9-inch premium interior felt roller. Smooth finish on smooth and undulated walls for Royale & Apcolite emulsions.",
    "seoKeywords": "Asian Paints Roller 990+, TruCare Roller 990 plus, 9 inch premium interior felt roller Coimbatore",
    "description": "Asian Paints TruCare Roller 990+ is a 9-inch premium interior felt roller engineered to glide evenly over both smooth putty walls and lightly undulated plaster for a crisp, uniform finish.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Painting Tools",
    "price": "₹ 340.00",
    "sizes": [9],
    "sizePrices": { "9": 340 },
    "unit": " inch",
    "properties": [
      "9-inch premium interior felt roller for smooth & undulated walls",
      "Consistent paint release eliminates visible stipple and roller tracks",
      "Heavy-duty rust-free steel frame with ergonomic grip handle",
      "Genuine Asian Paints TruCare SKU 1057AA15122"
    ],
    "popular": true,
    "isAuthorised": true,
    "rating": 4.9,
    "reviews": 165,
    "image": "https://static.asianpaints.com/content/dam/asian_paints/products/Tools/packshots/roller/1057AA15122-asian-paints.png",
    "slug": "trucare-roller-990-plus"
  },
  {
    "id": 9969,
    "name": "TruCare Roller 950+",
    "seoTitle": "Asian Paints TruCare Roller 950+ (9 Inch Premium Interior Felt Roller)",
    "seoDescription": "Buy genuine Asian Paints TruCare Roller 950+ 9-inch premium interior felt roller at ₹300. Ultra-smooth finish designed for smooth interior putty & emulsion walls.",
    "seoKeywords": "Asian Paints Roller 950+, TruCare Roller 950 plus price, 9 inch felt paint roller Coimbatore",
    "description": "Asian Paints TruCare Roller 950+ is a 9-inch premium interior felt roller tailored for smooth interior surfaces, delivering an ultra-smooth, silk-like finish with high coverage.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Painting Tools",
    "price": "₹ 300.00",
    "sizes": [9],
    "sizePrices": { "9": 300 },
    "unit": " inch",
    "properties": [
      "9-inch premium interior felt roller built for smooth plastered & putty walls",
      "Ultra-smooth low-stipple finish suited for Royale & Apcolite paints",
      "Minimal splatter keeps ceilings, skirting, and floors cleaner",
      "Genuine Asian Paints TruCare SKU 1057AI33122"
    ],
    "popular": true,
    "isAuthorised": true,
    "rating": 4.9,
    "reviews": 208,
    "image": "https://static.asianpaints.com/content/dam/asian_paints/products/Tools/packshots/roller/1057AI33122-asian-paints.png",
    "slug": "trucare-roller-950-plus"
  },
  {
    "id": 9970,
    "name": "TruCare Roller 800",
    "seoTitle": "Asian Paints TruCare Roller 800 (9 Inch Interior Felt Roller) | Buy Online",
    "seoDescription": "Buy genuine Asian Paints TruCare Roller 800 9-inch interior felt roller at ₹250. Smooth finish across smooth and undulated interior walls with low splatter.",
    "seoKeywords": "Asian Paints Roller 800, TruCare Roller 800 price, 9 inch felt roller Asian Paints Coimbatore",
    "description": "Asian Paints TruCare Roller 800 is India's bestselling 9-inch economy interior felt roller, delivering a smooth, uniform finish on both smooth and undulated interior walls.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Painting Tools",
    "price": "₹ 250.00",
    "sizes": [9],
    "sizePrices": { "9": 250 },
    "unit": " inch",
    "properties": [
      "9-inch economy interior felt roller suited for smooth and undulated walls",
      "Consistent smooth emulsion finish with strong value for money",
      "Threaded handle connects cleanly with TruCare 3m Extension Pole",
      "Genuine Asian Paints TruCare SKU 1057HN74122"
    ],
    "popular": true,
    "isAuthorised": true,
    "rating": 4.9,
    "reviews": 342,
    "image": "https://static.asianpaints.com/content/dam/asian_paints/products/Tools/packshots/roller/1057HN74122-asian-paints.png",
    "slug": "trucare-roller-800"
  },
  {
    "id": 9971,
    "name": "TruCare Roller 800 Advance",
    "seoTitle": "Asian Paints TruCare Roller 800 Advance (9 Inch Interior Felt Roller)",
    "seoDescription": "Buy Asian Paints TruCare Roller 800 Advance 9-inch interior felt roller online. Higher coverage per dip and longer life on smooth & undulated interior walls.",
    "seoKeywords": "Asian Paints Roller 800 Advance, TruCare 800 Advance roller, long life interior paint roller Coimbatore",
    "description": "Asian Paints TruCare Roller 800 Advance improves upon the classic 9-inch Roller 800 with higher paint coverage per dip and extended reusable sleeve life on smooth and undulated interior walls.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Painting Tools",
    "price": "₹ 280.00",
    "sizes": [9],
    "sizePrices": { "9": 280 },
    "unit": " inch",
    "properties": [
      "Higher coverage and longer sleeve life than standard economy rollers",
      "Smooth uniform finish on both level and slightly undulated walls",
      "Sturdy steel cage resists bending under continuous contractor use",
      "Genuine Asian Paints TruCare SKU 1057SR31122"
    ],
    "popular": true,
    "isAuthorised": true,
    "rating": 4.9,
    "reviews": 156,
    "image": "https://static.asianpaints.com/content/dam/asian_paints/products/Tools/packshots/roller/1057SR31122-asian-paints.png",
    "slug": "trucare-roller-800-advance"
  },
  {
    "id": 9972,
    "name": "TruCare Roller 590+",
    "seoTitle": "Asian Paints TruCare Roller 590+ (9 Inch Premium Exterior Felt Roller)",
    "seoDescription": "Buy Asian Paints TruCare Roller 590+ 9-inch premium exterior felt roller online. Long-pile sleeve engineered for rough and textured exterior walls & Apex paints.",
    "seoKeywords": "Asian Paints Roller 590+, TruCare exterior paint roller, 9 inch long pile roller Coimbatore",
    "description": "Asian Paints TruCare Roller 590+ is a 9-inch premium exterior felt roller with long pile fibers designed to deliver rich, even coverage over rough masonry and textured exterior walls.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Painting Tools",
    "price": "₹ 310.00",
    "sizes": [9],
    "sizePrices": { "9": 310 },
    "unit": " inch",
    "properties": [
      "9-inch premium exterior felt roller with deep long-pile fabric",
      "Ideal for rough cement plaster, textured elevations, and boundary walls",
      "High paint holding maximizes Apex Ultima, Apex & Ace film thickness",
      "Genuine Asian Paints TruCare SKU 1057AI53122"
    ],
    "popular": true,
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": 144,
    "image": "https://static.asianpaints.com/content/dam/asian_paints/products/Tools/packshots/roller/1057AI53122-asian-paints.png",
    "slug": "trucare-roller-590-plus"
  },
  {
    "id": 9973,
    "name": "TruCare Roller 580+",
    "seoTitle": "Asian Paints TruCare Roller 580+ (9 Inch Exterior Felt Roller - 9mm Pile)",
    "seoDescription": "Buy Asian Paints TruCare Roller 580+ 9-inch exterior felt roller with 9mm pile length. High coverage per dip on rough and textured exterior masonry walls.",
    "seoKeywords": "Asian Paints Roller 580+, TruCare 580 plus exterior roller, 9mm pile exterior roller Coimbatore",
    "description": "Asian Paints TruCare Roller 580+ is a 9-inch premium exterior felt roller engineered with a 9mm long pile for high paint pickup and dependable coverage on rough and textured exterior walls.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Painting Tools",
    "price": "₹ 290.00",
    "sizes": [9],
    "sizePrices": { "9": 290 },
    "unit": " inch",
    "properties": [
      "9mm long-pile felt sleeve penetrates textured exterior plaster effortlessly",
      "High coverage per dip reduces refilling stops on scaffolding",
      "Durable moisture-resistant core withstands prolonged exterior shifts",
      "Genuine Asian Paints TruCare SKU 1057AI52122"
    ],
    "popular": false,
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": 112,
    "image": "https://static.asianpaints.com/content/dam/asian_paints/products/Tools/packshots/roller/1057AI52122-asian-paints.png",
    "slug": "trucare-roller-580-plus"
  },
  {
    "id": 9974,
    "name": "TruCare Roller 960",
    "seoTitle": "Asian Paints TruCare Roller 960 (6 Inch Interior Felt Pencil Roller)",
    "seoDescription": "Buy Asian Paints TruCare Roller 960 6-inch interior felt pencil roller online. Medium pile with high paint holding for smooth & undulated walls and narrow spaces.",
    "seoKeywords": "Asian Paints Roller 960, TruCare 6 inch pencil roller, narrow interior wall roller Coimbatore",
    "description": "Asian Paints TruCare Roller 960 is a compact 6-inch economy interior felt pencil roller with medium pile, engineered for excellent paint holding and clean coverage across tight sections and undulated walls.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Painting Tools",
    "price": "₹ 165.00",
    "sizes": [6],
    "sizePrices": { "6": 165 },
    "unit": " inch",
    "properties": [
      "6-inch slender pencil roller accesses alcoves, beams, and narrow strips",
      "Medium-pile felt gives high paint holding over smooth & undulated walls",
      "Balanced lightweight frame eases overhead ceiling and border rolling",
      "Genuine Asian Paints TruCare SKU 1057H864122"
    ],
    "popular": false,
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": 94,
    "image": "https://static.asianpaints.com/content/dam/asian_paints/products/Tools/packshots/roller/1057H864122-asian-paints.png",
    "slug": "trucare-roller-960"
  },
  {
    "id": 9975,
    "name": "TruCare Roller 920",
    "seoTitle": "Asian Paints TruCare Roller 920 (6 Inch Economy Interior Felt Roller)",
    "seoDescription": "Buy Asian Paints TruCare Roller 920 6-inch interior felt roller online. Higher pile length suitable for rough, textured & uneven interior wall surfaces.",
    "seoKeywords": "Asian Paints Roller 920, TruCare 6 inch felt roller, textured wall roller Coimbatore",
    "description": "Asian Paints TruCare Roller 920 is a 6-inch economy interior felt roller featuring a higher pile length designed to deliver smooth, uniform coverage on rough and textured interior walls.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Painting Tools",
    "price": "₹ 155.00",
    "sizes": [6],
    "sizePrices": { "6": 155 },
    "unit": " inch",
    "properties": [
      "6-inch felt roller with higher pile length for rough and textured walls",
      "Delivers ultra-smooth emulsion transfer with minimal effort",
      "Compact width simplifies painting around windows and wardrobes",
      "Genuine Asian Paints TruCare SKU 1057AT76122"
    ],
    "popular": false,
    "isAuthorised": true,
    "rating": 4.7,
    "reviews": 82,
    "image": "https://static.asianpaints.com/content/dam/asian_paints/products/Tools/packshots/roller/1057AT76122-asian-paints.png",
    "slug": "trucare-roller-920"
  },
  {
    "id": 9976,
    "name": "TruCare Roller 740 (6 Inch Black Foam Roller)",
    "seoTitle": "Asian Paints TruCare Roller 740 (6 Inch Interior Black Foam Roller)",
    "seoDescription": "Buy Asian Paints TruCare Roller 740 6-inch interior black foam roller online. Ultra-smooth bubble-free finish with high endurance for doors, enamels & smooth walls.",
    "seoKeywords": "Asian Paints Roller 740, TruCare black foam roller 6 inch, bubble free enamel roller Coimbatore",
    "description": "Asian Paints TruCare Roller 740 is a 6-inch high-density interior black foam roller engineered for an ultra-smooth, bubble-free, zero-lint finish on doors, trim, primers, and glossy enamels.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Painting Tools",
    "price": "₹ 145.00",
    "sizes": [6],
    "sizePrices": { "6": 145 },
    "unit": " inch",
    "properties": [
      "6-inch high-density black foam sleeve for ultra-smooth bubble-free coats",
      "Zero lint shedding — ideal for enamels, primers, wooden doors, and panels",
      "Excellent endurance retains firm cell structure across repeated passes",
      "Genuine Asian Paints TruCare SKU 1057AT78122"
    ],
    "popular": true,
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": 139,
    "image": "https://static.asianpaints.com/content/dam/asian_paints/products/Tools/packshots/roller/1057AT78122-asian-paints.png",
    "slug": "trucare-roller-740"
  },
  {
    "id": 9977,
    "name": "TruCare Roller 720 (Interior Foam Roller)",
    "seoTitle": "Asian Paints TruCare Roller 720 Interior Foam Roller | Buy Online",
    "seoDescription": "Buy Asian Paints TruCare Roller 720 interior foam roller online. Ultra-smooth bubble-free finish with excellent endurance for flat walls, wood & primers.",
    "seoKeywords": "Asian Paints Roller 720, TruCare interior foam roller, smooth foam paint roller Coimbatore",
    "description": "Asian Paints TruCare Roller 720 is an interior fine-cell foam roller designed to lay down ultra-smooth, bubble-free finishes with excellent durability on smooth interior substrates.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Painting Tools",
    "price": "₹ 135.00",
    "sizes": [6],
    "sizePrices": { "6": 135 },
    "unit": " inch",
    "properties": [
      "Ultra-smooth bubble-free finish on flat interior walls and woodwork",
      "High-endurance foam resists crumbling during continuous application",
      "Thin uniform film transfer minimizes paint consumption",
      "Genuine Asian Paints TruCare SKU 1057H374122"
    ],
    "popular": false,
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": 87,
    "image": "https://static.asianpaints.com/content/dam/asian_paints/products/Tools/packshots/roller/1057H374122-asian-paints.png",
    "slug": "trucare-roller-720"
  },
  {
    "id": 9978,
    "name": "TruCare Roller 710 (6 Inch White Foam Roller)",
    "seoTitle": "Asian Paints TruCare Roller 710 (6 Inch Interior White Foam Roller)",
    "seoDescription": "Buy Asian Paints TruCare Roller 710 6-inch interior white foam roller online. Bubble-free ultra-smooth finish for wood, metal panels, doors & interior trims.",
    "seoKeywords": "Asian Paints Roller 710, TruCare white foam roller 6 inch, smooth door paint roller Coimbatore",
    "description": "Asian Paints TruCare Roller 710 is a 6-inch interior white foam roller designed for a glass-smooth, bubble-free finish with reliable endurance on flat doors, furniture, and interior surfaces.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Painting Tools",
    "price": "₹ 130.00",
    "sizes": [6],
    "sizePrices": { "6": 130 },
    "unit": " inch",
    "properties": [
      "6-inch fine white foam sleeve produces ultra-smooth bubble-free finishes",
      "Excellent endurance for water-based emulsions, acrylics, and primers",
      "Lint-free foam leaves zero fibers on glossy or satin coatings",
      "Genuine Asian Paints TruCare SKU 1057H865122"
    ],
    "popular": false,
    "isAuthorised": true,
    "rating": 4.7,
    "reviews": 74,
    "image": "https://static.asianpaints.com/content/dam/asian_paints/products/Tools/packshots/roller/1057H865122-asian-paints.png",
    "slug": "trucare-roller-710"
  },
  {
    "id": 9979,
    "name": "TruCare Kit 600 (6 Inch Interior Felt Painting Kit)",
    "seoTitle": "Asian Paints TruCare Kit 600 (6 Inch Interior Felt Painting Kit)",
    "seoDescription": "Buy Asian Paints TruCare Kit 600 6-inch interior felt roller painting kit online. High coverage per dip and super smooth finish for home interiors & DIY touch-ups.",
    "seoKeywords": "Asian Paints Kit 600, TruCare 6 inch felt painting kit, DIY interior roller kit Coimbatore",
    "description": "Asian Paints TruCare Kit 600 is a complete 6-inch interior felt roller painting kit engineered for high coverage per dip and a super-smooth wall finish across living rooms and bedrooms.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Painting Tools",
    "price": "₹ 220.00",
    "sizes": [6],
    "sizePrices": { "6": 220 },
    "unit": " inch",
    "properties": [
      "6-inch interior felt roller kit for super-smooth wall finishes",
      "High coverage per dip with controlled low-splatter paint release",
      "Compatible with TruCare Sleeve 600 replacement refills",
      "Genuine Asian Paints TruCare SKU 1057H863122"
    ],
    "popular": true,
    "isAuthorised": true,
    "rating": 4.9,
    "reviews": 131,
    "image": "https://static.asianpaints.com/content/dam/asian_paints/products/Tools/packshots/roller/1057H863122-asian-paints.png",
    "slug": "trucare-kit-600"
  },
  {
    "id": 9980,
    "name": "TruCare Kit 400 (4 Inch Interior Felt Painting Kit)",
    "seoTitle": "Asian Paints TruCare Kit 400 (4 Inch Interior Felt Painting Kit)",
    "seoDescription": "Buy Asian Paints TruCare Kit 400 4-inch interior felt painting kit online. Compact smooth-finish roller kit for corners, window frames, doors & tight interior areas.",
    "seoKeywords": "Asian Paints Kit 400, TruCare 4 inch felt roller kit, mini wall painting kit Coimbatore",
    "description": "Asian Paints TruCare Kit 400 is a nimble 4-inch interior felt painting kit offering high coverage per dip and a super-smooth finish in corners, window reveals, and narrow interior bands.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Painting Tools",
    "price": "₹ 175.00",
    "sizes": [4],
    "sizePrices": { "4": 175 },
    "unit": " inch",
    "properties": [
      "4-inch compact felt painting kit reaches corners and narrow strips easily",
      "High coverage per dip with super-smooth low-stipple interior finish",
      "Accepts economical TruCare Sleeve 400 felt refills",
      "Genuine Asian Paints TruCare SKU 1057H862122"
    ],
    "popular": true,
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": 119,
    "image": "https://static.asianpaints.com/content/dam/asian_paints/products/Tools/packshots/roller/1057H862122-asian-paints.png",
    "slug": "trucare-kit-400"
  },
  {
    "id": 9981,
    "name": "TruCare Sleeve 600 (6 Inch Interior Felt Refill)",
    "seoTitle": "Asian Paints TruCare Sleeve 600 (6 Inch Interior Felt Roller Refill)",
    "seoDescription": "Buy genuine Asian Paints TruCare Sleeve 600 6-inch felt roller refill online. High coverage per dip and super smooth finish for Kit 600 frames.",
    "seoKeywords": "Asian Paints Sleeve 600, 6 inch felt roller refill, TruCare roller sleeve Coimbatore",
    "description": "Asian Paints TruCare Sleeve 600 is the official 6-inch interior felt refill sleeve for Kit 600 frames, letting painters swap colours fast while preserving a super-smooth finish.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Painting Tools",
    "price": "₹ 105.00",
    "sizes": [6],
    "sizePrices": { "6": 105 },
    "unit": " inch",
    "properties": [
      "Genuine 6-inch felt kit refill for super-smooth interior surfaces",
      "High coverage per dip with zero stray lint fibers",
      "Slides cleanly onto TruCare Kit 600 and 6-inch roller handles",
      "Genuine Asian Paints TruCare SKU 1057HV74122"
    ],
    "popular": false,
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": 89,
    "image": "https://static.asianpaints.com/content/dam/asian_paints/products/Tools/packshots/roller/1057HV74122-asian-paints.png",
    "slug": "trucare-sleeve-600"
  },
  {
    "id": 9982,
    "name": "TruCare Sleeve 400 (4 Inch Interior Felt Refill)",
    "seoTitle": "Asian Paints TruCare Sleeve 400 (4 Inch Interior Felt Roller Refill)",
    "seoDescription": "Buy genuine Asian Paints TruCare Sleeve 400 4-inch interior felt roller refill online. Washable smooth-finish replacement sleeve for Kit 400.",
    "seoKeywords": "Asian Paints Sleeve 400, 4 inch felt roller refill, TruCare mini roller sleeve Coimbatore",
    "description": "Asian Paints TruCare Sleeve 400 is the genuine 4-inch felt refill sleeve designed for TruCare Kit 400 handles, delivering high coverage per dip and a super-smooth interior finish.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Painting Tools",
    "price": "₹ 80.00",
    "sizes": [4],
    "sizePrices": { "4": 80 },
    "unit": " inch",
    "properties": [
      "Genuine 4-inch interior felt painting refill for Kit 400 frames",
      "High coverage per dip and super-smooth finish on trims and walls",
      "Cost-effective multi-shade refill for contractors and DIYers",
      "Genuine Asian Paints TruCare SKU 1057HV73122"
    ],
    "popular": false,
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": 96,
    "image": "https://static.asianpaints.com/content/dam/asian_paints/products/Tools/packshots/roller/1057HV73122-asian-paints.png",
    "slug": "trucare-sleeve-400"
  },
  {
    "id": 9983,
    "name": "TruStar+ Waterproof Paper",
    "seoTitle": "Asian Paints TruStar+ Waterproof Silicon Carbide Sandpaper | Buy Online",
    "seoDescription": "Buy genuine Asian Paints TruStar+ Waterproof Silicon Carbide Sanding Paper (80 to 400 Grit). Premium fast-cutting abrasive sheet for smooth walls & wood finishes.",
    "seoKeywords": "Asian Paints TruStar+ Waterproof Paper, TruStar sandpaper price, silicon carbide waterproof paper Coimbatore",
    "description": "Asian Paints TruStar+ Waterproof Paper is a premium silicon carbide grain waterproof sanding paper engineered for fast cutting, proper grip, and superior surface smoothness on walls and wood.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Painting Tools",
    "price": "₹ 24.00",
    "sizes": [80, 120, 180, 220, 320, 400],
    "sizePrices": { "80": 26, "120": 24, "180": 24, "220": 24, "320": 26, "400": 28 },
    "unit": " Grit",
    "properties": [
      "Premium silicon carbide grains deliver fast cutting and uniform wall finish",
      "Waterproof backing resists tearing during wet or dry sanding",
      "Proper grip and anti-clog performance provide greater coverage per sheet",
      "Genuine Asian Paints TruStar SKU 6718AM19122"
    ],
    "popular": true,
    "isAuthorised": true,
    "rating": 4.9,
    "reviews": 154,
    "image": "https://static.asianpaints.com/content/dam/asian_paints/products/Tools/packshots/sanding-paper/6718AL99122-asian-paints.png",
    "slug": "trustar-plus-waterproof-paper"
  },
  {
    "id": 9984,
    "name": "TruStar Waterproof Paper",
    "seoTitle": "Asian Paints TruStar Waterproof Sandpaper (80 to 400 Grit) | Buy Online",
    "seoDescription": "Buy Asian Paints TruStar Waterproof Silicon Carbide Sandpaper online. Strong grain bond waterproof abrasive paper for wall putty, wood & metal prep.",
    "seoKeywords": "Asian Paints TruStar Waterproof Paper, waterproof emery paper, putty sanding paper Coimbatore",
    "description": "Asian Paints TruStar Waterproof Paper features a strong silicon carbide grain bond engineered for fast cutting, steady hand grip, and value-for-money wet or dry sanding.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Painting Tools",
    "price": "₹ 20.00",
    "sizes": [80, 120, 180, 220, 320, 400],
    "sizePrices": { "80": 22, "120": 20, "180": 20, "220": 20, "320": 22, "400": 24 },
    "unit": " Grit",
    "properties": [
      "Strong silicon carbide grain bond for fast, even sanding",
      "Waterproof construction suited for wet and dry surface preparation",
      "Proper hand grip and high value for residential & commercial sites",
      "Genuine Asian Paints TruStar SKU 6718AL99122"
    ],
    "popular": true,
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": 168,
    "image": "https://static.asianpaints.com/content/dam/asian_paints/products/Tools/packshots/sanding-paper/6718AM19122-asian-paints-1.png",
    "slug": "trustar-waterproof-paper"
  },
  {
    "id": 9985,
    "name": "TruStar Latex Paper",
    "seoTitle": "Asian Paints TruStar Latex Wet Sanding Paper (180 to 600 Grit)",
    "seoDescription": "Buy Asian Paints TruStar Latex Paper online. Silicon carbide latex wet sanding sheet specially designed for automotive body prep and fine wooden finishes.",
    "seoKeywords": "Asian Paints TruStar Latex Paper, automotive wet sanding paper, wood polish sanding sheet Coimbatore",
    "description": "Asian Paints TruStar Latex Paper is a flexible silicon carbide grain wet sanding paper built on latex-impregnated backing, specifically formulated for automotive refinishing and fine wooden surfaces.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Painting Tools",
    "price": "₹ 28.00",
    "sizes": [180, 220, 320, 400, 600],
    "sizePrices": { "180": 28, "220": 28, "320": 30, "400": 30, "600": 32 },
    "unit": " Grit",
    "properties": [
      "Flexible latex paper backing prevents edge curling during wet sanding",
      "Sharp silicon carbide grains built for automotive and WoodTech PU prep",
      "Fast cutting with proper grip and minimal swirl marks",
      "Genuine Asian Paints TruStar SKU 6718AM19123"
    ],
    "popular": false,
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": 92,
    "image": "https://static.asianpaints.com/content/dam/asian_paints/products/Tools/packshots/sanding-paper/6718AM19123-asian-paints.png",
    "slug": "trustar-latex-paper"
  },
  {
    "id": 9986,
    "name": "TruStar White Paper",
    "seoTitle": "Asian Paints TruStar White Paper (Wet & Dry Silicon Carbide Sandpaper)",
    "seoDescription": "Buy Asian Paints TruStar White Paper online. Multi-surface silicon carbide wet & dry sanding paper with strong grain bond and anti-loading performance.",
    "seoKeywords": "Asian Paints TruStar White Paper, white sandpaper for wall putty, wet and dry sanding sheet Coimbatore",
    "description": "Asian Paints TruStar White Paper is a multi-surface silicon carbide wet and dry sanding paper with strong grain bonding that delivers a clean, non-staining sanding finish on white putty and wood.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Painting Tools",
    "price": "₹ 22.00",
    "sizes": [120, 180, 220, 320, 400],
    "sizePrices": { "120": 22, "180": 22, "220": 22, "320": 24, "400": 24 },
    "unit": " Grit",
    "properties": [
      "Strong silicon carbide grain bond for multi-surface wet and dry sanding",
      "White anti-loading stearate face prevents dark pigment streaks on putty",
      "Fast cutting with comfortable hand grip and high value for money",
      "Genuine Asian Paints TruStar SKU 6718HA58122"
    ],
    "popular": true,
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": 117,
    "image": "https://static.asianpaints.com/content/dam/asian_paints/products/Tools/packshots/sanding-paper/6718HA58122-asian-paints.png",
    "slug": "trustar-white-paper"
  },
  {
    "id": 9987,
    "name": "TruStar Dry Paper",
    "seoTitle": "Asian Paints TruStar Dry Paper (Aluminium Oxide Sandpaper) | Buy Online",
    "seoDescription": "Buy Asian Paints TruStar Dry Paper online. Tough aluminium oxide dry sanding paper delivering high coverage, strong grain bond & effortless wall/wood prep.",
    "seoKeywords": "Asian Paints TruStar Dry Paper, aluminium oxide sandpaper, dry wall sanding sheet Coimbatore",
    "description": "Asian Paints TruStar Dry Paper is a tough aluminium oxide grain dry sanding paper designed to save time and labor while providing maximum coverage and a consistent finish.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Painting Tools",
    "price": "₹ 18.00",
    "sizes": [60, 80, 100, 120, 150, 180],
    "sizePrices": { "60": 20, "80": 18, "100": 18, "120": 18, "150": 18, "180": 18 },
    "unit": " Grit",
    "properties": [
      "Tough aluminium oxide abrasive grains built for dry wall and wood sanding",
      "High coverage and strong grain bond save time and contractor labor",
      "Proper grip backing stays flat on hand sanding blocks",
      "Genuine Asian Paints TruStar SKU 6718AQ23122"
    ],
    "popular": false,
    "isAuthorised": true,
    "rating": 4.7,
    "reviews": 84,
    "image": "https://static.asianpaints.com/content/dam/asian_paints/products/Tools/packshots/sanding-paper/6718AQ23122-asian-paints.png",
    "slug": "trustar-dry-paper"
  },
  {
    "id": 9988,
    "name": "TruStar Cloth Roll Flexi",
    "seoTitle": "Asian Paints TruStar Cloth Roll Flexi (Abrasive Sanding Roll) | Buy Online",
    "seoDescription": "Buy Asian Paints TruStar Cloth Roll Flexi online. Strong grain bond flexible cloth sanding roll for cleaning exterior walls, metallic surfaces & wooden substrates.",
    "seoKeywords": "Asian Paints TruStar Cloth Roll Flexi, flexible emery cloth roll, metal & wood sanding roll Coimbatore",
    "description": "Asian Paints TruStar Cloth Roll Flexi is a premium flexible cloth abrasive roll with strong grain bond engineered for minimal effort and easy scraping on exterior walls, metal grills, and pre-sealer wood.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Painting Tools",
    "price": "₹ 650.00",
    "sizes": [80, 100, 120, 150, 180],
    "sizePrices": { "80": 680, "100": 660, "120": 650, "150": 650, "180": 650 },
    "unit": " Grit",
    "properties": [
      "Flexible strong grain bond cloth roll conforms cleanly around metal & wood curves",
      "Fast cutting action removes old paint and rust with minimal clogging",
      "Ideal for cleaning exteriors, metallic surfaces, and pre-sealer woodwork",
      "Genuine Asian Paints TruStar SKU 6718HA79122"
    ],
    "popular": true,
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": 106,
    "image": "https://static.asianpaints.com/content/dam/asian_paints/products/Tools/packshots/sanding-paper/6718HA79122-asian-paints.png",
    "slug": "trustar-cloth-roll-flexi"
  },
  {
    "id": 9989,
    "name": "TruStar Cloth Roll Premium & Next",
    "seoTitle": "Asian Paints TruStar Cloth Roll Premium & Next | Heavy-Duty Sanding Roll",
    "seoDescription": "Buy Asian Paints TruStar Cloth Roll Premium & Next online. Heavy-duty strong grain bond cloth sanding roll to strip old paint from exterior walls, metal & wood.",
    "seoKeywords": "Asian Paints TruStar Cloth Roll Premium, heavy duty emery cloth roll, exterior paint stripping roll Coimbatore",
    "description": "Asian Paints TruStar Cloth Roll Premium & Next is a heavy-duty strong grain bond cloth roll built to rapidly strip old flaking paint and rust from exterior walls, metal gates, and wooden frames.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Painting Tools",
    "price": "₹ 720.00",
    "sizes": [60, 80, 100, 120, 150],
    "sizePrices": { "60": 750, "80": 740, "100": 720, "120": 720, "150": 720 },
    "unit": " Grit",
    "properties": [
      "Superior quality strong grain bond cloth roll handles tough exterior scraping",
      "Fast cutting abrasive strips old coatings from walls, wood, and steel",
      "Tear-to-length roll offers excellent grip and contractor value",
      "Genuine Asian Paints TruStar SKU 6718AN55122"
    ],
    "popular": false,
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": 88,
    "image": "https://static.asianpaints.com/content/dam/asian_paints/products/Tools/packshots/sanding-paper/6718AN55122-asian-paints.png",
    "slug": "trustar-cloth-roll-premium-next"
  },
  {
    "id": 9990,
    "name": "TruStar Paper Roll",
    "seoTitle": "Asian Paints TruStar Paper Roll (Abrasive Sanding Roll) | Buy Online",
    "seoDescription": "Buy Asian Paints TruStar Paper Roll online. Strong grain bond paper-backed sanding roll for light, fast wall putty smoothing and wood prep.",
    "seoKeywords": "Asian Paints TruStar Paper Roll, putty sanding paper roll, abrasive paper roll Coimbatore",
    "description": "Asian Paints TruStar Paper Roll is a superior paper-backed continuous abrasive roll featuring strong grain bonding for effortless loading, fast cutting, and smooth wall putty leveling.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Painting Tools",
    "price": "₹ 520.00",
    "sizes": [80, 100, 120, 150, 180],
    "sizePrices": { "80": 540, "100": 530, "120": 520, "150": 520, "180": 520 },
    "unit": " Grit",
    "properties": [
      "Strong grain bond paper backing roll for fast, light sanding work",
      "Minimal loading design prevents putty dust buildup",
      "Economical contractor roll cuts cleanly to fit hand blocks and sanders",
      "Genuine Asian Paints TruStar SKU 6718HA96122"
    ],
    "popular": false,
    "isAuthorised": true,
    "rating": 4.7,
    "reviews": 76,
    "image": "https://static.asianpaints.com/content/dam/asian_paints/products/Tools/packshots/sanding-paper/6718HA96122-asian-paints.png",
    "slug": "trustar-paper-roll"
  },
  {
    "id": 9991,
    "name": "TruCare Painting Tray 960",
    "seoTitle": "Asian Paints TruCare Painting Tray 960 (9 Inch Roller Tray) | Buy Online",
    "seoDescription": "Buy genuine Asian Paints TruCare Painting Tray 960 online. Heavy-duty ribbed roller tray reduces paint wastage and removes excess paint evenly.",
    "seoKeywords": "Asian Paints TruCare Painting Tray 960, TruCare paint roller tray, 9 inch paint tray Coimbatore",
    "description": "Asian Paints TruCare Painting Tray 960 is a sturdy, splash-resistant paint roller tray engineered to reduce paint wastage and evenly strip excess paint off 4-inch, 6-inch, and 9-inch rollers.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Painting Tools",
    "price": "₹ 150.00",
    "sizes": [9],
    "sizePrices": { "9": 150 },
    "unit": " inch",
    "properties": [
      "Reduces paint wastage with deep reservoir and sloped return well",
      "Textured ribbed ramp removes excess paint cleanly for zero drips",
      "Fits TruCare 4-inch, 6-inch, and 9-inch rollers effortlessly",
      "Genuine Asian Paints TruCare SKU 1057H155122"
    ],
    "popular": true,
    "isAuthorised": true,
    "rating": 4.9,
    "reviews": 164,
    "image": "https://static.asianpaints.com/content/dam/asian_paints/products/Tools/packshots/ancillaries/1057H155122-asian-paints.png",
    "slug": "trucare-painting-tray-960"
  },
  {
    "id": 9992,
    "name": "TruCare Extension Pole (3 Meter)",
    "seoTitle": "Asian Paints TruCare 3 Meter Stainless Steel Extension Pole | Buy Online",
    "seoDescription": "Buy genuine Asian Paints TruCare 3 Meter Telescopic Extension Pole online. Stainless steel telescopic pole for safe, ladder-free ceiling & high-wall roller painting.",
    "seoKeywords": "Asian Paints Extension Pole, TruCare 3 meter extension pole, telescopic paint roller pole Coimbatore",
    "description": "Asian Paints TruCare 3 Meter Extension Pole features a durable stainless steel body with a smooth telescopic lock design, pairing with TruCare rollers to reach tall walls and ceilings safely.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Painting Tools",
    "price": "₹ 650.00",
    "sizes": [3],
    "sizePrices": { "3": 650 },
    "unit": " m",
    "properties": [
      "Stainless steel telescopic body extends up to 3 meters with rigid stability",
      "Eliminates frequent ladder climbing during ceiling and elevation painting",
      "Fits TruCare Roller 800, 950+, 990+, Elite 1000 & SmartCare handles",
      "Genuine Asian Paints TruCare SKU 1057HS54122"
    ],
    "popular": true,
    "isAuthorised": true,
    "rating": 4.9,
    "reviews": 149,
    "image": "https://static.asianpaints.com/content/dam/asian_paints/products/Tools/packshots/ancillaries/1057HS54122-asian-paints.png",
    "slug": "trucare-extension-pole-3m"
  },
  {
    "id": 9993,
    "name": "SmartCare 6-Inch Roller Handle 120",
    "seoTitle": "Asian Paints SmartCare 6-Inch Roller Handle 120 | Buy Online",
    "seoDescription": "Buy genuine Asian Paints SmartCare 6-Inch Handle 120 online. Sturdy ergonomic roller handle designed for 6-inch sleeves, waterproofing & interior rollers.",
    "seoKeywords": "Asian Paints SmartCare 6 inch handle 120, TruCare roller handle, 6 inch paint roller frame Coimbatore",
    "description": "Asian Paints SmartCare 6-Inch Roller Handle 120 is an official heavy-duty roller frame with an ergonomic grip engineered to hold 6-inch felt and waterproofing roller sleeves securely.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Painting Tools",
    "price": "₹ 120.00",
    "sizes": [6],
    "sizePrices": { "6": 120 },
    "unit": " inch",
    "properties": [
      "Heavy-duty 6-inch roller frame built for TruCare & SmartCare sleeves",
      "Ergonomic non-slip grip with socket compatible with 3m Extension Pole",
      "Corrosion-resistant steel rod maintains steady rolling pressure",
      "Genuine Asian Paints SmartCare SKU 10571657122"
    ],
    "popular": false,
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": 83,
    "image": "https://static.asianpaints.com/content/dam/asian_paints/products/Tools/packshots/ancillaries/10571657122-asian-paints.png",
    "slug": "smartcare-6-inch-roller-handle-120"
  },
  {
    "id": 9994,
    "name": "TruCare Masking Roll",
    "seoTitle": "Asian Paints TruCare Masking Roll (Furniture Protection Film) | Buy Online",
    "seoDescription": "Buy genuine Asian Paints TruCare Masking Roll online. Reusable protective plastic film for masking furniture, wardrobes, windows & household items while painting.",
    "seoKeywords": "Asian Paints TruCare Masking Roll, furniture masking plastic sheet, painting protection roll Coimbatore",
    "description": "Asian Paints TruCare Masking Roll is a reusable protective plastic masking film engineered to cleanly cover furniture, wardrobes, switches, and household items against paint drips and dust.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Painting Tools",
    "price": "₹ 280.00",
    "sizes": [1],
    "sizePrices": { "1": 280 },
    "unit": "Roll",
    "properties": [
      "Reusable protective plastic film shields sofas, beds, and cabinets",
      "Prevents paint splatter, mist, and putty sanding dust on household items",
      "Quick one-person unroll and drape speeds up room preparation",
      "Genuine Asian Paints TruCare SKU 1057HA37122"
    ],
    "popular": true,
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": 115,
    "image": "https://static.asianpaints.com/content/dam/asian_paints/products/Tools/listing-page/tools-ancillaries-thumbnail-asian-paints.jpeg",
    "slug": "trucare-masking-roll"
  },
  {
    "id": 9995,
    "name": "TruCare Floor Sheet",
    "seoTitle": "Asian Paints TruCare Floor Sheet (Cotton-Backed Drop Sheet) | Buy Online",
    "seoDescription": "Buy genuine Asian Paints TruCare Floor Sheet online. Reusable floor protection cover with a cotton layer for added anti-slip grip during home painting.",
    "seoKeywords": "Asian Paints TruCare Floor Sheet, reusable painting floor cover, drop cloth Asian Paints Coimbatore",
    "description": "Asian Paints TruCare Floor Sheet is a heavy-duty reusable sheet for covering marble, tiles, and wooden floors while painting, backed with a cotton layer for superior anti-slip floor grip.",
    "brand": "Asian Paints",
    "topCategory": "Home Paint",
    "subCategory": "Painting Tools",
    "price": "₹ 260.00",
    "sizes": [1],
    "sizePrices": { "1": 260 },
    "unit": "piece",
    "properties": [
      "Reusable heavy-duty protective sheet guards tiles, marble & wood floors",
      "Cotton backing layer adds safe anti-slip grip under ladders and footsteps",
      "Prevents paint spills, putty splashes, and dust from staining flooring",
      "Genuine Asian Paints TruCare SKU 1057HA38122"
    ],
    "popular": true,
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": 97,
    "image": "https://static.asianpaints.com/content/dam/asian_paints/products/Tools/listing-page/tools-ancillaries-thumbnail-asian-paints.jpeg",
    "slug": "trucare-floor-sheet"
  },
  {
    "id": 9996,
    "name": "TruCare Wood Sander W-01",
    "seoTitle": "Asian Paints TruCare Wood Sander W-01 (Random Orbital Sander) | Buy Online",
    "seoDescription": "Buy genuine Asian Paints TruCare Wood Sander W-01 online at ₹7,000. Lightweight random orbital wood sanding machine with built-in dust filter for smooth finishes.",
    "seoKeywords": "Asian Paints TruCare Wood Sander W-01, random orbital wood sander price, TruCare sander Coimbatore",
    "description": "Asian Paints TruCare Wood Sander W-01 is a lightweight random orbital sanding machine with an integrated dust filter, ideal for preparing wooden doors, furniture, and veneers for WoodTech PU and polish finishes.",
    "brand": "Asian Paints",
    "topCategory": "Power Tools",
    "subCategory": "Power Tools",
    "price": "₹ 7000.00",
    "sizes": [1],
    "sizePrices": { "1": 7000 },
    "unit": "piece",
    "properties": [
      "Random orbital action delivers swirl-free smooth wood preparation",
      "Integrated dust filter keeps workshops and interiors cleaner",
      "Lightweight ergonomic grip reduces fatigue during prolonged wood prep",
      "Genuine Asian Paints TruCare SKU 5057HS85100"
    ],
    "popular": true,
    "isAuthorised": true,
    "rating": 4.9,
    "reviews": 89,
    "image": "https://static.asianpaints.com/content/dam/asian_paints/products/Tools/packshots/mech-tools/5057HS85100-asian-paints.png",
    "slug": "trucare-wood-sander-w-01"
  },
  {
    "id": 9997,
    "name": "TruCare Graco GX19 Airless Paint Sprayer",
    "seoTitle": "Asian Paints TruCare Graco GX19 Multipurpose Airless Sprayer | Buy Online",
    "seoDescription": "Buy Asian Paints TruCare Graco GX19 Multipurpose Airless Sprayer online. All-in-one contractor sprayer for interior, exterior & wood finishes with faster turnaround.",
    "seoKeywords": "Asian Paints TruCare Graco GX19, airless paint sprayer price India, Graco GX19 Coimbatore",
    "description": "Asian Paints TruCare Graco GX19 is a professional all-in-one multipurpose airless sprayer for interior walls, exterior facades, and wood finishes, delivering superior atomization and faster job turnaround.",
    "brand": "Asian Paints",
    "topCategory": "Power Tools",
    "subCategory": "Power Tools",
    "price": "₹ 82000.00",
    "sizes": [1],
    "sizePrices": { "1": 82000 },
    "unit": "piece",
    "properties": [
      "Multipurpose airless sprayer for interior, exterior, and wood coatings",
      "Delivers ultra-uniform factory-grade spray finish with increased material savings",
      "Rapid site turnaround for residential apartments and commercial contractors",
      "Genuine Asian Paints TruCare SKU 8057AR99122"
    ],
    "popular": true,
    "isAuthorised": true,
    "rating": 4.9,
    "reviews": 64,
    "image": "https://static.asianpaints.com/content/dam/asian_paints/products/Tools/packshots/mech-tools/8057AR99122-asian-paints.png",
    "slug": "trucare-graco-gx19"
  },
  {
    "id": 9998,
    "name": "TruCare Graco Ultramax II 490 PC Pro Airless Sprayer",
    "seoTitle": "Asian Paints TruCare Graco Ultramax II 490 PC Pro Sprayer | Buy Online",
    "seoDescription": "Buy Asian Paints TruCare Graco Ultramax II 490 PC Pro Airless Sprayer. High-output contractor machine for spraying wall putty and paints across mid-to-large sites.",
    "seoKeywords": "TruCare Graco Ultramax II 490 PC Pro, heavy duty airless paint sprayer, putty spray machine Coimbatore",
    "description": "Asian Paints TruCare Graco Ultramax II 490 PC Pro is a heavy-duty commercial airless sprayer engineered to spray both wall putty and architectural paints rapidly on mid-to-large projects.",
    "brand": "Asian Paints",
    "topCategory": "Power Tools",
    "subCategory": "Power Tools",
    "price": "₹ 195000.00",
    "sizes": [1],
    "sizePrices": { "1": 195000 },
    "unit": "piece",
    "properties": [
      "Heavy-duty airless sprayer handles architectural paints and sprayable putty",
      "Superior consistent finish with high daily sq.ft output on large sites",
      "ProConnect rapid pump swap minimizes contractor downtime",
      "Genuine Asian Paints TruCare SKU 8057H518122"
    ],
    "popular": false,
    "isAuthorised": true,
    "rating": 4.9,
    "reviews": 41,
    "image": "https://static.asianpaints.com/content/dam/asian_paints/products/Tools/packshots/mech-tools/8057H518122-asian-paints.png",
    "slug": "trucare-graco-ultramax-ii-490-pc-pro"
  },
  {
    "id": 9999,
    "name": "RTX 5500 Waterproofing & Texture Sprayer",
    "seoTitle": "Asian Paints RTX 5500 Waterproofing & Texture Sprayer | Buy Online",
    "seoDescription": "Buy Asian Paints RTX 5500 Waterproofing & Texture Sprayer online. High-pressure commercial sprayer for fast terrace waterproofing & heavy exterior texture jobs.",
    "seoKeywords": "Asian Paints RTX 5500 sprayer, waterproofing spray machine, texture paint sprayer Coimbatore",
    "description": "Asian Paints RTX 5500 Waterproofing & Texture Sprayer is a commercial-grade multipurpose sprayer engineered to apply elastomeric waterproofing coatings and heavy architectural textures across mid-to-large sites rapidly.",
    "brand": "Asian Paints",
    "topCategory": "Power Tools",
    "subCategory": "Power Tools",
    "price": "₹ 550000.00",
    "sizes": [1],
    "sizePrices": { "1": 550000 },
    "unit": "piece",
    "properties": [
      "Purpose-built high-output sprayer for waterproofing and heavy texture coats",
      "Dramatically accelerates completion on large terraces and commercial facades",
      "Delivers uniform film build with significant labor and material savings",
      "Genuine Asian Paints TruCare SKU 8057AI03122"
    ],
    "popular": false,
    "isAuthorised": true,
    "rating": 4.9,
    "reviews": 28,
    "image": "https://static.asianpaints.com/content/dam/asian_paints/products/Tools/packshots/mech-tools/8057AI03122-asian-paints.png",
    "slug": "rtx-5500-waterproofing-texture-sprayer"
  },
  {
    "id": 10101,
    "name": "Fosroc Brushbond Acrylic Polymer Modified Cementitious Waterproofing Coating",
    "seoTitle": "Fosroc Brushbond Waterproofing Coating | Buy Online in Coimbatore",
    "seoDescription": "Buy genuine Fosroc Brushbond 2-part acrylic cementitious waterproofing coating for toilets, terraces & water tanks in Coimbatore at wholesale prices.",
    "seoKeywords": "Fosroc Brushbond, Fosroc Brushbond price, cementitious waterproofing coating, bathroom terrace waterproofing Coimbatore",
    "description": "Fosroc Brushbond is a two-component acrylic polymer modified cementitious waterproofing coating formulated for wet areas, bathrooms, balconies, swimming pools, and overhead water tanks. It forms a tough, breathable, seamless elastomeric membrane with excellent adhesion to concrete and masonry.",
    "brand": "Fosroc",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 760.00",
    "sizes": [
      4.5,
      23
    ],
    "sizePrices": {
      "23": 3250,
      "4.5": 760
    },
    "unit": "kg",
    "properties": [
      "Two-component acrylic modified cementitious waterproof membrane",
      "Ideal for bathrooms, sunken slabs, balconies & water tanks",
      "Breathable film bridges hairline cracks up to 1 mm",
      "Easy brush or roller application on damp concrete surfaces"
    ],
    "popular": true,
    "isAuthorised": true,
    "rating": 4.9,
    "reviews": 186,
    "image": "https://5.imimg.com/data5/XU/LS/RC/SELLER-1774309/fosroc-brushbond-1000x1000.jpg",
    "slug": "fosroc-brushbond-cementitious-waterproofing-coating"
  },
  {
    "id": 10102,
    "name": "Fosroc Brushbond RFX Elastomeric Flexible Cementitious Waterproofing Coating",
    "seoTitle": "Fosroc Brushbond RFX Flexible Waterproofing Coating | Coimbatore",
    "seoDescription": "Shop Fosroc Brushbond RFX high-flexibility elastomeric cementitious waterproofing coating for roofs, terraces, podiums & sunken slabs. Genuine dealer stock.",
    "seoKeywords": "Fosroc Brushbond RFX, Brushbond RFX 20kg price, flexible elastomeric waterproofing, terrace roof waterproofing Coimbatore",
    "description": "Fosroc Brushbond RFX is a high-performance elastomeric flexible cementitious waterproofing coating engineered with superior polymer ratios to accommodate thermal movement and bridge cracks up to 2 mm on roofs, terraces, podium slabs, and water retaining structures.",
    "brand": "Fosroc",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 1095.00",
    "sizes": [
      4.5,
      20
    ],
    "sizePrices": {
      "20": 4360,
      "4.5": 1095
    },
    "unit": "kg",
    "properties": [
      "High-flexibility elastomeric waterproof membrane bridges 2 mm cracks",
      "Excellent resistance to UV rays, carbon dioxide & chloride ions",
      "Ideal for RCC roofs, terraces, podiums & sunken bathrooms",
      "Non-toxic & certified safe for potable water retaining structures"
    ],
    "popular": true,
    "isAuthorised": true,
    "rating": 4.9,
    "reviews": 214,
    "image": "https://5.imimg.com/data5/SELLER/Default/2026/4/597146547/LN/TE/DV/265726736/fosroc-brushbond-rfx-1000x1000.jpg",
    "slug": "fosroc-brushbond-rfx-elastomeric-waterproofing-coating"
  },
  {
    "id": 10103,
    "name": "Fosroc Brushbond Roofguard Fibre Reinforced Acrylic Terrace Waterproofing Coating",
    "seoTitle": "Fosroc Brushbond Roofguard Terrace Waterproofing | Buy Online",
    "seoDescription": "Buy Fosroc Brushbond Roofguard fibre-reinforced elastomeric acrylic roof waterproofing coating for exposed terraces & sloped roofs in Coimbatore. UV resistant.",
    "seoKeywords": "Fosroc Brushbond Roofguard, Roofguard 20L price, terrace waterproofing coating, heat reflective roof waterproof paint",
    "description": "Fosroc Brushbond Roofguard is a single-component, fibre-reinforced elastomeric acrylic waterproofing coating designed specifically for exposed RCC terraces, sloping roofs, and parapets. It delivers seamless UV-resistant, crack-bridging weather protection without requiring a protective screed.",
    "brand": "Fosroc",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 400.00",
    "sizes": [
      1,
      4,
      20
    ],
    "sizePrices": {
      "1": 400,
      "4": 1505,
      "20": 6945
    },
    "unit": "L",
    "properties": [
      "Fibre-reinforced elastomeric acrylic membrane for exposed roofs",
      "High elongation & solar heat reflectance reduces indoor temperature",
      "UV-resistant, foot-trafficable finish needs no extra screed",
      "Prevents dampness, algae growth & terrace seepage year-round"
    ],
    "popular": true,
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": 162,
    "image": "https://5.imimg.com/data5/SELLER/Default/2022/11/JY/YX/FV/25481597/fosroc-brushbond-roofguard-1000x1000.jpg",
    "slug": "fosroc-brushbond-roofguard-acrylic-terrace-waterproofing"
  },
  {
    "id": 10104,
    "name": "Fosroc Brushbond TGP Crystalline Capillary Concrete Waterproofing Slurry",
    "seoTitle": "Fosroc Brushbond TGP Crystalline Waterproofing | Rainbow Paints",
    "seoDescription": "Order Fosroc Brushbond TGP crystalline penetrating waterproofing slurry for basements, sumps & lift pits. Resists positive & negative water pressure.",
    "seoKeywords": "Fosroc Brushbond TGP, crystalline waterproofing coating, negative side basement waterproofing, sump tank waterproofing",
    "description": "Fosroc Brushbond TGP is a single-component crystalline capillary waterproofing treatment that penetrates deep into concrete pores, forming insoluble needle-like crystals that block water penetration from both positive and negative hydrostatic pressure sides.",
    "brand": "Fosroc",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 4055.00",
    "sizes": [
      15,
      25
    ],
    "sizePrices": {
      "15": 4055,
      "25": 6525
    },
    "unit": "kg",
    "properties": [
      "Deep-penetrating crystalline technology seals concrete capillaries",
      "Withstands high positive and negative side hydrostatic pressure",
      "Self-heals static hairline shrinkage cracks up to 0.4 mm",
      "Ideal for basements, underground sumps, tunnels & retaining walls"
    ],
    "popular": false,
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": 94,
    "image": "https://5.imimg.com/data5/SELLER/Default/2025/8/538836894/ML/VB/IL/1774309/fosroc-brushbond-tgp-1000x1000.jpg",
    "slug": "fosroc-brushbond-tgp-crystalline-waterproofing-slurry"
  },
  {
    "id": 10105,
    "name": "Fosroc Brushbond FLX III High Elongation Polyurethane Modified Waterproofing Coating",
    "seoTitle": "Fosroc Brushbond FLX III High Elongation Waterproofing | Buy",
    "seoDescription": "Buy Fosroc Brushbond FLX III heavy-duty flexible waterproofing membrane for podium slabs, expansion joints, swimming pools & inverted roofs in Coimbatore.",
    "seoKeywords": "Fosroc Brushbond FLX III, heavy duty flexible waterproofing, podium slab waterproofing membrane Coimbatore",
    "description": "Fosroc Brushbond FLX III is a premium two-component, ultra-flexible polymer-modified cementitious waterproofing membrane delivering exceptional crack-bridging capacity for swimming pools, podiums, water tanks, and structural concrete exposed to dynamic movement.",
    "brand": "Fosroc",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 7200.00",
    "sizes": [
      30
    ],
    "sizePrices": {
      "30": 7200
    },
    "unit": "kg",
    "properties": [
      "Superior crack-bridging up to 2 mm under dynamic structural movement",
      "High-build elastomeric waterproof barrier for podiums & pools",
      "Resistant to aggressive ground water salts, chlorides & sulphates",
      "Strong monolithic bond to damp concrete and brick masonry"
    ],
    "popular": false,
    "isAuthorised": true,
    "rating": 4.9,
    "reviews": 63,
    "image": "https://dhawanassociates.co.in/wp-content/uploads/2026/07/da-prod-fosroc-brushbond-flxiii.jpg",
    "slug": "fosroc-brushbond-flx-iii-high-elongation-waterproofing"
  },
  {
    "id": 10106,
    "name": "Fosroc Brushbond Coolcoat Solar Heat Reflective Elastomeric Roof Coating",
    "seoTitle": "Fosroc Brushbond Coolcoat Heat Reflective Roof Coating | Buy",
    "seoDescription": "Shop Fosroc Brushbond Coolcoat solar-reflective elastomeric waterproofing roof coating. Reduces rooftop surface temperature while preventing terrace seepage.",
    "seoKeywords": "Fosroc Brushbond Coolcoat, cool roof paint Coimbatore, heat reflective waterproofing terrace coating",
    "description": "Fosroc Brushbond Coolcoat is a high-albedo solar heat reflective elastomeric acrylic roof coating that lowers rooftop temperatures while providing a durable waterproof shield against monsoon rains, hairline cracks, and UV degradation.",
    "brand": "Fosroc",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 1860.00",
    "sizes": [
      4,
      20
    ],
    "sizePrices": {
      "4": 1860,
      "20": 8730
    },
    "unit": "L",
    "properties": [
      "High SRI solar reflectance significantly lowers indoor heat",
      "Elastomeric seamless waterproof film bridges micro-cracks",
      "Anti-fungal, dust-resistant & UV-stable brilliant white finish",
      "Single-pack ready-to-use brush or roller application on terraces"
    ],
    "popular": false,
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": 87,
    "image": "https://5.imimg.com/data5/RK/HH/MF/SELLER-1774309/fosroc-brushbond-coolcoat-1000x1000.jpg",
    "slug": "fosroc-brushbond-coolcoat-heat-reflective-roof-coating"
  },
  {
    "id": 10107,
    "name": "Fosroc Nitocote CM210 Potable Water Approved Elastomeric Cementitious Coating",
    "seoTitle": "Fosroc Nitocote CM210 Water Tank Waterproofing | Coimbatore",
    "seoDescription": "Buy Fosroc Nitocote CM210 WRAS-approved potable water tank elastomeric waterproofing coating. Ideal for overhead water tanks, reservoirs & swimming pools.",
    "seoKeywords": "Fosroc Nitocote CM210, potable water tank waterproofing, drinking water sump coating Coimbatore",
    "description": "Fosroc Nitocote CM210 is a two-component elastomeric cementitious waterproofing coating certified safe for continuous contact with potable drinking water. Engineered for overhead tanks, underground sumps, reservoirs, and water treatment plants.",
    "brand": "Fosroc",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 5925.00",
    "sizes": [
      23
    ],
    "sizePrices": {
      "23": 5925
    },
    "unit": "kg",
    "properties": [
      "Certified non-toxic & safe for potable drinking water contact",
      "Withstands high positive and negative hydrostatic water pressure",
      "Elastomeric crack-bridging film resists freeze-thaw & carbonation",
      "Ideal for overhead tanks, sumps, water reservoirs & pools"
    ],
    "popular": false,
    "isAuthorised": true,
    "rating": 4.9,
    "reviews": 112,
    "image": "https://5.imimg.com/data5/SELLER/Default/2026/9/641800453/TK/RC/UC/87803334/fosroc-nitocote-cm210-brushbond-aquaprotect-23-kg-1000x1000.jpeg",
    "slug": "fosroc-nitocote-cm210-potable-water-tank-coating"
  },
  {
    "id": 10108,
    "name": "Fosroc Nitocote SN522 Clear Silane Siloxane Water Repellent Impregnation Coating",
    "seoTitle": "Fosroc Nitocote SN522 Clear Water Repellent Coating | Buy",
    "seoDescription": "Order Fosroc Nitocote SN522 clear silane-siloxane water repellent sealer for exposed brick, natural stone & concrete facades without changing surface look.",
    "seoKeywords": "Fosroc Nitocote SN522, clear stone water repellent, exposed brick waterproofing sealer Coimbatore",
    "description": "Fosroc Nitocote SN522 is a colourless, deep-penetrating silane-siloxane water repellent impregnation that shields exposed concrete, brickwork, terracotta, and natural stone facades against rainwater ingress, chloride attack, and efflorescence without altering natural appearance.",
    "brand": "Fosroc",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 2855.00",
    "sizes": [
      5,
      20
    ],
    "sizePrices": {
      "5": 2855,
      "20": 10770
    },
    "unit": "L",
    "properties": [
      "Invisible, non-glossy water repellent preserves stone & brick aesthetics",
      "Deep-penetrating hydrophobic barrier stops rainwater & efflorescence",
      "Allows water vapour permeability so masonry breathes naturally",
      "Reduces chloride ion penetration & reinforcement corrosion"
    ],
    "popular": false,
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": 76,
    "image": "https://5.imimg.com/data5/SELLER/Default/2024/1/375216085/EK/QB/VP/25481597/fosroc-nitocote-sn522-1000x1000.jpg",
    "slug": "fosroc-nitocote-sn522-clear-silane-water-repellent"
  },
  {
    "id": 10109,
    "name": "Fosroc Nitoproof 600 Single Component Polyurethane Liquid Waterproofing Membrane",
    "seoTitle": "Fosroc Nitoproof 600 Polyurethane Waterproofing Membrane | Buy",
    "seoDescription": "Buy Fosroc Nitoproof 600 high-build moisture-cured polyurethane liquid waterproofing membrane for podiums, wet areas, balconies & planter boxes in Coimbatore.",
    "seoKeywords": "Fosroc Nitoproof 600, polyurethane waterproofing membrane, PU liquid membrane price Coimbatore",
    "description": "Fosroc Nitoproof 600 is a single-component, pitch-free elastomeric polyurethane liquid waterproofing membrane that cures by reaction with atmospheric moisture into a tough, seamless, root-resistant rubberized barrier for podiums, planter boxes, and inverted roofs.",
    "brand": "Fosroc",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 9685.00",
    "sizes": [
      20
    ],
    "sizePrices": {
      "20": 9685
    },
    "unit": "L",
    "properties": [
      "Single-pack moisture-cured elastomeric polyurethane liquid membrane",
      "Over 400% elongation effortlessly bridges active structural cracks",
      "Seamless, joint-free & root-resistant for podiums and planter boxes",
      "Excellent chemical resistance to ground salts & mild acids"
    ],
    "popular": false,
    "isAuthorised": true,
    "rating": 4.9,
    "reviews": 98,
    "image": "https://5.imimg.com/data5/SELLER/Default/2025/3/496072158/UY/FV/RP/1774309/fosroc-nitoproof-600-pf-1000x1000.jpeg",
    "slug": "fosroc-nitoproof-600-polyurethane-waterproofing-membrane"
  },
  {
    "id": 10110,
    "name": "Fosroc Nitoproof 120 Rubberised Bitumen Emulsion Waterproofing Coating",
    "seoTitle": "Fosroc Nitoproof 120 Bitumen Emulsion Waterproofing | Buy Online",
    "seoDescription": "Shop Fosroc Nitoproof 120 rubberised bitumen emulsion waterproofing coating for foundations, retaining walls, basements & wet area under-tile protection.",
    "seoKeywords": "Fosroc Nitoproof 120, bitumen waterproofing emulsion, foundation retaining wall waterproof coating",
    "description": "Fosroc Nitoproof 120 is a cold-applied, single-component rubberised bitumen emulsion that dries to form a flexible, black, seamless waterproof and vapour-proof membrane for concrete foundations, retaining walls, sub-structures, and damp-proof courses.",
    "brand": "Fosroc",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 3760.00",
    "sizes": [
      20
    ],
    "sizePrices": {
      "20": 3760
    },
    "unit": "L",
    "properties": [
      "Cold-applied rubberised bitumen emulsion — zero heating required",
      "Forms a tough, flexible damp-proof barrier on concrete foundations",
      "Protects buried concrete against aggressive soil sulphates & chlorides",
      "Safe water-based, non-flammable formula for confined basements"
    ],
    "popular": false,
    "isAuthorised": true,
    "rating": 4.7,
    "reviews": 64,
    "image": "https://dhawanassociates.co.in/wp-content/uploads/2026/07/da-prod-fosroc-nitoproof-120.jpg",
    "slug": "fosroc-nitoproof-120-rubberised-bitumen-waterproofing"
  },
  {
    "id": 10111,
    "name": "Fosroc Hydroproof Xtra Flexible Acrylic Polymer Waterproofing & Damp Proof Coating",
    "seoTitle": "Fosroc Hydroproof Xtra Waterproofing Polymer | Rainbow Paints",
    "seoDescription": "Buy Fosroc Hydroproof Xtra acrylic polymer waterproofing coating & cement modifier for terraces, chajjas, exterior walls & bathrooms at wholesale rates.",
    "seoKeywords": "Fosroc Hydroproof Xtra, acrylic waterproofing polymer, terrace damp proof coating Coimbatore",
    "description": "Fosroc Hydroproof Xtra is an economical, high-solid acrylic polymer waterproofing compound that blends with Portland cement to create a flexible, crack-resistant waterproof barrier for terraces, chajjas, exterior plaster, and wet-area slabs.",
    "brand": "Fosroc",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 375.00",
    "sizes": [
      1,
      5,
      20
    ],
    "sizePrices": {
      "1": 375,
      "5": 1760,
      "20": 6565
    },
    "unit": "L",
    "properties": [
      "High-solid acrylic polymer mixes with cement for waterproof slurry",
      "Excellent bond strength to old & new concrete and masonry surfaces",
      "Reduces water permeability and prevents exterior wall dampness",
      "Cost-effective protection for terraces, chajjas & sunken toilets"
    ],
    "popular": false,
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": 109,
    "image": "https://dhawanassociates.co.in/wp-content/uploads/2026/07/da-prod-fosroc-hydroproof-xtra.jpg",
    "slug": "fosroc-hydroproof-xtra-acrylic-waterproofing-coating"
  },
  {
    "id": 10112,
    "name": "Fosroc Proofex Torchseal 3P APP Modified Bitumen Torch-On Waterproofing Membrane",
    "seoTitle": "Fosroc Proofex Torchseal 3P APP Waterproofing Membrane Roll",
    "seoDescription": "Order Fosroc Proofex Torchseal APP modified bituminous torch-on waterproofing membrane roll (1m x 10m) for flat roofs, basements & bridges in Coimbatore.",
    "seoKeywords": "Fosroc Proofex Torchseal, APP waterproofing membrane roll, torch-on bitumen sheet Coimbatore",
    "description": "Fosroc Proofex Torchseal 3P is a 3 mm thick APP-modified bituminous torch-on waterproofing membrane reinforced with a spun-bonded polyester core. Engineered for flat RCC roofs, podium decks, foundations, and wet-area waterproofing with high puncture resistance.",
    "brand": "Fosroc",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 3760.00",
    "sizes": [
      1
    ],
    "sizePrices": {
      "1": 3760
    },
    "unit": "Roll",
    "properties": [
      "3 mm APP-modified bitumen membrane with polyester reinforcement (1m x 10m)",
      "High tensile, tear & puncture resistance for roofs and basements",
      "Impermeable to standing water & resistant to thermal shock",
      "Consistent factory-controlled thickness across the entire slab"
    ],
    "popular": false,
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": 82,
    "image": "https://5.imimg.com/data5/SELLER/Default/2024/1/374296426/LJ/EF/PQ/185598018/fosroc-proofex-torch-seal-1000x1000.jpg",
    "slug": "fosroc-proofex-torchseal-3p-app-waterproofing-membrane"
  },
  {
    "id": 10113,
    "name": "Fosroc Proofex 3000 Self-Adhesive SBS Bituminous Waterproofing Membrane Roll",
    "seoTitle": "Fosroc Proofex 3000 Self-Adhesive Waterproofing Membrane | Buy",
    "seoDescription": "Buy Fosroc Proofex 3000 cold-applied self-adhesive SBS bituminous waterproofing membrane roll for basements, retaining walls & podium decks in Coimbatore.",
    "seoKeywords": "Fosroc Proofex 3000, self adhesive waterproofing membrane, basement waterproofing sheet Coimbatore",
    "description": "Fosroc Proofex 3000 is a high-performance cold-applied self-adhesive bituminous waterproofing membrane laminated to a cross-laminated HDPE carrier film. Provides instant flame-free waterproofing for basements, tunnels, lift pits, and sub-structures.",
    "brand": "Fosroc",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 7455.00",
    "sizes": [
      1
    ],
    "sizePrices": {
      "1": 7455
    },
    "unit": "Roll",
    "properties": [
      "Flame-free cold self-adhesive application ensures rapid installation",
      "Cross-laminated HDPE carrier film offers extreme puncture resistance",
      "Provides a uniform, watertight & vapour-tight basement envelope",
      "Ideal for retaining walls, lift pits, subways & podium decks"
    ],
    "popular": false,
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": 51,
    "image": "https://dhawanassociates.co.in/wp-content/uploads/2026/07/da-prod-fosroc-proofex-3000.jpg",
    "slug": "fosroc-proofex-3000-self-adhesive-waterproofing-membrane"
  },
  {
    "id": 10114,
    "name": "Fosroc Proofex Engage Pre-Applied Mechanical Bond Basement Waterproofing Membrane",
    "seoTitle": "Fosroc Proofex Engage Pre-Applied Basement Membrane | Buy",
    "seoDescription": "Shop Fosroc Proofex Engage pre-applied HDPE mechanical-bond waterproofing membrane for deep basements, raft foundations & blind-side concrete pours.",
    "seoKeywords": "Fosroc Proofex Engage, pre-applied HDPE waterproofing membrane, raft foundation waterproofing",
    "description": "Fosroc Proofex Engage is a unique patented pre-applied waterproofing membrane system with a cell mesh surface that mechanically locks into poured wet concrete, eliminating lateral water migration under raft slabs and blind-side basement walls.",
    "brand": "Fosroc",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 18860.00",
    "sizes": [
      1
    ],
    "sizePrices": {
      "1": 18860
    },
    "unit": "Roll",
    "properties": [
      "Mechanical cell-mesh bond locks directly into poured fresh concrete",
      "Prevents lateral water migration even if the membrane is damaged",
      "Zero priming or torching needed on blinding concrete",
      "Engineered for deep basements, metro stations & raft foundations"
    ],
    "popular": false,
    "isAuthorised": true,
    "rating": 4.9,
    "reviews": 39,
    "image": "https://dhawanassociates.co.in/wp-content/uploads/2026/07/da-prod-fosroc-proofex-engage.jpg",
    "slug": "fosroc-proofex-engage-pre-applied-basement-membrane"
  },
  {
    "id": 10115,
    "name": "Fosroc Supercast SW20 Hydrophilic Swellable Waterstop Strip for Construction Joints",
    "seoTitle": "Fosroc Supercast SW20 Hydrophilic Swellable Waterstop | Buy",
    "seoDescription": "Buy Fosroc Supercast SW20 hydrophilic elastomeric swellable waterstop (20mm x 10mm) to seal concrete construction joints in basements & water tanks.",
    "seoKeywords": "Fosroc Supercast SW20, hydrophilic swellable waterstop, concrete construction joint waterbar",
    "description": "Fosroc Supercast SW20 is a controlled-expansion hydrophilic elastomeric strip that swells up to 300% upon contact with water to create a watertight compression seal inside concrete construction joints, pipe penetrations, and underground water-retaining walls.",
    "brand": "Fosroc",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 2525.00",
    "sizes": [
      1
    ],
    "sizePrices": {
      "1": 2525
    },
    "unit": "Roll",
    "properties": [
      "Delayed controlled swelling prevents premature expansion during pour",
      "Seals construction joints against high hydrostatic water pressure",
      "Simple adhesive bonding onto existing concrete — no split formwork",
      "Standard 20 mm x 10 mm profile in 5-metre contractor rolls"
    ],
    "popular": false,
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": 73,
    "image": "https://5.imimg.com/data5/SELLER/Default/2024/1/375206607/XQ/LD/EQ/25481597/fosroc-supercast-sw20-1000x1000.jpg",
    "slug": "fosroc-supercast-sw20-hydrophilic-swellable-waterstop"
  },
  {
    "id": 10116,
    "name": "Fosroc Conplast WL Integral Liquid Waterproofing Admixture for Concrete & Plaster",
    "seoTitle": "Fosroc Conplast WL Integral Waterproofing Liquid | Coimbatore",
    "seoDescription": "Buy genuine Fosroc Conplast WL integral waterproofing compound for concrete & cement plaster (IS 2645). Stops dampness & increases workability. Best price!",
    "seoKeywords": "Fosroc Conplast WL, Conplast WL 20L price, integral waterproofing liquid concrete admixture Coimbatore",
    "description": "Fosroc Conplast WL is India’s trusted IS:2645 certified integral liquid waterproofing admixture for concrete and cement-sand plaster. Just 200 ml per 50 kg bag of cement reduces capillary pores, minimizes shrinkage cracks, and enhances concrete durability.",
    "brand": "Fosroc",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 200.00",
    "sizes": [
      1,
      5,
      20,
      200
    ],
    "sizePrices": {
      "1": 200,
      "5": 920,
      "20": 3375,
      "200": 30330
    },
    "unit": "L",
    "properties": [
      "IS 2645 certified integral waterproofing liquid for concrete & mortar",
      "Low dosage of 200 ml per 50 kg cement bag for economical protection",
      "Improves concrete workability, cohesiveness & compressive strength",
      "Chloride-free formula protects steel reinforcement from corrosion"
    ],
    "popular": true,
    "isAuthorised": true,
    "rating": 4.9,
    "reviews": 278,
    "image": "https://5.imimg.com/data5/QG/XW/XY/SELLER-1774309/fosroc-conplast-wl-1000x1000.png",
    "slug": "fosroc-conplast-wl-integral-waterproofing-admixture"
  },
  {
    "id": 10117,
    "name": "Fosroc Conplast WL Xtra High Performance Integral Waterproofing Concrete Admixture",
    "seoTitle": "Fosroc Conplast WL Xtra Integral Waterproofing Liquid | Buy",
    "seoDescription": "Shop Fosroc Conplast WL Xtra advanced integral waterproofing compound for slabs, beams, basements & exterior plaster. Low 125 ml/bag dosage. Buy online!",
    "seoKeywords": "Fosroc Conplast WL Xtra, Conplast WL Xtra 20L price, integral waterproofing compound Coimbatore",
    "description": "Fosroc Conplast WL Xtra is an upgraded high-efficiency integral waterproofing admixture offering superior water reduction and permeability control at an ultra-economical dosage of 125 ml per 50 kg cement bag for slabs, columns, water tanks, and plaster.",
    "brand": "Fosroc",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 225.00",
    "sizes": [
      1,
      5,
      20
    ],
    "sizePrices": {
      "1": 225,
      "5": 1030,
      "20": 3800
    },
    "unit": "L",
    "properties": [
      "High-efficiency integral waterproofing at 125–200 ml per bag of cement",
      "Dramatically lowers concrete permeability & prevents dampness",
      "Enhances cohesive mortar workability and reduces plaster rebound",
      "Zero added chlorides — fully safe for reinforced RCC structures"
    ],
    "popular": true,
    "isAuthorised": true,
    "rating": 4.9,
    "reviews": 145,
    "image": "https://5.imimg.com/data5/SELLER/Default/2025/9/547378522/JF/NK/JS/29232216/fosroc-conplast-wl-xtra-20ltr-1000x1000.png",
    "slug": "fosroc-conplast-wl-xtra-integral-waterproofing-admixture"
  },
  {
    "id": 10118,
    "name": "Fosroc Conplast SP430 Sulphonated Naphthalene High Range Superplasticiser",
    "seoTitle": "Fosroc Conplast SP430 Concrete Superplasticiser | Coimbatore",
    "seoDescription": "Buy Fosroc Conplast SP430 SNF-based high-range water reducing superplasticiser for high-strength pumpable concrete & dense rebar pours at wholesale prices.",
    "seoKeywords": "Fosroc Conplast SP430, concrete superplasticiser price, SNF water reducer admixture Coimbatore",
    "description": "Fosroc Conplast SP430 is a chloride-free sulphonated naphthalene polymer superplasticiser engineered to produce high-workability flowing concrete or achieve up to 25% water reduction for early and ultimate high-strength concrete.",
    "brand": "Fosroc",
    "topCategory": "Industrial",
    "subCategory": "Industrial Paint and Coatings",
    "price": "₹ 865.00",
    "sizes": [
      5,
      20,
      200
    ],
    "sizePrices": {
      "5": 865,
      "20": 3120,
      "200": 27400
    },
    "unit": "L",
    "properties": [
      "High-range water reducer achieves up to 25% water reduction",
      "Produces free-flowing, self-compacting concrete in congested rebar",
      "Accelerates early strength gain for faster formwork stripping",
      "Complies with IS 9103 & ASTM C494 Type F/G standards"
    ],
    "popular": true,
    "isAuthorised": true,
    "rating": 4.9,
    "reviews": 164,
    "image": "https://dhawanassociates.co.in/wp-content/uploads/2026/07/da-prod-fosroc-conplast-sp430.jpg",
    "slug": "fosroc-conplast-sp430-concrete-superplasticiser"
  },
  {
    "id": 10119,
    "name": "Fosroc Conplast RP264 Retarding Water Reducing Concrete Plasticiser Admixture",
    "seoTitle": "Fosroc Conplast RP264 Retarding Concrete Plasticiser | Buy",
    "seoDescription": "Order Fosroc Conplast RP264 retarding plasticiser admixture for hot-weather concreting, long RMC transit times & mass concrete pours without cold joints.",
    "seoKeywords": "Fosroc Conplast RP264, concrete retarder plasticiser, hot weather concreting admixture Coimbatore",
    "description": "Fosroc Conplast RP264 is a lignosulphonate-based retarding water-reducing admixture specially formulated to maintain slump retention and prevent cold joints during hot-weather concreting, large foundation pours, and long-distance ready-mix transit.",
    "brand": "Fosroc",
    "topCategory": "Industrial",
    "subCategory": "Industrial Paint and Coatings",
    "price": "₹ 2525.00",
    "sizes": [
      20,
      200
    ],
    "sizePrices": {
      "20": 2525,
      "200": 22685
    },
    "unit": "L",
    "properties": [
      "Controlled setting retardation prevents cold joints in hot climates",
      "Improves pumpability & workability retention in RMC concrete",
      "Reduces water-cement ratio for denser, stronger concrete finishes",
      "Complies with IS 9103 and ASTM C494 Type D"
    ],
    "popular": false,
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": 72,
    "image": "https://dhawanassociates.co.in/wp-content/uploads/2026/07/da-prod-fosroc-conplast-rp264.jpg",
    "slug": "fosroc-conplast-rp264-retarding-concrete-plasticiser"
  },
  {
    "id": 10120,
    "name": "Fosroc Conplast P211 Water Reducing Plasticising Concrete Admixture",
    "seoTitle": "Fosroc Conplast P211 Water Reducing Concrete Plasticiser",
    "seoDescription": "Buy Fosroc Conplast P211 general-purpose water-reducing concrete plasticiser for improved workability, better surface finish & higher compressive strength.",
    "seoKeywords": "Fosroc Conplast P211, concrete plasticiser admixture, water reducing admixture Coimbatore",
    "description": "Fosroc Conplast P211 is a versatile chloride-free concrete plasticiser that disperses cement particles to improve workability, eliminate honeycombing, and boost 28-day compressive strength across general RCC construction and precast units.",
    "brand": "Fosroc",
    "topCategory": "Industrial",
    "subCategory": "Industrial Paint and Coatings",
    "price": "₹ 2360.00",
    "sizes": [
      20,
      200
    ],
    "sizePrices": {
      "20": 2360,
      "200": 21030
    },
    "unit": "L",
    "properties": [
      "Enhances workability and eliminates honeycombing in RCC pours",
      "Enables 8–10% water reduction for higher ultimate strength",
      "Delivers smooth, fair-faced concrete architectural finishes",
      "Chloride-free & compatible with OPC, PPC and GGBS cements"
    ],
    "popular": false,
    "isAuthorised": true,
    "rating": 4.7,
    "reviews": 58,
    "image": "https://dhawanassociates.co.in/wp-content/uploads/2026/07/da-prod-fosroc-conplast-p211.jpg",
    "slug": "fosroc-conplast-p211-water-reducing-concrete-plasticiser"
  },
  {
    "id": 10121,
    "name": "Fosroc Conplast Crystalline Integral Self-Healing Waterproofing Powder Admixture",
    "seoTitle": "Fosroc Conplast Crystalline Waterproofing Powder | Buy Online",
    "seoDescription": "Shop Fosroc Conplast Crystalline integral waterproofing powder admixture for basements, swimming pools, STPs & water tanks. Self-heals hairline concrete cracks.",
    "seoKeywords": "Fosroc Conplast Crystalline, crystalline waterproofing admixture powder, self healing concrete admixture",
    "description": "Fosroc Conplast Crystalline is a dry-powder integral crystalline waterproofing admixture added directly into the concrete batching mix. Active chemicals react with moisture to grow permanent insoluble crystals inside pores and self-heal micro-cracks up to 0.4 mm.",
    "brand": "Fosroc",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 7135.00",
    "sizes": [
      20
    ],
    "sizePrices": {
      "20": 7135
    },
    "unit": "kg",
    "properties": [
      "Permanent integral crystalline waterproofing throughout full concrete depth",
      "Self-heals static micro-cracks up to 0.4 mm whenever water enters",
      "Resists high hydrostatic pressure & aggressive groundwater chemicals",
      "Eliminates external membrane damage risk in basements & STPs"
    ],
    "popular": false,
    "isAuthorised": true,
    "rating": 4.9,
    "reviews": 84,
    "image": "https://5.imimg.com/data5/SELLER/Default/2026/2/582158492/AK/UG/UB/16494856/conplast-crystalline-1000x1000.jpg",
    "slug": "fosroc-conplast-crystalline-integral-waterproofing-powder"
  },
  {
    "id": 10122,
    "name": "Fosroc Conplast UW Anti-Washout Underwater Concreting Admixture Powder",
    "seoTitle": "Fosroc Conplast UW Underwater Concreting Admixture | Buy",
    "seoDescription": "Buy Fosroc Conplast UW anti-washout concrete admixture for marine jetties, bridge piers, cofferdams & tremie underwater concrete placements in Coimbatore.",
    "seoKeywords": "Fosroc Conplast UW, anti-washout underwater concrete admixture, marine concreting chemical",
    "description": "Fosroc Conplast UW is a specially formulated powder admixture that imparts high thixotropic cohesiveness to fresh concrete, preventing cement washout and segregation during underwater marine, jetty, pile, and bridge pier pours.",
    "brand": "Fosroc",
    "topCategory": "Industrial",
    "subCategory": "Industrial Paint and Coatings",
    "price": "₹ 12490.00",
    "sizes": [
      20
    ],
    "sizePrices": {
      "20": 12490
    },
    "unit": "kg",
    "properties": [
      "Prevents cement washout and turbidity during underwater placement",
      "Eliminates bleeding & aggregate segregation in tremie pours",
      "Produces dense, self-levelling concrete with strong underwater bond",
      "Ideal for marine piers, jetties, cofferdams & canal linings"
    ],
    "popular": false,
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": 31,
    "image": "https://dhawanassociates.co.in/wp-content/uploads/2026/07/da-prod-fosroc-conplast-uw.jpg",
    "slug": "fosroc-conplast-uw-underwater-concrete-admixture"
  },
  {
    "id": 10123,
    "name": "Fosroc Auramix 300 Polycarboxylate Ether PCE High Performance Superplasticiser",
    "seoTitle": "Fosroc Auramix 300 PCE Concrete Superplasticiser | Coimbatore",
    "seoDescription": "Order Fosroc Auramix 300 new-generation PCE superplasticiser for high-grade M30–M60 RMC concrete, long slump retention & superior pumpability.",
    "seoKeywords": "Fosroc Auramix 300, PCE concrete admixture price, polycarboxylate superplasticiser Coimbatore",
    "description": "Fosroc Auramix 300 is a unique third-generation polycarboxylate ether (PCE) superplasticiser combining high water reduction with extended slump retention for high-performance ready-mix concrete, high-rise pumping, and architectural concrete.",
    "brand": "Fosroc",
    "topCategory": "Industrial",
    "subCategory": "Industrial Paint and Coatings",
    "price": "₹ 4140.00",
    "sizes": [
      20,
      200
    ],
    "sizePrices": {
      "20": 4140,
      "200": 37595
    },
    "unit": "L",
    "properties": [
      "Next-gen PCE technology delivers 30%+ water reduction",
      "Superior slump retention for long-haul ready-mix concrete",
      "High cohesiveness prevents bleeding & segregation in high-rise pumping",
      "Ideal for M30 to M60 high-grade structural concrete mixes"
    ],
    "popular": true,
    "isAuthorised": true,
    "rating": 4.9,
    "reviews": 118,
    "image": "https://dhawanassociates.co.in/wp-content/uploads/2026/07/da-prod-fosroc-auramix-300.jpg",
    "slug": "fosroc-auramix-300-pce-superplasticiser-admixture"
  },
  {
    "id": 10124,
    "name": "Fosroc Auramix 400 High Range Water Reducing PCE Admixture for High Strength Concrete",
    "seoTitle": "Fosroc Auramix 400 High Strength PCE Admixture | Buy Online",
    "seoDescription": "Buy Fosroc Auramix 400 advanced PCE superplasticiser for self-compacting concrete (SCC), precast elements & ultra-high-strength structural concrete.",
    "seoKeywords": "Fosroc Auramix 400, high strength concrete PCE admixture, self compacting concrete admixture",
    "description": "Fosroc Auramix 400 is a high-performance retarding PCE superplasticiser engineered for self-compacting concrete (SCC), high-strength M50–M80 structural pours, and heavy-duty bridge girders requiring extended workability and low water-cement ratios.",
    "brand": "Fosroc",
    "topCategory": "Industrial",
    "subCategory": "Industrial Paint and Coatings",
    "price": "₹ 4650.00",
    "sizes": [
      20,
      200
    ],
    "sizePrices": {
      "20": 4650,
      "200": 42310
    },
    "unit": "L",
    "properties": [
      "Ultra-high water reduction for low w/c high-durability concrete",
      "Engineered for self-compacting concrete (SCC) & M50+ grades",
      "Outstanding early and 28-day compressive strength performance",
      "Compatible with fly ash, GGBS, microsilica & blended cements"
    ],
    "popular": false,
    "isAuthorised": true,
    "rating": 4.9,
    "reviews": 92,
    "image": "https://dhawanassociates.co.in/wp-content/uploads/2026/07/da-prod-fosroc-auramix-400.jpg",
    "slug": "fosroc-auramix-400-high-range-pce-superplasticiser"
  },
  {
    "id": 10125,
    "name": "Fosroc Cebex 100 Plasticising Expanding Grout Admixture for Post-Tensioning Ducts",
    "seoTitle": "Fosroc Cebex 100 Expanding Grout Admixture | Rainbow Paints",
    "seoDescription": "Buy Fosroc Cebex 100 expanding plasticising grout admixture (225g pouch) for cement grouting, post-tensioning cable ducts, rock bolts & pressure grouting.",
    "seoKeywords": "Fosroc Cebex 100, Cebex 100 225g price, expanding grout admixture, PT duct grouting chemical",
    "description": "Fosroc Cebex 100 is a ready-to-use powder admixture added to neat Portland cement grouts to impart gaseous expansion in the plastic state, compensating for shrinkage and settlement in post-tensioned bridge ducts, machine beds, and void grouting.",
    "brand": "Fosroc",
    "topCategory": "Industrial",
    "subCategory": "Industrial Paint and Coatings",
    "price": "₹ 85.00",
    "sizes": [
      0.225,
      22.5
    ],
    "sizePrices": {
      "0.225": 85,
      "22.5": 7455
    },
    "unit": "kg",
    "properties": [
      "Positive gaseous expansion eliminates plastic shrinkage & settlement",
      "One 225 g pouch doses directly per 50 kg bag of Portland cement",
      "High fluidity allows easy low-pressure pumping in narrow PT ducts",
      "Chloride-free & iron-free — zero staining or tendon corrosion"
    ],
    "popular": true,
    "isAuthorised": true,
    "rating": 4.9,
    "reviews": 151,
    "image": "https://dhawanassociates.co.in/wp-content/uploads/2026/07/da-prod-fosroc-cebex-100.jpg",
    "slug": "fosroc-cebex-100-expanding-grout-admixture"
  },
  {
    "id": 10126,
    "name": "Fosroc Nitobond SBR Latex Polymer Bonding Agent & Waterproofing Mortar Modifier",
    "seoTitle": "Fosroc Nitobond SBR Latex Bonding Agent | Best Price Coimbatore",
    "seoDescription": "Buy genuine Fosroc Nitobond SBR Latex polymer bonding agent & mortar modifier for concrete repair, terrace screeds & bathroom waterproofing at wholesale rates.",
    "seoKeywords": "Fosroc Nitobond SBR, Nitobond SBR Latex 20L price, SBR waterproofing bonding agent Coimbatore",
    "description": "Fosroc Nitobond SBR (Latex) is a versatile modified styrene-butadiene rubber emulsion used as a high-strength bonding agent for old-to-new concrete, waterproof cementitious repair mortar modifier, and flexible waterproof slurry coat.",
    "brand": "Fosroc",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 370.00",
    "sizes": [
      1,
      5,
      20
    ],
    "sizePrices": {
      "1": 370,
      "5": 1710,
      "20": 6310
    },
    "unit": "L",
    "properties": [
      "High-bond SBR latex joins old concrete to fresh repair mortar",
      "Dramatically improves flexural, tensile & waterproof properties of screed",
      "Prevents shrinkage cracking in thin-section concrete repairs & plasters",
      "Ideal for sunken toilet waterproofing, terrace screeds & spall repair"
    ],
    "popular": true,
    "isAuthorised": true,
    "rating": 4.9,
    "reviews": 243,
    "image": "https://5.imimg.com/data5/SELLER/Default/2025/8/535255049/DH/OH/XI/16494856/nitobond-sbr-latex-1000x1000.jpeg",
    "slug": "fosroc-nitobond-sbr-latex-bonding-agent-waterproofing"
  },
  {
    "id": 10127,
    "name": "Fosroc Nitobond AR Acrylic Emulsion Concrete Bonding Agent & Cement Primer",
    "seoTitle": "Fosroc Nitobond AR Acrylic Bonding Agent & Primer | Buy Online",
    "seoDescription": "Shop Fosroc Nitobond AR single-component acrylic emulsion bonding agent & primer for Renderoc cementitious concrete repair mortars & plastering in Coimbatore.",
    "seoKeywords": "Fosroc Nitobond AR, acrylic bonding agent concrete, Renderoc repair mortar primer Coimbatore",
    "description": "Fosroc Nitobond AR is a single-component, ready-to-use acrylic emulsion bonding agent specifically formulated as a primer for Fosroc Renderoc repair mortars and as a cement modifier for durable interior and exterior repair plasters.",
    "brand": "Fosroc",
    "topCategory": "Home Paint",
    "subCategory": "Primers",
    "price": "₹ 365.00",
    "sizes": [
      1,
      5,
      20
    ],
    "sizePrices": {
      "1": 365,
      "5": 1680,
      "20": 6220
    },
    "unit": "L",
    "properties": [
      "Recommended primer for Fosroc Renderoc cementitious repair mortars",
      "Single-pack ready-to-use acrylic emulsion — just brush on",
      "Provides strong structural adhesion with extended open time",
      "UV-stable non-yellowing acrylic polymer for exterior masonry"
    ],
    "popular": false,
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": 97,
    "image": "https://dhawanassociates.co.in/wp-content/uploads/2026/07/da-prod-fosroc-nitobond-ar.jpg",
    "slug": "fosroc-nitobond-ar-acrylic-bonding-agent-primer"
  },
  {
    "id": 10128,
    "name": "Fosroc Nitobond EP Slow-Setting Epoxy Resin Structural Concrete Bonding Agent",
    "seoTitle": "Fosroc Nitobond EP Epoxy Bonding Agent (Old to New Concrete)",
    "seoDescription": "Buy Fosroc Nitobond EP 2-part solvent-free epoxy bonding agent for bonding fresh wet concrete to hardened old concrete with 6-hour open time. Wholesale price!",
    "seoKeywords": "Fosroc Nitobond EP, Nitobond EP price, old to new concrete epoxy bonding agent Coimbatore",
    "description": "Fosroc Nitobond EP is a two-component, solvent-free epoxy resin bonding agent designed to structurally bond fresh wet concrete or mortar to hardened existing concrete. Features an extended 6-hour overlay time and exceeds concrete tensile strength.",
    "brand": "Fosroc",
    "topCategory": "Industrial",
    "subCategory": "Epoxy Paint",
    "price": "₹ 1225.00",
    "sizes": [
      1,
      4
    ],
    "sizePrices": {
      "1": 1225,
      "4": 4525
    },
    "unit": "L",
    "properties": [
      "Two-part solvent-free epoxy bonds fresh wet concrete to old concrete",
      "Extended 6-hour open overlay time ideal for large structural pours",
      "Achieves bond strength higher than the tensile strength of concrete",
      "Moisture-tolerant & complies with ASTM C881 Type II Grade 2"
    ],
    "popular": true,
    "isAuthorised": true,
    "rating": 4.9,
    "reviews": 168,
    "image": "https://5.imimg.com/data5/SELLER/Default/2026/2/581779787/ZY/JY/RV/16494856/nitobond-ep-1000x1000.jpeg",
    "slug": "fosroc-nitobond-ep-epoxy-concrete-bonding-agent"
  },
  {
    "id": 10129,
    "name": "Fosroc Nitozinc Primer Two-Component Zinc-Rich Epoxy Rebar Anti-Corrosion Primer",
    "seoTitle": "Fosroc Nitozinc Primer Zinc-Rich Rebar Anti-Corrosion Primer",
    "seoDescription": "Order Fosroc Nitozinc Primer two-pack zinc-rich epoxy anti-corrosion coating for exposed steel reinforcement bars during structural concrete repairs.",
    "seoKeywords": "Fosroc Nitozinc Primer, zinc rich epoxy rebar primer, steel reinforcement anti corrosion coating",
    "description": "Fosroc Nitozinc Primer is a two-component zinc-rich epoxy primer that actively protects exposed steel reinforcement bars against electrochemical corrosion in structural concrete rehabilitation prior to applying Renderoc repair mortars.",
    "brand": "Fosroc",
    "topCategory": "Home Paint",
    "subCategory": "Primers",
    "price": "₹ 2140.00",
    "sizes": [
      1,
      4
    ],
    "sizePrices": {
      "1": 2140,
      "4": 7965
    },
    "unit": "L",
    "properties": [
      "Active sacrificial galvanic zinc protection halts rebar rusting",
      "Fast-drying two-component epoxy compatible with all Renderoc mortars",
      "Prevents incipient anode corrosion around repaired concrete zones",
      "Essential primer for coastal & chloride-damaged RCC structures"
    ],
    "popular": false,
    "isAuthorised": true,
    "rating": 4.9,
    "reviews": 88,
    "image": "https://dhawanassociates.co.in/wp-content/uploads/2026/07/da-prod-fosroc-nitozinc-primer.jpg",
    "slug": "fosroc-nitozinc-primer-zinc-rich-rebar-coating"
  },
  {
    "id": 10130,
    "name": "Fosroc Nitoprime 25 Two-Component Solvent-Free Epoxy Concrete Floor Primer",
    "seoTitle": "Fosroc Nitoprime 25 Epoxy Floor Primer | Rainbow Paints",
    "seoDescription": "Buy Fosroc Nitoprime 25 low-viscosity epoxy primer for Nitoflor industrial epoxy floor coatings, self-levelling screeds & Nitocote protective tank linings.",
    "seoKeywords": "Fosroc Nitoprime 25, epoxy floor primer price, concrete primer for Nitoflor epoxy Coimbatore",
    "description": "Fosroc Nitoprime 25 is a two-component, low-viscosity epoxy resin primer that deeply penetrates and seals porous concrete substrates, providing an impenetrable adhesion bridge for Nitoflor epoxy floorings and Nitocote protective coatings.",
    "brand": "Fosroc",
    "topCategory": "Industrial",
    "subCategory": "Epoxy Paint",
    "price": "₹ 4395.00",
    "sizes": [
      4,
      20
    ],
    "sizePrices": {
      "4": 4395,
      "20": 20265
    },
    "unit": "L",
    "properties": [
      "Deep-penetrating epoxy sealer locks dust & primes porous concrete",
      "Maximizes bond strength of Nitoflor FC140, FC150 & SL2050 floors",
      "Minimizes pinholing and air outgassing in self-levelling toppings",
      "Easy brush, squeegee, or short-pile roller application"
    ],
    "popular": false,
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": 79,
    "image": "https://dhawanassociates.co.in/wp-content/uploads/2026/07/da-prod-fosroc-nitoprime-25.jpg",
    "slug": "fosroc-nitoprime-25-epoxy-concrete-floor-primer"
  },
  {
    "id": 10131,
    "name": "Fosroc Nitoprime 31 High-Penetration Epoxy Primer for Dense & Damp Concrete",
    "seoTitle": "Fosroc Nitoprime 31 Moisture Tolerant Epoxy Primer | Buy Online",
    "seoDescription": "Shop Fosroc Nitoprime 31 moisture-tolerant two-pack epoxy resin primer for heavy-duty industrial concrete floors, epoxy screeds & chemical tank coatings.",
    "seoKeywords": "Fosroc Nitoprime 31, moisture tolerant epoxy primer, industrial floor primer Coimbatore",
    "description": "Fosroc Nitoprime 31 is a specialist two-component epoxy resin primer designed for high-build industrial floors and slightly damp concrete substrates where maximum interfacial adhesion under heavy forklift and thermal loads is critical.",
    "brand": "Fosroc",
    "topCategory": "Industrial",
    "subCategory": "Epoxy Paint",
    "price": "₹ 4905.00",
    "sizes": [
      4
    ],
    "sizePrices": {
      "4": 4905
    },
    "unit": "L",
    "properties": [
      "High-adhesion epoxy primer for dense & slightly damp concrete floors",
      "Ideal under Nitoflor TF5000 heavy-duty trowelled epoxy screeds",
      "Resistant to industrial oils, alkalis & thermal cycling",
      "Low-odour two-component formula ensures clean factory application"
    ],
    "popular": false,
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": 46,
    "image": "https://dhawanassociates.co.in/wp-content/uploads/2026/07/da-prod-fosroc-nitoprime-31.jpg",
    "slug": "fosroc-nitoprime-31-epoxy-primer-industrial-floors"
  },
  {
    "id": 10132,
    "name": "Fosroc Galvafroid Single-Pack Cold Galvanising Zinc-Rich Steel Protective Coating",
    "seoTitle": "Fosroc Galvafroid Cold Galvanising Zinc Coating | Buy Online",
    "seoDescription": "Buy Fosroc Galvafroid cold-galvanising zinc-rich protective paint for structural steel, welded joints, damaged galvanised surfaces & coastal iron structures.",
    "seoKeywords": "Fosroc Galvafroid, cold galvanising zinc paint, anti rust structural steel primer Coimbatore",
    "description": "Fosroc Galvafroid is a cold-applied zinc-rich paint containing over 92% metallic zinc in the dry film, providing true galvanic cathodic rust protection equivalent to hot-dip galvanising for structural steelwork, weld seams, and coastal metal structures.",
    "brand": "Fosroc",
    "topCategory": "Industrial",
    "subCategory": "Industrial Paint and Coatings",
    "price": "₹ 2410.00",
    "sizes": [
      1,
      4
    ],
    "sizePrices": {
      "1": 2410,
      "4": 9110
    },
    "unit": "L",
    "properties": [
      "Over 92% pure metallic zinc in dry film gives true cathodic protection",
      "Repairs damaged hot-dip galvanising & protects fresh weld seams",
      "Touch-dry in 30 minutes for rapid fabrication yard turnaround",
      "Stops sub-film rust creep even if the coating is mechanically scratched"
    ],
    "popular": false,
    "isAuthorised": true,
    "rating": 4.9,
    "reviews": 67,
    "image": "https://dhawanassociates.co.in/wp-content/uploads/2026/07/da-prod-fosroc-galvafroid.jpg",
    "slug": "fosroc-galvafroid-cold-galvanising-zinc-coating"
  },
  {
    "id": 10133,
    "name": "Fosroc Conbextra GP2 High-Strength Non-Shrink Cementitious Precision Grout",
    "seoTitle": "Fosroc Conbextra GP2 Non-Shrink Grout 25kg | Best Price",
    "seoDescription": "Buy genuine Fosroc Conbextra GP2 free-flow high-strength non-shrink precision grout (25kg bag) for machine baseplates, columns & bridge bearings in Coimbatore.",
    "seoKeywords": "Fosroc Conbextra GP2, Conbextra GP2 25kg price, non shrink cementitious grout Coimbatore",
    "description": "Fosroc Conbextra GP2 is India’s benchmark high-strength, free-flow, non-shrink cementitious precision grout (65 MPa compressive strength) used under heavy machinery baseplates, steel stanchions, crane rails, and precast concrete joints.",
    "brand": "Fosroc",
    "topCategory": "Industrial",
    "subCategory": "Industrial Paint and Coatings",
    "price": "₹ 650.00",
    "sizes": [
      25
    ],
    "sizePrices": {
      "25": 650
    },
    "unit": "kg",
    "properties": [
      "High early & ultimate compressive strength exceeding 65 MPa at 28 days",
      "Dual gaseous expansion compensates for shrinkage in plastic state",
      "Free-flow consistency fills intricate voids from 10 mm to 100 mm gap",
      "Chloride-free & iron-free formula eliminates rust staining"
    ],
    "popular": true,
    "isAuthorised": true,
    "rating": 4.9,
    "reviews": 265,
    "image": "https://5.imimg.com/data5/SELLER/Default/2025/8/535250719/FB/EK/VR/16494856/fosroc-conbextra-gp2-1000x1000.jpeg",
    "slug": "fosroc-conbextra-gp2-non-shrink-precision-grout"
  },
  {
    "id": 10134,
    "name": "Fosroc Conbextra GP1 General Purpose Non-Shrink Cementitious Free-Flow Grout",
    "seoTitle": "Fosroc Conbextra GP1 Non-Shrink Cement Grout 25kg | Buy Online",
    "seoDescription": "Order Fosroc Conbextra GP1 general-purpose non-shrink cementitious grout (25kg) for anchor pockets, column bases, precast panels & void filling in Coimbatore.",
    "seoKeywords": "Fosroc Conbextra GP1, Conbextra GP1 25kg price, general purpose non shrink grout Coimbatore",
    "description": "Fosroc Conbextra GP1 is a pre-packed, ready-to-use general-purpose non-shrink cementitious grout offering controlled positive expansion and 50+ MPa compressive strength for stanchion baseplates, anchor bolt pockets, and precast cavity filling.",
    "brand": "Fosroc",
    "topCategory": "Industrial",
    "subCategory": "Industrial Paint and Coatings",
    "price": "₹ 550.00",
    "sizes": [
      25
    ],
    "sizePrices": {
      "25": 550
    },
    "unit": "kg",
    "properties": [
      "Economical general-purpose non-shrink precision cement grout",
      "Achieves over 50 MPa 28-day compressive strength with zero bleed",
      "Ready to use on site — simply mix with measured clean water",
      "Ideal for baseplates, precast joints & anchor pockets (10–75 mm)"
    ],
    "popular": false,
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": 114,
    "image": "https://dhawanassociates.co.in/wp-content/uploads/2026/07/da-prod-fosroc-conbextra-gp1.jpg",
    "slug": "fosroc-conbextra-gp1-general-purpose-non-shrink-grout"
  },
  {
    "id": 10135,
    "name": "Fosroc Conbextra HF High-Flow Non-Shrink Precision Grout for Narrow Gaps",
    "seoTitle": "Fosroc Conbextra HF High-Flow Non-Shrink Grout 25kg | Buy",
    "seoDescription": "Buy Fosroc Conbextra HF high-flow non-shrink cementitious grout for long-pour machine baseplates, bridge bearings & narrow 10mm clearances at wholesale price.",
    "seoKeywords": "Fosroc Conbextra HF, high flow non shrink grout, bridge bearing grout Coimbatore",
    "description": "Fosroc Conbextra HF is a high-flow, non-shrink cementitious precision grout engineered for long pour distances and narrow clearances under turbines, compressors, bridge bearings, and heavy industrial baseplates without segregation.",
    "brand": "Fosroc",
    "topCategory": "Industrial",
    "subCategory": "Industrial Paint and Coatings",
    "price": "₹ 880.00",
    "sizes": [
      25
    ],
    "sizePrices": {
      "25": 880
    },
    "unit": "kg",
    "properties": [
      "Ultra-high fluidity flows long distances under complex baseplates",
      "High early strength (>28 MPa in 24 hrs) & >70 MPa at 28 days",
      "Dual expansion system guarantees full bearing area contact",
      "Zero metallic iron content prevents rust expansion and staining"
    ],
    "popular": false,
    "isAuthorised": true,
    "rating": 4.9,
    "reviews": 78,
    "image": "https://dhawanassociates.co.in/wp-content/uploads/2026/07/da-prod-fosroc-conbextra-hf.jpg",
    "slug": "fosroc-conbextra-hf-high-flow-non-shrink-grout"
  },
  {
    "id": 10136,
    "name": "Fosroc Conbextra UW Anti-Washout Underwater Non-Shrink Cementitious Grout",
    "seoTitle": "Fosroc Conbextra UW Underwater Non-Shrink Grout 25kg | Buy",
    "seoDescription": "Shop Fosroc Conbextra UW anti-washout non-shrink cementitious grout for marine piles, underwater bridge piers, tidal zones & submerged foundation repairs.",
    "seoKeywords": "Fosroc Conbextra UW, underwater non shrink grout, marine pile repair grout Coimbatore",
    "description": "Fosroc Conbextra UW is a specialist underwater non-shrink cementitious grout formulated with anti-washout polymers so it can be pumped directly into submerged marine structures, bridge piers, and tidal foundation cavities without losing strength.",
    "brand": "Fosroc",
    "topCategory": "Industrial",
    "subCategory": "Industrial Paint and Coatings",
    "price": "₹ 2270.00",
    "sizes": [
      25
    ],
    "sizePrices": {
      "25": 2270
    },
    "unit": "kg",
    "properties": [
      "Specially formulated anti-washout grout displaces water cleanly",
      "Achieves high compressive strength even when placed underwater",
      "Non-shrink positive expansion locks tightly around marine piles",
      "Resists seawater sulphate & chloride attack in tidal environments"
    ],
    "popular": false,
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": 42,
    "image": "https://dhawanassociates.co.in/wp-content/uploads/2026/07/da-prod-fosroc-conbextra-uw.jpg",
    "slug": "fosroc-conbextra-uw-underwater-non-shrink-grout"
  },
  {
    "id": 10137,
    "name": "Fosroc Conbextra EP10 Low-Viscosity High-Strength Epoxy Resin Precision Grout",
    "seoTitle": "Fosroc Conbextra EP10 Epoxy Precision Grout | Rainbow Paints",
    "seoDescription": "Buy Fosroc Conbextra EP10 solvent-free low-viscosity epoxy resin grout for dynamic machinery, crane rails, anchor bolts & narrow 0.25mm–10mm structural gaps.",
    "seoKeywords": "Fosroc Conbextra EP10, epoxy resin grout price, dynamic machinery baseplate grout Coimbatore",
    "description": "Fosroc Conbextra EP10 is a two-component, solvent-free low-viscosity epoxy resin grout delivering rapid 90+ MPa compressive strength and extreme dynamic vibration resistance for crane rails, reciprocating compressors, and high-load anchor bolts.",
    "brand": "Fosroc",
    "topCategory": "Industrial",
    "subCategory": "Epoxy Paint",
    "price": "₹ 2445.00",
    "sizes": [
      1.5,
      6
    ],
    "sizePrices": {
      "6": 9240,
      "1.5": 2445
    },
    "unit": "L",
    "properties": [
      "Ultra-high 90+ MPa compressive strength resists heavy dynamic loads",
      "Low viscosity effortlessly penetrates tight 0.25 mm to 10 mm gaps",
      "Rapid strength gain enables fast machinery commissioning",
      "Impervious to industrial oils, lubricants, acids & aggressive alkalis"
    ],
    "popular": false,
    "isAuthorised": true,
    "rating": 4.9,
    "reviews": 86,
    "image": "https://dhawanassociates.co.in/wp-content/uploads/2026/07/da-prod-fosroc-conbextra-ep10.jpg",
    "slug": "fosroc-conbextra-ep10-low-viscosity-epoxy-grout"
  },
  {
    "id": 10138,
    "name": "Fosroc Conbextra HES Rapid Early-Strength Non-Shrink Cementitious Grout",
    "seoTitle": "Fosroc Conbextra HES Rapid Strength Non-Shrink Grout 25kg",
    "seoDescription": "Order Fosroc Conbextra HES rapid early-strength non-shrink grout (25kg) for fast-track highway bearings, runway repairs & urgent industrial machinery grouting.",
    "seoKeywords": "Fosroc Conbextra HES, rapid hardening non shrink grout, fast track baseplate grout",
    "description": "Fosroc Conbextra HES is a rapid early-strength non-shrink cementitious precision grout formulated for time-critical installations where machinery or traffic loads must be restored within hours of grouting.",
    "brand": "Fosroc",
    "topCategory": "Industrial",
    "subCategory": "Industrial Paint and Coatings",
    "price": "₹ 1375.00",
    "sizes": [
      25
    ],
    "sizePrices": {
      "25": 1375
    },
    "unit": "kg",
    "properties": [
      "Ultra-rapid early strength gain allows quick return to service",
      "Non-shrink free-flow consistency fills precision baseplate voids",
      "High 28-day strength with excellent vibration & impact resistance",
      "Pre-blended factory quality — only add measured clean water"
    ],
    "popular": false,
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": 53,
    "image": "https://dhawanassociates.co.in/wp-content/uploads/2026/07/da-prod-fosroc-conbextra-hes.jpg",
    "slug": "fosroc-conbextra-hes-rapid-strength-non-shrink-grout"
  },
  {
    "id": 10139,
    "name": "Fosroc Lokfix E77 Heavy-Duty Pure Epoxy Chemical Rebar & Stud Anchor Cartridge",
    "seoTitle": "Fosroc Lokfix E77 Pure Epoxy Chemical Anchor 585ml | Buy",
    "seoDescription": "Buy Fosroc Lokfix E77 heavy-duty pure epoxy chemical anchor cartridge for post-installed rebar dowels, cracked concrete & seismic structural anchoring.",
    "seoKeywords": "Fosroc Lokfix E77, Lokfix E55S epoxy rebar anchor, chemical anchor bolt resin Coimbatore",
    "description": "Fosroc Lokfix E77 is a high-performance, two-component pure epoxy anchoring resin supplied in coaxial cartridges for heavy structural rebar dowelling, threaded anchor rods, and diamond-cored holes in cracked and uncracked concrete.",
    "brand": "Fosroc",
    "topCategory": "Industrial",
    "subCategory": "Epoxy Paint",
    "price": "₹ 1760.00",
    "sizes": [
      0.6
    ],
    "sizePrices": {
      "0.6": 1760
    },
    "unit": "L",
    "properties": [
      "Pure epoxy resin certified for heavy structural rebar & stud anchoring",
      "Zero shrinkage allows close edge distances & deep embedment",
      "Suitable for dry, damp & flooded concrete drill holes",
      "Dispenses cleanly with standard dual-cartridge applicator gun"
    ],
    "popular": true,
    "isAuthorised": true,
    "rating": 4.9,
    "reviews": 132,
    "image": "https://dhawanassociates.co.in/wp-content/uploads/2026/07/da-prod-fosroc-lokfix-e77.jpg",
    "slug": "fosroc-lokfix-e77-pure-epoxy-chemical-rebar-anchor"
  },
  {
    "id": 10140,
    "name": "Fosroc Lokfix S/FS Fast-Setting Polyester Resin Chemical Anchoring Grout",
    "seoTitle": "Fosroc Lokfix S/FS Fast-Setting Polyester Anchor Grout | Buy",
    "seoDescription": "Shop Fosroc Lokfix S/FS two-component polyester resin anchoring grout for rapid installation of starter bars, railings, crash barriers & machinery bolts.",
    "seoKeywords": "Fosroc Lokfix S, Fosroc Lokfix FS, polyester resin anchor grout, rebar fixing chemical Coimbatore",
    "description": "Fosroc Lokfix S / FS is a high-strength, two-component polyester resin anchoring grout that cures rapidly to lock steel bolts, starter bars, safety railings, and heavy fixtures permanently into concrete, rock, and solid brickwork.",
    "brand": "Fosroc",
    "topCategory": "Industrial",
    "subCategory": "Industrial Paint and Coatings",
    "price": "₹ 525.00",
    "sizes": [
      0.5,
      2.5
    ],
    "sizePrices": {
      "0.5": 525,
      "2.5": 2270
    },
    "unit": "L",
    "properties": [
      "Rapid curing achieves full anchor load capacity within hours",
      "Vibration-resistant & corrosion-proof encapsulation of steel bolts",
      "High pull-out strength in concrete, rock & masonry substrates",
      "Available in Pourable (P) and Thixotropic (S) grades for walls/ceilings"
    ],
    "popular": true,
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": 149,
    "image": "https://dhawanassociates.co.in/wp-content/uploads/2026/07/da-prod-fosroc-lokfix-s-fs.jpg",
    "slug": "fosroc-lokfix-s-fs-polyester-resin-anchor-grout"
  },
  {
    "id": 10141,
    "name": "Fosroc Lokfix P Pourable High-Strength Polyester Resin Bolt Anchoring Grout",
    "seoTitle": "Fosroc Lokfix P Pourable Polyester Anchor Grout | Coimbatore",
    "seoDescription": "Buy Fosroc Lokfix P pourable polyester resin chemical grout for vertical downward anchor bolts, baseplate hold-down bolts & machinery foundations.",
    "seoKeywords": "Fosroc Lokfix P, pourable polyester anchor grout, machine bolt fixing resin Coimbatore",
    "description": "Fosroc Lokfix P is a free-flowing pourable grade of two-component polyester resin grout specifically designed for vertical downward anchor bolt pockets, industrial hold-down bolts, and rapid rebar grouting.",
    "brand": "Fosroc",
    "topCategory": "Industrial",
    "subCategory": "Industrial Paint and Coatings",
    "price": "₹ 505.00",
    "sizes": [
      0.5,
      2.5
    ],
    "sizePrices": {
      "0.5": 505,
      "2.5": 2190
    },
    "unit": "L",
    "properties": [
      "Free-flowing pourable grade fills vertical bolt pockets effortlessly",
      "Rapid load-bearing cure minimizes industrial shutdown time",
      "Impervious to moisture, groundwater & corrosive site chemicals",
      "Pre-proportioned resin & catalyst pack eliminates mixing errors"
    ],
    "popular": false,
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": 83,
    "image": "https://dhawanassociates.co.in/wp-content/uploads/2026/07/da-prod-fosroc-lokfix.jpg",
    "slug": "fosroc-lokfix-p-pourable-polyester-anchor-grout"
  },
  {
    "id": 10142,
    "name": "Fosroc Renderoc RG Free-Flowing Shrinkage-Compensated Structural Micro-Concrete",
    "seoTitle": "Fosroc Renderoc RG Structural Micro-Concrete 25kg | Buy Online",
    "seoDescription": "Buy genuine Fosroc Renderoc RG free-flowing shrinkage-compensated micro-concrete (25kg) for RCC column jacketing, beam rehabilitation & honeycombed concrete.",
    "seoKeywords": "Fosroc Renderoc RG, Renderoc RG 25kg price, micro concrete column jacketing Coimbatore",
    "description": "Fosroc Renderoc RG is a pre-bagged, dual shrinkage-compensated, free-flowing micro-concrete requiring only clean water on site. Engineered for large-volume structural repairs, RCC column jacketing, soffit rebuilding, and congested rebar zones.",
    "brand": "Fosroc",
    "topCategory": "Industrial",
    "subCategory": "Industrial Paint and Coatings",
    "price": "₹ 760.00",
    "sizes": [
      25
    ],
    "sizePrices": {
      "25": 760
    },
    "unit": "kg",
    "properties": [
      "Free-flowing micro-concrete fills congested rebar without vibration",
      "Dual expansion compensates for shrinkage in plastic & hardened states",
      "High structural compressive strength (>50 MPa) & low permeability",
      "Ideal for RCC column jacketing, beam repairs & bridge piers"
    ],
    "popular": true,
    "isAuthorised": true,
    "rating": 4.9,
    "reviews": 218,
    "image": "https://dhawanassociates.co.in/wp-content/uploads/2026/07/da-prod-fosroc-renderoc-rg.jpg",
    "slug": "fosroc-renderoc-rg-structural-micro-concrete"
  },
  {
    "id": 10143,
    "name": "Fosroc Renderoc HS High-Strength Polymer Modified Structural Repair Mortar",
    "seoTitle": "Fosroc Renderoc HS Structural Concrete Repair Mortar 25kg",
    "seoDescription": "Order Fosroc Renderoc HS high-strength polymer-modified cementitious concrete repair mortar (25kg) for overhead beams, columns, slabs & marine concrete.",
    "seoKeywords": "Fosroc Renderoc HS, Renderoc HS Xtra 25kg price, polymer modified repair mortar Coimbatore",
    "description": "Fosroc Renderoc HS is a single-component, fibre-reinforced, polymer-modified structural repair mortar offering high compressive strength (>55 MPa), low permeability, and excellent overhead build for distressed RCC columns, beams, and coastal structures.",
    "brand": "Fosroc",
    "topCategory": "Industrial",
    "subCategory": "Industrial Paint and Coatings",
    "price": "₹ 1505.00",
    "sizes": [
      25
    ],
    "sizePrices": {
      "25": 1505
    },
    "unit": "kg",
    "properties": [
      "High-strength (>55 MPa) polymer-modified structural repair mortar",
      "Fibre-reinforced low-sag formula for vertical & overhead repairs",
      "Extremely low permeability blocks CO2 & chloride-induced rebar rust",
      "Pre-bagged ready-to-mix quality — just add clean water"
    ],
    "popular": false,
    "isAuthorised": true,
    "rating": 4.9,
    "reviews": 105,
    "image": "https://dhawanassociates.co.in/wp-content/uploads/2026/07/da-prod-fosroc-renderoc-hs.jpg",
    "slug": "fosroc-renderoc-hs-structural-concrete-repair-mortar"
  },
  {
    "id": 10144,
    "name": "Fosroc Renderoc HB High-Build Lightweight Overhead Concrete Repair Mortar",
    "seoTitle": "Fosroc Renderoc HB High-Build Overhead Repair Mortar 25kg",
    "seoDescription": "Buy Fosroc Renderoc HB lightweight high-build cementitious repair mortar for thick overhead ceiling slabs, vertical walls & spalled concrete without formwork.",
    "seoKeywords": "Fosroc Renderoc HB, overhead concrete repair mortar, spalled ceiling repair compound Coimbatore",
    "description": "Fosroc Renderoc HB is a lightweight, polymer-modified, high-build repair mortar that can be hand-applied up to 75 mm vertically and 50 mm overhead in a single pass without sagging or formwork—ideal for ceiling soffits and spalled balconies.",
    "brand": "Fosroc",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 1810.00",
    "sizes": [
      25
    ],
    "sizePrices": {
      "25": 1810
    },
    "unit": "kg",
    "properties": [
      "Lightweight high-build formula applies up to 50 mm overhead without sag",
      "Shrinkage-compensated polymer-modified mortar prevents debonding",
      "Low alkaline permeability protects repaired reinforcement steel",
      "Eliminates expensive shuttering for ceiling & facade spall repairs"
    ],
    "popular": false,
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": 84,
    "image": "https://dhawanassociates.co.in/wp-content/uploads/2026/07/da-prod-fosroc-renderoc-hb.jpg",
    "slug": "fosroc-renderoc-hb-high-build-overhead-repair-mortar"
  },
  {
    "id": 10145,
    "name": "Fosroc Renderoc S2 Fibre-Reinforced Structural Concrete Reinstatement Mortar",
    "seoTitle": "Fosroc Renderoc S2 Polymer Modified Repair Mortar 25kg | Buy",
    "seoDescription": "Shop Fosroc Renderoc S2 shrinkage-compensated fibre-reinforced polymer modified repair mortar (25kg) for RCC columns, beams, water tanks & chajjas.",
    "seoKeywords": "Fosroc Renderoc S2, Renderoc S2 25kg price, polymer modified repair mortar Coimbatore",
    "description": "Fosroc Renderoc S2 is a widely specified, single-component polymer-modified cementitious reinstatement mortar reinforced with synthetic fibres. Delivers strong structural bonding, high abrasion resistance, and low shrinkage for general RCC repair.",
    "brand": "Fosroc",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 1095.00",
    "sizes": [
      25
    ],
    "sizePrices": {
      "25": 1095
    },
    "unit": "kg",
    "properties": [
      "Polymer-modified & fibre-reinforced for crack-free RCC reinstatement",
      "Applies easily up to 40 mm vertical and 25 mm overhead per layer",
      "Low water permeability resists dampness and carbonation attack",
      "Ideal for damaged columns, balconies, chajjas & industrial slabs"
    ],
    "popular": true,
    "isAuthorised": true,
    "rating": 4.9,
    "reviews": 172,
    "image": "https://5.imimg.com/data5/SELLER/Default/2025/2/486846454/WH/UT/EC/16494856/renderoc-s2-concrete-reinstatement-mortar-1000x1000.jpg",
    "slug": "fosroc-renderoc-s2-concrete-reinstatement-mortar"
  },
  {
    "id": 10146,
    "name": "Fosroc Renderoc FC Polymer-Modified Cementitious Fairing Coat & Surface Leveller",
    "seoTitle": "Fosroc Renderoc FC Cementitious Fairing Coat 25kg | Buy Online",
    "seoDescription": "Buy Fosroc Renderoc FC polymer-modified fairing coat (25kg) to fill blowholes, honeycombing & surface imperfections up to 3mm before Dekguard protective paint.",
    "seoKeywords": "Fosroc Renderoc FC, cementitious fairing coat, concrete blowhole filler Coimbatore",
    "description": "Fosroc Renderoc FC is a fine-grade, polymer-modified cementitious fairing coat engineered to level concrete surfaces and fill blowholes, pinholes, and shuttering marks from feather-edge up to 3 mm prior to decorative or anti-carbonation coatings.",
    "brand": "Fosroc",
    "topCategory": "Home Paint",
    "subCategory": "Primers",
    "price": "₹ 1465.00",
    "sizes": [
      25
    ],
    "sizePrices": {
      "25": 1465
    },
    "unit": "kg",
    "properties": [
      "Fills concrete blowholes & honeycombing from feather-edge to 3 mm",
      "Creates a smooth, pinhole-free base for Dekguard & exterior paints",
      "Excellent adhesion to concrete with zero priming required",
      "Resists weather exposure, mild thermal shock & shrinkage cracking"
    ],
    "popular": false,
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": 69,
    "image": "https://dhawanassociates.co.in/wp-content/uploads/2026/07/da-prod-fosroc-renderoc-fc.jpg",
    "slug": "fosroc-renderoc-fc-cementitious-fairing-coat"
  },
  {
    "id": 10147,
    "name": "Fosroc Renderoc Plug Rapid-Setting Water-Stopping Cementitious Leak Plug Mortar",
    "seoTitle": "Fosroc Renderoc Plug Rapid Water-Stop Mortar | Coimbatore",
    "seoDescription": "Buy Fosroc Renderoc Plug rapid-setting waterproofing mortar to stop active running water leaks in basements, sumps, water tanks & tunnels within 1–2 minutes.",
    "seoKeywords": "Fosroc Renderoc Plug, active water leak plug mortar, rapid setting waterproof cement Coimbatore",
    "description": "Fosroc Renderoc Plug is an ultra-rapid-setting hydraulic cementitious powder that sets within 1 to 2 minutes even under flowing water pressure, instantly plugging active leaks and gushing cracks in basements, underground sumps, and water tanks.",
    "brand": "Fosroc",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 185.00",
    "sizes": [
      1,
      5,
      25
    ],
    "sizePrices": {
      "1": 185,
      "5": 790,
      "25": 3160
    },
    "unit": "kg",
    "properties": [
      "Stops active running water leaks in just 1 to 2 minutes",
      "Expands slightly on setting to form a tight permanent watertight plug",
      "Chloride-free & safe for potable water tanks and basements",
      "Just hand-mix with clean water and press firmly into active leak"
    ],
    "popular": true,
    "isAuthorised": true,
    "rating": 4.9,
    "reviews": 194,
    "image": "https://dhawanassociates.co.in/wp-content/uploads/2026/07/da-prod-fosroc-renderoc-plug.jpg",
    "slug": "fosroc-renderoc-plug-rapid-water-stopping-mortar"
  },
  {
    "id": 10148,
    "name": "Fosroc Renderoc GP General Purpose Polymer-Modified Concrete Patching Mortar",
    "seoTitle": "Fosroc Renderoc GP General Concrete Repair Mortar 25kg | Buy",
    "seoDescription": "Order Fosroc Renderoc GP economical polymer-modified cementitious repair mortar (25kg) for general masonry patching, plaster repair & concrete edges.",
    "seoKeywords": "Fosroc Renderoc GP, general purpose concrete repair mortar, masonry patching compound",
    "description": "Fosroc Renderoc GP is a cost-effective, ready-to-use polymer-modified cementitious repair mortar formulated for everyday concrete and masonry patching, honeycombing repairs, and smoothing damaged edges on residential and commercial sites.",
    "brand": "Fosroc",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 840.00",
    "sizes": [
      25
    ],
    "sizePrices": {
      "25": 840
    },
    "unit": "kg",
    "properties": [
      "Economical ready-to-use polymer-modified patching mortar",
      "Low shrinkage & strong adhesion to concrete and brickwork",
      "Smooth trowelable consistency ideal for corners, edges & pockets",
      "Single-component factory blend ensures uniform site strength"
    ],
    "popular": false,
    "isAuthorised": true,
    "rating": 4.7,
    "reviews": 71,
    "image": "https://dhawanassociates.co.in/wp-content/uploads/2026/07/da-prod-fosroc-renderoc-gp.jpg",
    "slug": "fosroc-renderoc-gp-general-concrete-repair-mortar"
  },
  {
    "id": 10149,
    "name": "Fosroc Nitomortar S Heavy-Duty Three-Component Epoxy Resin Structural Repair Mortar",
    "seoTitle": "Fosroc Nitomortar S Heavy-Duty Epoxy Repair Mortar | Buy Online",
    "seoDescription": "Buy Fosroc Nitomortar S high-strength 3-part epoxy repair mortar for industrial floor nosings, expansion joint arrises & chemical-exposed concrete.",
    "seoKeywords": "Fosroc Nitomortar S, epoxy concrete repair mortar, industrial floor joint repair Coimbatore",
    "description": "Fosroc Nitomortar S is a dense, abrasion- and chemical-resistant three-component epoxy resin mortar achieving >65 MPa compressive strength for repairing broken warehouse floor joints, stair nosings, crane plinths, and acid-eroded concrete.",
    "brand": "Fosroc",
    "topCategory": "Industrial",
    "subCategory": "Epoxy Paint",
    "price": "₹ 2525.00",
    "sizes": [
      5,
      20
    ],
    "sizePrices": {
      "5": 2525,
      "20": 9495
    },
    "unit": "kg",
    "properties": [
      "High early & ultimate compressive strength (>65 MPa) under heavy traffic",
      "Impervious to industrial oils, solvents, acids & aggressive salts",
      "High abrasion & impact resistance for warehouse floor joint arrises",
      "Zero shrinkage cure ensures a permanent monolithic structural bond"
    ],
    "popular": false,
    "isAuthorised": true,
    "rating": 4.9,
    "reviews": 66,
    "image": "https://dhawanassociates.co.in/wp-content/uploads/2026/07/da-prod-fosroc-nitomortar-s.jpg",
    "slug": "fosroc-nitomortar-s-epoxy-structural-repair-mortar"
  },
  {
    "id": 10150,
    "name": "Fosroc Patchroc GP Rapid-Hardening High-Strength Concrete Floor & Road Patch Mortar",
    "seoTitle": "Fosroc Patchroc GP Rapid Concrete Floor Patch Mortar 25kg",
    "seoDescription": "Shop Fosroc Patchroc GP rapid-hardening cementitious floor & road repair mortar (25kg). Accepts foot & forklift traffic within 2–4 hours. Buy online!",
    "seoKeywords": "Fosroc Patchroc GP, rapid concrete floor repair mortar, industrial warehouse pothole patch",
    "description": "Fosroc Patchroc GP is a fast-setting, high-strength cementitious floor and pavement patching mortar that allows rapid repair of potholes, spalled warehouse slabs, loading bays, and concrete roads with minimal operational downtime.",
    "brand": "Fosroc",
    "topCategory": "Industrial",
    "subCategory": "Industrial Paint and Coatings",
    "price": "₹ 1505.00",
    "sizes": [
      25
    ],
    "sizePrices": {
      "25": 1505
    },
    "unit": "kg",
    "properties": [
      "Rapid strength gain accepts foot & vehicular traffic within hours",
      "High abrasion resistance for factory floors, docks & concrete roads",
      "Shrinkage-compensated formula bonds tightly from 10 mm to 50 mm",
      "Chloride-free pre-packed dry mortar — just add clean water"
    ],
    "popular": false,
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": 59,
    "image": "https://dhawanassociates.co.in/wp-content/uploads/2026/07/da-prod-fosroc-patchroc-gp.jpg",
    "slug": "fosroc-patchroc-gp-rapid-concrete-floor-patch-mortar"
  },
  {
    "id": 10151,
    "name": "Fosroc Nitotile GP Standard Cementitious Ceramic Floor & Wall Tile Adhesive",
    "seoTitle": "Fosroc Nitotile GP Ceramic Tile Adhesive 20kg | Best Price",
    "seoDescription": "Buy Fosroc Nitotile GP polymer-modified ceramic tile adhesive (20kg bag) for interior floor & wall ceramic tiles. Ready-to-mix, non-slip & strong bond.",
    "seoKeywords": "Fosroc Nitotile GP, Nitotile GP 20kg price, ceramic tile adhesive Coimbatore",
    "description": "Fosroc Nitotile GP is a high-quality, polymer-modified cementitious tile adhesive (IS 15477 Type 1) engineered for fixing interior ceramic floor and wall tiles over concrete and cement plaster with zero tile soaking required.",
    "brand": "Fosroc",
    "topCategory": "Home Paint",
    "subCategory": "Tile Adhesives",
    "price": "₹ 505.00",
    "sizes": [
      20
    ],
    "sizePrices": {
      "20": 505
    },
    "unit": "kg",
    "properties": [
      "IS 15477 Type 1 polymer-modified adhesive for ceramic floor & wall tiles",
      "Eliminates pre-soaking of tiles & prevents hollow tile sound",
      "Non-slip thixotropic paste with extended open working time",
      "Ready-to-use dry grey powder — just mix with clean water"
    ],
    "popular": true,
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": 162,
    "image": "https://dhawanassociates.co.in/wp-content/uploads/2026/07/da-prod-fosroc-nitotile-gp.jpg",
    "slug": "fosroc-nitotile-gp-ceramic-tile-adhesive"
  },
  {
    "id": 10152,
    "name": "Fosroc Nitotile GPX High Polymer Modified Vitrified & Interior Wall Tile Adhesive",
    "seoTitle": "Fosroc Nitotile GPX Vitrified Tile Adhesive 20kg | Coimbatore",
    "seoDescription": "Shop Fosroc Nitotile GPX high-polymer modified vitrified & ceramic tile adhesive (20kg) for wall cladding, bathroom wet areas & tile-on-tile fixing.",
    "seoKeywords": "Fosroc Nitotile GPX, Nitotile GPX 20kg price, vitrified tile adhesive Coimbatore",
    "description": "Fosroc Nitotile GPX is a superior polymer-modified cementitious adhesive (IS 15477 Type 2) specially formulated for fixing low-porosity vitrified tiles, porcelain tiles, and glass mosaics on interior walls, floors, and bathroom wet areas.",
    "brand": "Fosroc",
    "topCategory": "Home Paint",
    "subCategory": "Tile Adhesives",
    "price": "₹ 715.00",
    "sizes": [
      20
    ],
    "sizePrices": {
      "20": 715
    },
    "unit": "kg",
    "properties": [
      "IS 15477 Type 2 high-bond adhesive for vitrified & porcelain tiles",
      "Zero vertical slip formula secures large wall tiles cleanly",
      "Water-resistant bond ideal for bathrooms, kitchens & wet zones",
      "Suitable for tile-on-tile renovation over sound existing floors"
    ],
    "popular": true,
    "isAuthorised": true,
    "rating": 4.9,
    "reviews": 184,
    "image": "https://dhawanassociates.co.in/wp-content/uploads/2026/07/da-prod-fosroc-nitotile-gpx.jpg",
    "slug": "fosroc-nitotile-gpx-vitrified-tile-adhesive"
  },
  {
    "id": 10153,
    "name": "Fosroc Nitotile GTA Heavy-Duty Granite, Marble & Large Format Stone Tile Adhesive",
    "seoTitle": "Fosroc Nitotile GTA Granite & Stone Tile Adhesive 20kg | Buy",
    "seoDescription": "Buy Fosroc Nitotile GTA high-strength flexible adhesive (20kg) for heavy granite, natural marble, large-format vitrified slabs & exterior facade cladding.",
    "seoKeywords": "Fosroc Nitotile GTA, granite marble tile adhesive 20kg, heavy stone adhesive Coimbatore",
    "description": "Fosroc Nitotile GTA is a heavy-duty, highly polymer-modified flexible adhesive (IS 15477 Type 3) crafted for permanent fixing of heavy granite, natural marble, large-format vitrified slabs, and external facade stone cladding.",
    "brand": "Fosroc",
    "topCategory": "Home Paint",
    "subCategory": "Tile Adhesives",
    "price": "₹ 945.00",
    "sizes": [
      20
    ],
    "sizePrices": {
      "20": 945
    },
    "unit": "kg",
    "properties": [
      "IS 15477 Type 3 high-strength adhesive for granite, marble & heavy stone",
      "Superior sag resistance holds heavy vertical cladding stones firmly",
      "Accommodates thermal expansion on exterior walls & sunlit terraces",
      "High tensile adhesion prevents hollowing under heavy foot traffic"
    ],
    "popular": true,
    "isAuthorised": true,
    "rating": 4.9,
    "reviews": 147,
    "image": "https://5.imimg.com/data5/SELLER/Default/2023/7/324482096/HL/KR/BV/16494856/fosroc-nitotile-gta-tile-adhesive-500x500.webp",
    "slug": "fosroc-nitotile-gta-granite-marble-stone-adhesive"
  },
  {
    "id": 10154,
    "name": "Fosroc Nitotile MPA Multipurpose Polymer-Modified Tile & Submerged Pool Adhesive",
    "seoTitle": "Fosroc Nitotile MPA Multipurpose & Pool Tile Adhesive 20kg",
    "seoDescription": "Order Fosroc Nitotile MPA high-polymer multipurpose tile adhesive (20kg) for swimming pools, submerged water bodies, large vitrified tiles & tile-on-tile.",
    "seoKeywords": "Fosroc Nitotile MPA, swimming pool tile adhesive, waterproof tile fixing mortar Coimbatore",
    "description": "Fosroc Nitotile MPA is a premium multipurpose, water-resistant polymer-modified adhesive ideal for permanently fixing vitrified tiles, glass mosaic tiles, and stone in submerged swimming pools, spas, and heavy-duty commercial floors.",
    "brand": "Fosroc",
    "topCategory": "Home Paint",
    "subCategory": "Tile Adhesives",
    "price": "₹ 865.00",
    "sizes": [
      20
    ],
    "sizePrices": {
      "20": 865
    },
    "unit": "kg",
    "properties": [
      "Submerged water-resistant bond ideal for swimming pools & spas",
      "High shear strength for tile-on-tile renovations & commercial floors",
      "Non-shrink polymer formula prevents efflorescence & tile popping",
      "Extended open time ensures easy tile alignment on large areas"
    ],
    "popular": false,
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": 93,
    "image": "https://dhawanassociates.co.in/wp-content/uploads/2026/07/da-prod-fosroc-nitotile-xs.jpg",
    "slug": "fosroc-nitotile-mpa-multipurpose-pool-tile-adhesive"
  },
  {
    "id": 10155,
    "name": "Fosroc Nitotile Grout Water-Resistant Polymer-Modified Cementitious Tile Joint Grout",
    "seoTitle": "Fosroc Nitotile Grout Polymer Tile Joint Filler | Buy Online",
    "seoDescription": "Buy Fosroc Nitotile Grout non-shrink polymer-modified cementitious tile joint grout (1kg / 10kg) for bathroom, kitchen & floor tile joints up to 6mm wide.",
    "seoKeywords": "Fosroc Nitotile Grout, tile joint filler powder, waterproof bathroom tile grout Coimbatore",
    "description": "Fosroc Nitotile Grout is a fine, non-shrink, water-resistant cementitious tile joint filler formulated to seal ceramic, vitrified, and stone tile joints up to 6 mm wide without cracking, powdering, or fungal staining.",
    "brand": "Fosroc",
    "topCategory": "Home Paint",
    "subCategory": "Tile Adhesives",
    "price": "₹ 145.00",
    "sizes": [
      1,
      10
    ],
    "sizePrices": {
      "1": 145,
      "10": 1250
    },
    "unit": "kg",
    "properties": [
      "Non-shrink, crack-free tile joint grout for 1 mm to 6 mm widths",
      "Water-repellent & anti-fungal finish ideal for wet bathrooms",
      "Smooth fine texture wipes clean easily without scratching glaze",
      "Available in White, Ivory, Grey & designer architectural shades"
    ],
    "popular": false,
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": 118,
    "image": "https://dhawanassociates.co.in/wp-content/uploads/2026/07/da-prod-fosroc-nitotile-grout.jpg",
    "slug": "fosroc-nitotile-grout-cementitious-tile-joint-filler"
  },
  {
    "id": 10156,
    "name": "Fosroc Nitotile EPW Grout Water-Washable Stain-Free Epoxy Tile Joint Grout",
    "seoTitle": "Fosroc Nitotile EPW Water-Washable Epoxy Tile Grout | Buy",
    "seoDescription": "Shop Fosroc Nitotile EPW Grout 3-component stain-free, waterproof, anti-bacterial epoxy tile grout for bathrooms, kitchens, hospitals & swimming pools.",
    "seoKeywords": "Fosroc Nitotile EPW Grout, epoxy tile grout 1kg 5kg price, stain free waterproof grout Coimbatore",
    "description": "Fosroc Nitotile EPW Grout is a three-component, water-washable, 100% waterproof and stain-proof epoxy tile joint grout engineered for residential bathrooms, modular kitchens, hospitals, commercial kitchens, and swimming pools.",
    "brand": "Fosroc",
    "topCategory": "Home Paint",
    "subCategory": "Tile Adhesives",
    "price": "₹ 715.00",
    "sizes": [
      1,
      5
    ],
    "sizePrices": {
      "1": 715,
      "5": 3250
    },
    "unit": "kg",
    "properties": [
      "100% waterproof, stain-free & anti-bacterial epoxy tile joint filler",
      "Easy water-washable cleanup leaves zero haze on vitrified tiles",
      "Resists bathroom cleaners, cooking oils, mild acids & black mould",
      "Permanent colour stability with high mechanical abrasion strength"
    ],
    "popular": true,
    "isAuthorised": true,
    "rating": 4.9,
    "reviews": 176,
    "image": "https://dhawanassociates.co.in/wp-content/uploads/2026/07/da-prod-fosroc-nitotile-epw-grout.jpg",
    "slug": "fosroc-nitotile-epw-water-washable-epoxy-tile-grout"
  },
  {
    "id": 10157,
    "name": "Fosroc Nitotile Epoxy Grout Industrial Chemical-Resistant Tile Jointing Grout",
    "seoTitle": "Fosroc Nitotile Epoxy Grout Chemical Resistant Tile Grout",
    "seoDescription": "Order Fosroc Nitotile Epoxy Grout heavy-duty chemical-resistant epoxy tile grout for dairies, pharma plants, battery rooms, food factories & labs.",
    "seoKeywords": "Fosroc Nitotile Epoxy Grout, chemical resistant industrial tile grout, acid proof tile grout",
    "description": "Fosroc Nitotile Epoxy Grout is an industrial-grade, solvent-free epoxy resin tile jointing grout delivering exceptional resistance against organic acids, alkalis, hot washdowns, and heavy chemical spills in food factories, dairies, and laboratories.",
    "brand": "Fosroc",
    "topCategory": "Industrial",
    "subCategory": "Epoxy Paint",
    "price": "₹ 4015.00",
    "sizes": [
      5
    ],
    "sizePrices": {
      "5": 4015
    },
    "unit": "kg",
    "properties": [
      "Heavy-duty resistance to acids, alkalis, fats & industrial solvents",
      "Impervious hygienic surface inhibits bacterial & fungal growth",
      "Withstands high-pressure hot water washdowns in food & pharma units",
      "High compressive and flexural strength prevents joint cracking"
    ],
    "popular": false,
    "isAuthorised": true,
    "rating": 4.9,
    "reviews": 64,
    "image": "https://dhawanassociates.co.in/wp-content/uploads/2026/07/da-prod-fosroc-nitotile-epoxy-grout.jpg",
    "slug": "fosroc-nitotile-epoxy-grout-industrial-chemical-resistant"
  },
  {
    "id": 10158,
    "name": "Fosroc Thioflex 600 Two-Part Heavy-Duty Polysulphide Expansion Joint Sealant",
    "seoTitle": "Fosroc Thioflex 600 Polysulphide Expansion Joint Sealant | Buy",
    "seoDescription": "Buy Fosroc Thioflex 600 two-part polysulphide expansion joint sealant (4L) for concrete roads, basements, water tanks, bridges & terrace expansion joints.",
    "seoKeywords": "Fosroc Thioflex 600, Thioflex 600 4L price, polysulphide expansion joint sealant Coimbatore",
    "description": "Fosroc Thioflex 600 is a world-renowned, two-part polysulphide elastomeric joint sealant engineered for high-movement structural expansion joints in concrete buildings, terraces, water-retaining structures, basements, and highways.",
    "brand": "Fosroc",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 3120.00",
    "sizes": [
      4
    ],
    "sizePrices": {
      "4": 3120
    },
    "unit": "L",
    "properties": [
      "Accommodates ±25% continuous cyclic expansion joint movement",
      "Forms a tough, rubber-like waterproof seal resisting UV & fuels",
      "Available in Gun Grade (vertical) and Pouring Grade (horizontal)",
      "Complies with BS 4254 & IS 12118 for structural expansion joints"
    ],
    "popular": true,
    "isAuthorised": true,
    "rating": 4.9,
    "reviews": 164,
    "image": "https://dhawanassociates.co.in/wp-content/uploads/2026/07/da-prod-fosroc-thioflex-600.png",
    "slug": "fosroc-thioflex-600-polysulphide-expansion-joint-sealant"
  },
  {
    "id": 10159,
    "name": "Fosroc Nitoseal PU40 Single-Component Polyurethane Elastomeric Joint Sealant",
    "seoTitle": "Fosroc Nitoseal PU40 Polyurethane Joint Sealant 600ml | Buy",
    "seoDescription": "Shop Fosroc Nitoseal PU40 single-component polyurethane elastomeric joint sealant (600ml sausage) for precast panels, facade joints & concrete floors.",
    "seoKeywords": "Fosroc Nitoseal PU40, Nitoseal PU40 600ml price, polyurethane construction sealant Coimbatore",
    "description": "Fosroc Nitoseal PU40 is a ready-to-use, moisture-curing polyurethane elastomeric joint sealant delivering ±25% movement accommodation, excellent tear resistance, and paintability for precast wall panels, perimeter frames, and saw-cut floor joints.",
    "brand": "Fosroc",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 585.00",
    "sizes": [
      0.6
    ],
    "sizePrices": {
      "0.6": 585
    },
    "unit": "L",
    "properties": [
      "Ready-to-use 600 ml sausage requires zero on-site mixing",
      "High elastic recovery accommodates ±25% thermal joint movement",
      "Non-sag formulation adheres cleanly to concrete, brick, metal & glass",
      "UV-resistant, weatherproof & over-paintable with exterior emulsions"
    ],
    "popular": true,
    "isAuthorised": true,
    "rating": 4.9,
    "reviews": 158,
    "image": "https://dhawanassociates.co.in/wp-content/uploads/2026/07/da-prod-fosroc-nitoseal-pu40.jpg",
    "slug": "fosroc-nitoseal-pu40-polyurethane-joint-sealant"
  },
  {
    "id": 10160,
    "name": "Fosroc Nitoseal MS600 Immersion-Grade MS Polymer Elastomeric Joint Sealant",
    "seoTitle": "Fosroc Nitoseal MS600 MS Polymer Waterproof Joint Sealant",
    "seoDescription": "Buy Fosroc Nitoseal MS600 isocyanate-free MS polymer sealant (600ml) for potable water tanks, swimming pools, basements & damp concrete joints.",
    "seoKeywords": "Fosroc Nitoseal MS600, MS polymer waterproof sealant, swimming pool joint sealant Coimbatore",
    "description": "Fosroc Nitoseal MS600 is an advanced, isocyanate-free, single-component MS polymer elastomeric sealant formulated for permanent water-immersion joints in drinking water reservoirs, swimming pools, sewage plants, and damp facade joints.",
    "brand": "Fosroc",
    "topCategory": "Home Paint",
    "subCategory": "Waterproofing",
    "price": "₹ 790.00",
    "sizes": [
      0.6
    ],
    "sizePrices": {
      "0.6": 790
    },
    "unit": "L",
    "properties": [
      "Continuous water-immersion grade for water tanks & swimming pools",
      "Zero bubble formation even on damp substrates in humid climates",
      "Isocyanate-free, solvent-free & eco-friendly low-VOC formula",
      "High UV stability & ±25% elastomeric movement capability"
    ],
    "popular": false,
    "isAuthorised": true,
    "rating": 4.9,
    "reviews": 74,
    "image": "https://dhawanassociates.co.in/wp-content/uploads/2026/07/da-prod-fosroc-nitoseal-ms600.jpg",
    "slug": "fosroc-nitoseal-ms600-ms-polymer-waterproof-sealant"
  },
  {
    "id": 10161,
    "name": "Fosroc Colpor 200PF Pitch-Free Jet-Fuel & Oil Resistant Pavement Joint Sealant",
    "seoTitle": "Fosroc Colpor 200PF Fuel-Resistant Pavement Joint Sealant",
    "seoDescription": "Order Fosroc Colpor 200PF pitch-free polyurethane fuel- and oil-resistant cold-pour sealant (5L) for airport aprons, petrol stations & factory floors.",
    "seoKeywords": "Fosroc Colpor 200PF, fuel resistant joint sealant, petrol bunk concrete joint sealant",
    "description": "Fosroc Colpor 200PF is a cold-applied, pitch-free two-part polyurethane elastomer designed to seal horizontal concrete pavement joints exposed to petrol, diesel, aviation jet fuel, hydraulic oils, and heavy vehicular traffic.",
    "brand": "Fosroc",
    "topCategory": "Industrial",
    "subCategory": "Industrial Paint and Coatings",
    "price": "₹ 4650.00",
    "sizes": [
      5
    ],
    "sizePrices": {
      "5": 4650
    },
    "unit": "L",
    "properties": [
      "Resistant to petrol, diesel, aviation fuel & industrial hydraulic oils",
      "Cold-applied self-levelling pour fills pavement joints rapidly",
      "Pitch-free, non-toxic elastomer with ±25% movement capacity",
      "Ideal for fuel stations, airport runways, workshops & loading docks"
    ],
    "popular": false,
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": 41,
    "image": "https://dhawanassociates.co.in/wp-content/uploads/2026/07/da-prod-fosroc-colpor-200pf.jpg",
    "slug": "fosroc-colpor-200pf-fuel-resistant-pavement-sealant"
  },
  {
    "id": 10162,
    "name": "Fosroc Nitofill LV Ultra-Low-Viscosity Epoxy Structural Crack Injection Resin",
    "seoTitle": "Fosroc Nitofill LV Epoxy Structural Crack Injection Resin | Buy",
    "seoDescription": "Buy Fosroc Nitofill LV ultra-low-viscosity two-part epoxy resin (1L) for high-pressure structural injection of hairline concrete cracks (0.1mm–10mm).",
    "seoKeywords": "Fosroc Nitofill LV, epoxy crack injection resin, structural concrete crack grouting Coimbatore",
    "description": "Fosroc Nitofill LV is an ultra-low-viscosity, two-component solvent-free epoxy resin engineered for pressure injection into fine structural cracks (0.1 mm to 10 mm) in RCC slabs, beams, columns, and bridges to restore monolithic structural integrity.",
    "brand": "Fosroc",
    "topCategory": "Industrial",
    "subCategory": "Epoxy Paint",
    "price": "₹ 1885.00",
    "sizes": [
      1
    ],
    "sizePrices": {
      "1": 1885
    },
    "unit": "L",
    "properties": [
      "Ultra-low viscosity penetrates hairline cracks down to 0.1 mm",
      "Restores monolithic structural strength (>80 MPa compressive)",
      "Zero-shrinkage solvent-free cure bonds permanently inside dry/damp cracks",
      "Blocks water ingress and stops rebar corrosion inside concrete"
    ],
    "popular": false,
    "isAuthorised": true,
    "rating": 4.9,
    "reviews": 88,
    "image": "https://dhawanassociates.co.in/wp-content/uploads/2026/07/da-prod-fosroc-nitofill-lv.jpg",
    "slug": "fosroc-nitofill-lv-epoxy-crack-injection-resin"
  },
  {
    "id": 10163,
    "name": "Fosroc Nitoflor FC140 Two-Component Gloss Industrial Epoxy Floor Coating",
    "seoTitle": "Fosroc Nitoflor FC140 Industrial Epoxy Floor Coating | Buy",
    "seoDescription": "Buy Fosroc Nitoflor FC140 hard-wearing gloss epoxy resin floor coating (4L) for factories, warehouses, workshops, parking decks & cleanrooms in Coimbatore.",
    "seoKeywords": "Fosroc Nitoflor FC140, Nitoflor FC140 4L price, industrial epoxy floor paint Coimbatore",
    "description": "Fosroc Nitoflor FC140 is a two-component, high-gloss epoxy resin floor coating engineered to deliver a dust-free, oil-proof, easily cleaned protective floor finish for light-to-medium duty warehouses, workshops, auto garages, and production units.",
    "brand": "Fosroc",
    "topCategory": "Industrial",
    "subCategory": "Epoxy Paint",
    "price": "₹ 3630.00",
    "sizes": [
      4,
      20
    ],
    "sizePrices": {
      "4": 3630,
      "20": 17075
    },
    "unit": "L",
    "properties": [
      "Hard-wearing glossy epoxy floor finish resists oils, fuel & abrasion",
      "Eliminates concrete floor dusting in warehouses & workshops",
      "Hygienic seamless surface cleans effortlessly with industrial scrubbers",
      "Available in Industrial Grey, Green, Terracotta & safety shades"
    ],
    "popular": true,
    "isAuthorised": true,
    "rating": 4.9,
    "reviews": 138,
    "image": "https://dhawanassociates.co.in/wp-content/uploads/2026/07/da-prod-fosroc-nitoflor-fc140.jpg",
    "slug": "fosroc-nitoflor-fc140-industrial-epoxy-floor-coating"
  },
  {
    "id": 10164,
    "name": "Fosroc Nitoflor FC150 Solvent-Free High-Build Heavy-Duty Epoxy Floor Coating",
    "seoTitle": "Fosroc Nitoflor FC150 Solvent-Free High-Build Epoxy Floor",
    "seoDescription": "Shop Fosroc Nitoflor FC150 solvent-free high-build epoxy floor coating (200–400 micron) for pharma plants, food factories, auto plants & heavy warehouses.",
    "seoKeywords": "Fosroc Nitoflor FC150, solvent free high build epoxy floor coating, industrial epoxy Coimbatore",
    "description": "Fosroc Nitoflor FC150 is a 100%-solids, solvent-free high-build epoxy resin floor coating applied at 200–400 microns DFT. Delivers superior chemical, abrasion, and forklift wear resistance in pharmaceutical, food processing, and engineering facilities.",
    "brand": "Fosroc",
    "topCategory": "Industrial",
    "subCategory": "Epoxy Paint",
    "price": "₹ 4650.00",
    "sizes": [
      4.5,
      20
    ],
    "sizePrices": {
      "20": 19625,
      "4.5": 4650
    },
    "unit": "L",
    "properties": [
      "100% solids solvent-free high-build epoxy (200–400 micron DFT)",
      "Low odour formula safe for enclosed food, pharma & cleanroom floors",
      "Withstands heavy forklift traffic, oils, alkalis & mild acids",
      "Seamless hygienic finish with optional anti-slip aggregate broadcast"
    ],
    "popular": true,
    "isAuthorised": true,
    "rating": 4.9,
    "reviews": 121,
    "image": "https://dhawanassociates.co.in/wp-content/uploads/2026/07/da-prod-fosroc-nitoflor-fc150.jpg",
    "slug": "fosroc-nitoflor-fc150-solvent-free-high-build-epoxy"
  },
  {
    "id": 10165,
    "name": "Fosroc Nitoflor SL2050 Self-Levelling Seamless Industrial Epoxy Floor Topping",
    "seoTitle": "Fosroc Nitoflor SL2050 Self-Levelling Epoxy Floor Topping",
    "seoDescription": "Order Fosroc Nitoflor SL2050 2mm self-levelling seamless epoxy resin floor topping for pharmaceutical cleanrooms, electronics factories, hospitals & labs.",
    "seoKeywords": "Fosroc Nitoflor SL2050, self levelling epoxy flooring 2mm, cleanroom epoxy floor Coimbatore",
    "description": "Fosroc Nitoflor SL2050 is a three-component, solvent-free self-levelling epoxy floor topping applied at 1.5–2.0 mm thickness to produce a mirror-smooth, jointless, anti-bacterial, high-strength floor for cleanrooms, hospitals, and precision manufacturing plants.",
    "brand": "Fosroc",
    "topCategory": "Industrial",
    "subCategory": "Epoxy Paint",
    "price": "₹ 15040.00",
    "sizes": [
      15
    ],
    "sizePrices": {
      "15": 15040
    },
    "unit": "L",
    "properties": [
      "Seamless mirror-smooth 2 mm self-levelling industrial epoxy topping",
      "Ultra-hygienic, dust-free & impervious to chemicals and bacteria",
      "High compressive (>60 MPa) & abrasion resistance for heavy rolling loads",
      "Ideal for pharma cleanrooms, electronics assembly, labs & hospitals"
    ],
    "popular": false,
    "isAuthorised": true,
    "rating": 4.9,
    "reviews": 87,
    "image": "https://dhawanassociates.co.in/wp-content/uploads/2026/07/da-prod-fosroc-nitoflor-sl2050.jpg",
    "slug": "fosroc-nitoflor-sl2050-self-levelling-epoxy-floor"
  },
  {
    "id": 10166,
    "name": "Fosroc Nitoflor Hardtop Non-Metallic Dry-Shake Abrasion-Resistant Floor Hardener",
    "seoTitle": "Fosroc Nitoflor Hardtop Non-Metallic Floor Hardener 25kg",
    "seoDescription": "Buy Fosroc Nitoflor Hardtop non-metallic dry-shake concrete floor hardener (25kg) for industrial warehouses, logistics hubs, factories & parking slabs.",
    "seoKeywords": "Fosroc Nitoflor Hardtop, Nitoflor Hardtop 25kg price, concrete floor hardener Coimbatore",
    "description": "Fosroc Nitoflor Hardtop is a pre-blended, non-metallic quartz-aggregate dry-shake floor hardener broadcast onto freshly laid wet concrete slabs and power-trowelled to create an ultra-dense, dust-free, non-rusting industrial floor surface.",
    "brand": "Fosroc",
    "topCategory": "Industrial",
    "subCategory": "Industrial Paint and Coatings",
    "price": "₹ 565.00",
    "sizes": [
      25
    ],
    "sizePrices": {
      "25": 565
    },
    "unit": "kg",
    "properties": [
      "Increases concrete floor abrasion resistance by over 200%",
      "Non-metallic graded aggregates never rust in wet or coastal areas",
      "Monolithically bonds into wet concrete during power-trowelling",
      "Ideal for warehouses, textile mills, factories & basement parking"
    ],
    "popular": true,
    "isAuthorised": true,
    "rating": 4.9,
    "reviews": 154,
    "image": "https://dhawanassociates.co.in/wp-content/uploads/2026/07/da-prod-fosroc-nitoflor-hardtop.jpg",
    "slug": "fosroc-nitoflor-hardtop-non-metallic-floor-hardener"
  },
  {
    "id": 10167,
    "name": "Fosroc Nitoflor Lithurin Silicate Liquid Concrete Floor Hardener & Dustproofer",
    "seoTitle": "Fosroc Nitoflor Lithurin Concrete Floor Densifier | Buy Online",
    "seoDescription": "Shop Fosroc Nitoflor Lithurin penetrating liquid silicate floor hardener & dustproofer (20L) to densify & seal existing industrial concrete warehouse floors.",
    "seoKeywords": "Fosroc Nitoflor Lithurin, concrete floor densifier liquid, warehouse dustproofer Coimbatore",
    "description": "Fosroc Nitoflor Lithurin is a penetrating silicate liquid concrete densifier and dustproofer that chemically reacts with free lime inside cured concrete slabs to harden the surface, stop concrete dusting, and boost oil and abrasion resistance.",
    "brand": "Fosroc",
    "topCategory": "Industrial",
    "subCategory": "Industrial Paint and Coatings",
    "price": "₹ 4905.00",
    "sizes": [
      20
    ],
    "sizePrices": {
      "20": 4905
    },
    "unit": "L",
    "properties": [
      "Chemically densifies cured concrete floors & permanently stops dusting",
      "No surface peeling or flaking — penetrates deep into concrete pores",
      "Easy mop or spray application on new or existing warehouse floors",
      "Improves surface sheen and resistance to forklift tyre marks"
    ],
    "popular": false,
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": 68,
    "image": "https://dhawanassociates.co.in/wp-content/uploads/2026/07/da-prod-fosroc-nitoflor-lithurin.jpg",
    "slug": "fosroc-nitoflor-lithurin-concrete-floor-densifier"
  },
  {
    "id": 10168,
    "name": "Fosroc Nitocote EP405 Food-Grade Solvent-Free Epoxy Potable Water Tank Coating",
    "seoTitle": "Fosroc Nitocote EP405 Food-Grade Epoxy Tank Coating | Buy",
    "seoDescription": "Buy Fosroc Nitocote EP405 solvent-free food-grade epoxy protective coating for drinking water tanks, RO plants, grain silos, breweries & sewage tanks.",
    "seoKeywords": "Fosroc Nitocote EP405, food grade epoxy water tank coating, potable water epoxy paint Coimbatore",
    "description": "Fosroc Nitocote EP405 is a high-build, solvent-free two-component epoxy protective lining certified safe for potable drinking water and food contact. Provides a glossy, hygienic, chemical-resistant barrier inside concrete and steel water tanks.",
    "brand": "Fosroc",
    "topCategory": "Industrial",
    "subCategory": "Epoxy Paint",
    "price": "₹ 5070.00",
    "sizes": [
      4
    ],
    "sizePrices": {
      "4": 5070
    },
    "unit": "L",
    "properties": [
      "Certified non-toxic & safe for potable drinking water & food contact",
      "Solvent-free high-build epoxy safe for enclosed tank application",
      "Glossy white hygienic finish inhibits algae & bacterial growth",
      "Resists aggressive water chemicals, mild acids & sewage gases"
    ],
    "popular": false,
    "isAuthorised": true,
    "rating": 4.9,
    "reviews": 95,
    "image": "https://dhawanassociates.co.in/wp-content/uploads/2026/07/da-prod-fosroc-nitocote-ep405.jpg",
    "slug": "fosroc-nitocote-ep405-food-grade-epoxy-tank-coating"
  },
  {
    "id": 10169,
    "name": "Fosroc Dekguard S Anti-Carbonation Elastomeric Exterior Concrete Protective Coating",
    "seoTitle": "Fosroc Dekguard S Anti-Carbonation Concrete Coating | Buy",
    "seoDescription": "Shop Fosroc Dekguard S high-performance aliphatic acrylate anti-carbonation coating (20L) to shield bridges, flyovers & coastal buildings from CO2 & chlorides.",
    "seoKeywords": "Fosroc Dekguard S, anti carbonation coating price, bridge concrete protective paint Coimbatore",
    "description": "Fosroc Dekguard S is an aliphatic acrylate, breathable anti-carbonation protective coating engineered to stop carbon dioxide, chloride ions, and rainwater ingress into structural concrete bridges, flyovers, chimneys, and coastal buildings.",
    "brand": "Fosroc",
    "topCategory": "Home Paint",
    "subCategory": "Exterior Paint",
    "price": "₹ 11025.00",
    "sizes": [
      20
    ],
    "sizePrices": {
      "20": 11025
    },
    "unit": "L",
    "properties": [
      "Superior CO2 diffusion barrier prevents reinforcement carbonation",
      "Allows internal concrete moisture vapour to breathe out freely",
      "Exceptional UV & dirt-pickup resistance for 10+ years durability",
      "Specified for bridges, flyovers, stadiums & coastal concrete facades"
    ],
    "popular": false,
    "isAuthorised": true,
    "rating": 4.9,
    "reviews": 77,
    "image": "https://dhawanassociates.co.in/wp-content/uploads/2026/07/da-prod-fosroc-dekguard-s.jpg",
    "slug": "fosroc-dekguard-s-anti-carbonation-concrete-coating"
  },
  {
    "id": 10170,
    "name": "Fosroc Reebol Emulsion Water-Based Shuttering Mould Release Agent for Concrete",
    "seoTitle": "Fosroc Reebol Emulsion Shuttering Oil Release Agent | Buy",
    "seoDescription": "Buy Fosroc Reebol Emulsion concentrated shuttering mould release agent (20L / 200L) for stain-free fair-faced concrete & easy plywood/steel formwork stripping.",
    "seoKeywords": "Fosroc Reebol Emulsion, Reebol shuttering oil 20L price, concrete mould release agent Coimbatore",
    "description": "Fosroc Reebol Emulsion is a water-dilutable chemical shuttering release agent that reacts gently with concrete alkalis to form a non-staining slip barrier, ensuring effortless plywood or steel formwork stripping and blowhole-free architectural concrete.",
    "brand": "Fosroc",
    "topCategory": "Industrial",
    "subCategory": "Industrial Paint and Coatings",
    "price": "₹ 3760.00",
    "sizes": [
      20,
      200
    ],
    "sizePrices": {
      "20": 3760,
      "200": 33770
    },
    "unit": "L",
    "properties": [
      "Concentrate dilutes 1:5 with water for ultra-economical coverage",
      "Produces stain-free, blowhole-free fair-faced concrete finishes",
      "Extends life of plywood & steel shuttering and prevents rusting",
      "Leaves zero oily residue — fully safe for subsequent plaster or paint"
    ],
    "popular": true,
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": 134,
    "image": "https://dhawanassociates.co.in/wp-content/uploads/2026/07/da-prod-fosroc-reebol-emulsion.jpg",
    "slug": "fosroc-reebol-emulsion-shuttering-mould-release-agent"
  },
  {
    "id": 10171,
    "name": "Fosroc Concure WB Water-Based Wax Emulsion Concrete Curing Compound",
    "seoTitle": "Fosroc Concure WB Water-Based Concrete Curing Compound | Buy",
    "seoDescription": "Order Fosroc Concure WB spray-applied water-based concrete curing compound (20L / 200L) to eliminate water ponding & prevent plastic shrinkage cracks.",
    "seoKeywords": "Fosroc Concure WB, concrete curing compound 20L price, highway slab curing chemical Coimbatore",
    "description": "Fosroc Concure WB is a ready-to-use water-based wax emulsion curing compound sprayed onto freshly cast concrete slabs, concrete roads, bridge decks, and columns to lock in hydration moisture and achieve maximum concrete strength without water ponding.",
    "brand": "Fosroc",
    "topCategory": "Industrial",
    "subCategory": "Industrial Paint and Coatings",
    "price": "₹ 3120.00",
    "sizes": [
      20,
      200
    ],
    "sizePrices": {
      "20": 3120,
      "200": 27780
    },
    "unit": "L",
    "properties": [
      "Forms a moisture-retaining film with >75% curing efficiency (ASTM C309)",
      "Eliminates costly water ponding, hessian cloth & manual curing",
      "Prevents rapid surface drying and plastic shrinkage cracking",
      "Non-flammable, low-VOC water-based emulsion for slabs & highways"
    ],
    "popular": false,
    "isAuthorised": true,
    "rating": 4.8,
    "reviews": 91,
    "image": "https://dhawanassociates.co.in/wp-content/uploads/2026/07/da-prod-fosroc-concure-wb.jpg",
    "slug": "fosroc-concure-wb-concrete-curing-compound"
  }
];

export const mockProducts = rawMockProducts.map(applyStandardEnamelIndustrialShades);

export const categoryImages: Record<string, string> = {
  "Interior Paint": "https://images.bergerpaints.com/s3fs-public/2023-08/Easy%20Clean%20can_0.png?format=webp&width=1200&quality=95",
  "Interior Wall": "https://images.bergerpaints.com/s3fs-public/2023-08/Easy%20Clean%20can_0.png?format=webp&width=1200&quality=95",
  "Exterior Paint": "/assets/aistudio/apex_ultima_packshot_hd.webp",
  "Exterior Wall": "/assets/aistudio/apex_ultima_packshot_hd.webp",
  "Primers": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/sc-Dampsheath-exterior-new.png",
  "Primer": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/sc-Dampsheath-exterior-new.png",
  "Undercoats": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/sc-Dampsheath-exterior-new.png",
  "Waterproofing": "https://drfixit-stg.s3.ap-south-1.amazonaws.com/assets/images/products/xhdpi/1746689349681c5d4571c2f.webp",
  "Wood Finishes": "https://www.mrfpaint.com/wp-content/uploads/2024/11/woodcoat-Ext-copy.png",
  "Enamel Paint": "/assets/aistudio/Berger_Butterfly_Burgundy_Paint_Can_0bd8ae57.webp",
  "Synthetic Enamels": "/assets/aistudio/Berger_Butterfly_Burgundy_Paint_Can_0bd8ae57.webp",
  "Metals and Grills": "/assets/aistudio/Berger_Butterfly_Burgundy_Paint_Can_0bd8ae57.webp",
  "PU Paint": "/assets/aistudio/Berger_Green_Industrial_Paint_Drum_c47eabff.webp",
  "PU Coatings": "/assets/aistudio/Berger_Green_Industrial_Paint_Drum_c47eabff.webp",
  "Epoxy Paint": "/assets/aistudio/Green_Berger_Protecton_Industrial_Paint_Drum_e4ebfb0a.webp",
  "Epoxy Coatings": "/assets/aistudio/Green_Berger_Protecton_Industrial_Paint_Drum_e4ebfb0a.webp",
  "Industrial": "/assets/aistudio/Berger_Green_Industrial_Paint_Drum_c47eabff.webp",
  "Industrial Paint and Coatings": "/assets/aistudio/Berger_Green_Industrial_Paint_Drum_c47eabff.webp",
  "Painting Tools": "https://static.asianpaints.com/content/dam/asian_paints/products/Tools/landing-page/trucare-rollers-asian-paints.png",
  "Tools": "https://static.asianpaints.com/content/dam/asian_paints/products/Tools/landing-page/trucare-rollers-asian-paints.png",
  "Power Tools": "https://static.asianpaints.com/content/dam/asian_paints/products/Tools/packshots/mech-tools/50571015100-asian-paints.png",
  "Tile Adhesives": "https://www.asianpaints.com/content/dam/asian_paints/products/packshots/smartcare-stone-heavy-tile-adhesive-asian-paints.png",
  "Thinners & Solvents": "/assets/aistudio/Berger_Protecton_Industrial_Thinner_Drum_b565d737.webp",
};