// Official Asian Paints Nilaya Arc tintable shade palettes
// Extracted directly from official Nilaya Arc Matt (NM001-NM108) & Pearlescent (NP001-NP108) shade cards.

export interface NilayaArcShade {
  code: string;
  name: string;
  hex: string;
  family: string;
  finish: 'Matt' | 'Pearlescent';
}

export interface NilayaArcPalette {
  label: string;
  shortLabel: string;
  codeRange: string;
  finish: 'Matt' | 'Pearlescent';
  shades: NilayaArcShade[];
}

export const NILAYA_ARC_MATT_SHADES: NilayaArcShade[] = [
  {
    "code": "NM001",
    "name": "Olympian Marble",
    "hex": "#F0E7DE",
    "family": "Whites & Off-Whites",
    "finish": "Matt"
  },
  {
    "code": "NM002",
    "name": "Imperial Cream",
    "hex": "#E8E2D8",
    "family": "Whites & Off-Whites",
    "finish": "Matt"
  },
  {
    "code": "NM003",
    "name": "Kasavu Saree",
    "hex": "#EEE5D4",
    "family": "Whites & Off-Whites",
    "finish": "Matt"
  },
  {
    "code": "NM004",
    "name": "Autumn Husk",
    "hex": "#EDDEC3",
    "family": "Oranges & Terracottas",
    "finish": "Matt"
  },
  {
    "code": "NM005",
    "name": "Florence Wheat",
    "hex": "#E3CEA9",
    "family": "Oranges & Terracottas",
    "finish": "Matt"
  },
  {
    "code": "NM006",
    "name": "Clay of Athens",
    "hex": "#D0BA90",
    "family": "Creams & Beiges",
    "finish": "Matt"
  },
  {
    "code": "NM007",
    "name": "Dandelion Drift",
    "hex": "#EDE9E3",
    "family": "Whites & Off-Whites",
    "finish": "Matt"
  },
  {
    "code": "NM008",
    "name": "Venetian Cloud",
    "hex": "#EEE8D9",
    "family": "Whites & Off-Whites",
    "finish": "Matt"
  },
  {
    "code": "NM009",
    "name": "Mandvi Coast",
    "hex": "#EEDEC1",
    "family": "Oranges & Terracottas",
    "finish": "Matt"
  },
  {
    "code": "NM010",
    "name": "Arabian Mirage",
    "hex": "#F1DABC",
    "family": "Oranges & Terracottas",
    "finish": "Matt"
  },
  {
    "code": "NM011",
    "name": "Desert Spice",
    "hex": "#EECE9D",
    "family": "Oranges & Terracottas",
    "finish": "Matt"
  },
  {
    "code": "NM012",
    "name": "Cinnamon Dust",
    "hex": "#E4BD8E",
    "family": "Oranges & Terracottas",
    "finish": "Matt"
  },
  {
    "code": "NM013",
    "name": "Lankan Jasmine",
    "hex": "#EEE6E3",
    "family": "Whites & Off-Whites",
    "finish": "Matt"
  },
  {
    "code": "NM014",
    "name": "Pompeii Rose",
    "hex": "#ECE2D8",
    "family": "Whites & Off-Whites",
    "finish": "Matt"
  },
  {
    "code": "NM015",
    "name": "White Diwan",
    "hex": "#EFDEC6",
    "family": "Oranges & Terracottas",
    "finish": "Matt"
  },
  {
    "code": "NM016",
    "name": "Dhoon Kul",
    "hex": "#E9D2B6",
    "family": "Oranges & Terracottas",
    "finish": "Matt"
  },
  {
    "code": "NM017",
    "name": "British Brew",
    "hex": "#D8BDA6",
    "family": "Creams & Beiges",
    "finish": "Matt"
  },
  {
    "code": "NM018",
    "name": "Chola Glory",
    "hex": "#CFAB8C",
    "family": "Creams & Beiges",
    "finish": "Matt"
  },
  {
    "code": "NM019",
    "name": "Pastel Chalk",
    "hex": "#EBE5D9",
    "family": "Whites & Off-Whites",
    "finish": "Matt"
  },
  {
    "code": "NM020",
    "name": "Ivory Lattice",
    "hex": "#EFDDD0",
    "family": "Whites & Off-Whites",
    "finish": "Matt"
  },
  {
    "code": "NM021",
    "name": "Noblestone",
    "hex": "#DCCBBF",
    "family": "Creams & Beiges",
    "finish": "Matt"
  },
  {
    "code": "NM022",
    "name": "Vienna Burl",
    "hex": "#D2BCA9",
    "family": "Creams & Beiges",
    "finish": "Matt"
  },
  {
    "code": "NM023",
    "name": "Himalayan Hearth",
    "hex": "#C3AF9E",
    "family": "Creams & Beiges",
    "finish": "Matt"
  },
  {
    "code": "NM024",
    "name": "Gobi Evening",
    "hex": "#A7968D",
    "family": "Oranges & Terracottas",
    "finish": "Matt"
  },
  {
    "code": "NM025",
    "name": "Thaw of Dawn",
    "hex": "#E9DDD7",
    "family": "Whites & Off-Whites",
    "finish": "Matt"
  },
  {
    "code": "NM026",
    "name": "Soft Biscotti",
    "hex": "#ECD9CF",
    "family": "Oranges & Terracottas",
    "finish": "Matt"
  },
  {
    "code": "NM027",
    "name": "Earl Grey",
    "hex": "#D8C5BF",
    "family": "Oranges & Terracottas",
    "finish": "Matt"
  },
  {
    "code": "NM028",
    "name": "Madhubani Haze",
    "hex": "#D9C2B8",
    "family": "Oranges & Terracottas",
    "finish": "Matt"
  },
  {
    "code": "NM029",
    "name": "Chan Chan City",
    "hex": "#CBAC9D",
    "family": "Oranges & Terracottas",
    "finish": "Matt"
  },
  {
    "code": "NM030",
    "name": "Amazonian Aisle",
    "hex": "#B49C8E",
    "family": "Oranges & Terracottas",
    "finish": "Matt"
  },
  {
    "code": "NM031",
    "name": "Egyptian Cotton",
    "hex": "#E5E2DB",
    "family": "Whites & Off-Whites",
    "finish": "Matt"
  },
  {
    "code": "NM032",
    "name": "Grand Alabaster",
    "hex": "#DAD3C4",
    "family": "Creams & Beiges",
    "finish": "Matt"
  },
  {
    "code": "NM033",
    "name": "Caribbean Calm",
    "hex": "#CDC1B3",
    "family": "Creams & Beiges",
    "finish": "Matt"
  },
  {
    "code": "NM034",
    "name": "Persian Pathway",
    "hex": "#C8B8A3",
    "family": "Creams & Beiges",
    "finish": "Matt"
  },
  {
    "code": "NM035",
    "name": "Malay Tan",
    "hex": "#AAA192",
    "family": "Oranges & Terracottas",
    "finish": "Matt"
  },
  {
    "code": "NM036",
    "name": "Kalahari Kismet",
    "hex": "#9A8D7A",
    "family": "Oranges & Terracottas",
    "finish": "Matt"
  },
  {
    "code": "NM037",
    "name": "Volto Mask",
    "hex": "#F0E7CD",
    "family": "Whites & Off-Whites",
    "finish": "Matt"
  },
  {
    "code": "NM038",
    "name": "Argentina Maize",
    "hex": "#F0E7BF",
    "family": "Yellows & Ochres",
    "finish": "Matt"
  },
  {
    "code": "NM039",
    "name": "Goldleaf",
    "hex": "#F2E0B3",
    "family": "Yellows & Ochres",
    "finish": "Matt"
  },
  {
    "code": "NM040",
    "name": "Golden Fruit",
    "hex": "#F2DC9F",
    "family": "Yellows & Ochres",
    "finish": "Matt"
  },
  {
    "code": "NM041",
    "name": "Andean Fleece",
    "hex": "#E0C284",
    "family": "Oranges & Terracottas",
    "finish": "Matt"
  },
  {
    "code": "NM042",
    "name": "Temple Marigold",
    "hex": "#D0AA66",
    "family": "Oranges & Terracottas",
    "finish": "Matt"
  },
  {
    "code": "NM043",
    "name": "Delphi Dusk",
    "hex": "#F2E3C7",
    "family": "Oranges & Terracottas",
    "finish": "Matt"
  },
  {
    "code": "NM044",
    "name": "Mandarin Luxe",
    "hex": "#F0D9AB",
    "family": "Oranges & Terracottas",
    "finish": "Matt"
  },
  {
    "code": "NM045",
    "name": "Persian Shamseh",
    "hex": "#F1D1AE",
    "family": "Oranges & Terracottas",
    "finish": "Matt"
  },
  {
    "code": "NM046",
    "name": "Golden Palace",
    "hex": "#F7D5A1",
    "family": "Oranges & Terracottas",
    "finish": "Matt"
  },
  {
    "code": "NM047",
    "name": "Ambrosia",
    "hex": "#F3C685",
    "family": "Oranges & Terracottas",
    "finish": "Matt"
  },
  {
    "code": "NM048",
    "name": "Pharaonic Light",
    "hex": "#E5B066",
    "family": "Oranges & Terracottas",
    "finish": "Matt"
  },
  {
    "code": "NM049",
    "name": "Mughal Petal",
    "hex": "#F2DEDB",
    "family": "Whites & Off-Whites",
    "finish": "Matt"
  },
  {
    "code": "NM050",
    "name": "Elderflower Peach",
    "hex": "#F6DACF",
    "family": "Oranges & Terracottas",
    "finish": "Matt"
  },
  {
    "code": "NM051",
    "name": "Star of Ishtar",
    "hex": "#F3CEC4",
    "family": "Oranges & Terracottas",
    "finish": "Matt"
  },
  {
    "code": "NM052",
    "name": "Satori Stillness",
    "hex": "#EDBDB0",
    "family": "Oranges & Terracottas",
    "finish": "Matt"
  },
  {
    "code": "NM053",
    "name": "French Peony",
    "hex": "#E5AAA2",
    "family": "Pinks & Reds",
    "finish": "Matt"
  },
  {
    "code": "NM054",
    "name": "Café de Olla",
    "hex": "#BE897E",
    "family": "Pinks & Reds",
    "finish": "Matt"
  },
  {
    "code": "NM055",
    "name": "Versailles Gardens",
    "hex": "#F5DBD9",
    "family": "Whites & Off-Whites",
    "finish": "Matt"
  },
  {
    "code": "NM056",
    "name": "Carnation Trail",
    "hex": "#E9CBCB",
    "family": "Pinks & Reds",
    "finish": "Matt"
  },
  {
    "code": "NM057",
    "name": "Flamingo Feather",
    "hex": "#E7CACC",
    "family": "Pinks & Reds",
    "finish": "Matt"
  },
  {
    "code": "NM058",
    "name": "Eternal Petal",
    "hex": "#EFBBC1",
    "family": "Pinks & Reds",
    "finish": "Matt"
  },
  {
    "code": "NM059",
    "name": "Room of Rosewood",
    "hex": "#D29CA2",
    "family": "Pinks & Reds",
    "finish": "Matt"
  },
  {
    "code": "NM060",
    "name": "Pichola Pink",
    "hex": "#CB818C",
    "family": "Pinks & Reds",
    "finish": "Matt"
  },
  {
    "code": "NM061",
    "name": "Roshanara",
    "hex": "#F0D9DE",
    "family": "Whites & Off-Whites",
    "finish": "Matt"
  },
  {
    "code": "NM062",
    "name": "Ziro Hush",
    "hex": "#EAD1D6",
    "family": "Pinks & Reds",
    "finish": "Matt"
  },
  {
    "code": "NM063",
    "name": "Rang Mahal",
    "hex": "#DEC1C6",
    "family": "Pinks & Reds",
    "finish": "Matt"
  },
  {
    "code": "NM064",
    "name": "Pink Mother",
    "hex": "#D2B4C0",
    "family": "Pinks & Reds",
    "finish": "Matt"
  },
  {
    "code": "NM065",
    "name": "Mandav Evening",
    "hex": "#BAA1B0",
    "family": "Pinks & Reds",
    "finish": "Matt"
  },
  {
    "code": "NM066",
    "name": "Mewar Majesty",
    "hex": "#9C8499",
    "family": "Greys & Neutrals",
    "finish": "Matt"
  },
  {
    "code": "NM067",
    "name": "Transylvanian Peak",
    "hex": "#E8DEE9",
    "family": "Whites & Off-Whites",
    "finish": "Matt"
  },
  {
    "code": "NM068",
    "name": "Ladakh Slate",
    "hex": "#E3D4E6",
    "family": "Purples & Mauves",
    "finish": "Matt"
  },
  {
    "code": "NM069",
    "name": "Spirit of Rio",
    "hex": "#D9CADA",
    "family": "Greys & Neutrals",
    "finish": "Matt"
  },
  {
    "code": "NM070",
    "name": "Meenakshi Plum",
    "hex": "#CFBCD6",
    "family": "Purples & Mauves",
    "finish": "Matt"
  },
  {
    "code": "NM071",
    "name": "Peru Lilac",
    "hex": "#B1A8C8",
    "family": "Purples & Mauves",
    "finish": "Matt"
  },
  {
    "code": "NM072",
    "name": "Boteh Lavender",
    "hex": "#9990BE",
    "family": "Blues & Teals",
    "finish": "Matt"
  },
  {
    "code": "NM073",
    "name": "Isle of Skye",
    "hex": "#CFE1E7",
    "family": "Blues & Teals",
    "finish": "Matt"
  },
  {
    "code": "NM074",
    "name": "Swiss Alpine",
    "hex": "#C6DDE3",
    "family": "Blues & Teals",
    "finish": "Matt"
  },
  {
    "code": "NM075",
    "name": "Ivory Gharana",
    "hex": "#BFD9EB",
    "family": "Blues & Teals",
    "finish": "Matt"
  },
  {
    "code": "NM076",
    "name": "Mahasagar Reflections",
    "hex": "#9DBBD1",
    "family": "Blues & Teals",
    "finish": "Matt"
  },
  {
    "code": "NM077",
    "name": "Indigo Tales",
    "hex": "#8DA9CD",
    "family": "Blues & Teals",
    "finish": "Matt"
  },
  {
    "code": "NM078",
    "name": "Fresh Coast",
    "hex": "#91A8D3",
    "family": "Blues & Teals",
    "finish": "Matt"
  },
  {
    "code": "NM079",
    "name": "Sikkim Atmos",
    "hex": "#CDE9E2",
    "family": "Greens & Olives",
    "finish": "Matt"
  },
  {
    "code": "NM080",
    "name": "Glacier Bay",
    "hex": "#C5D9D2",
    "family": "Greens & Olives",
    "finish": "Matt"
  },
  {
    "code": "NM081",
    "name": "Kochi Harbour",
    "hex": "#ADCDC9",
    "family": "Blues & Teals",
    "finish": "Matt"
  },
  {
    "code": "NM082",
    "name": "Ocean Murmurs",
    "hex": "#97BFBC",
    "family": "Blues & Teals",
    "finish": "Matt"
  },
  {
    "code": "NM083",
    "name": "Peacock's Twirl",
    "hex": "#79A3A8",
    "family": "Blues & Teals",
    "finish": "Matt"
  },
  {
    "code": "NM084",
    "name": "Puri Waters",
    "hex": "#6E9BAA",
    "family": "Blues & Teals",
    "finish": "Matt"
  },
  {
    "code": "NM085",
    "name": "Lehrein",
    "hex": "#D9EDDD",
    "family": "Whites & Off-Whites",
    "finish": "Matt"
  },
  {
    "code": "NM086",
    "name": "Chilika Chirp",
    "hex": "#D8E7D2",
    "family": "Greens & Olives",
    "finish": "Matt"
  },
  {
    "code": "NM087",
    "name": "Pampas Grass",
    "hex": "#BED7C0",
    "family": "Greens & Olives",
    "finish": "Matt"
  },
  {
    "code": "NM088",
    "name": "Coorg Coffee",
    "hex": "#96C9AA",
    "family": "Greens & Olives",
    "finish": "Matt"
  },
  {
    "code": "NM089",
    "name": "Tea Estates",
    "hex": "#95BEAA",
    "family": "Greens & Olives",
    "finish": "Matt"
  },
  {
    "code": "NM090",
    "name": "Muted Neem",
    "hex": "#669E86",
    "family": "Greens & Olives",
    "finish": "Matt"
  },
  {
    "code": "NM091",
    "name": "Gwalior Fortress",
    "hex": "#DADCC8",
    "family": "Yellows & Ochres",
    "finish": "Matt"
  },
  {
    "code": "NM092",
    "name": "Indus Lore",
    "hex": "#CAD3B8",
    "family": "Greens & Olives",
    "finish": "Matt"
  },
  {
    "code": "NM093",
    "name": "Sistine Mirror",
    "hex": "#C9CFB7",
    "family": "Greens & Olives",
    "finish": "Matt"
  },
  {
    "code": "NM094",
    "name": "Keralan Village",
    "hex": "#B1B7A3",
    "family": "Greens & Olives",
    "finish": "Matt"
  },
  {
    "code": "NM095",
    "name": "Khadi Olive",
    "hex": "#9AA38D",
    "family": "Greys & Neutrals",
    "finish": "Matt"
  },
  {
    "code": "NM096",
    "name": "Fuji Pines",
    "hex": "#919987",
    "family": "Greys & Neutrals",
    "finish": "Matt"
  },
  {
    "code": "NM097",
    "name": "Edelweiss Touch",
    "hex": "#D5D5CE",
    "family": "Greys & Neutrals",
    "finish": "Matt"
  },
  {
    "code": "NM098",
    "name": "Monastic Quiet",
    "hex": "#D2CEC0",
    "family": "Creams & Beiges",
    "finish": "Matt"
  },
  {
    "code": "NM099",
    "name": "Vedic Manuscript",
    "hex": "#B8B7A7",
    "family": "Greys & Neutrals",
    "finish": "Matt"
  },
  {
    "code": "NM100",
    "name": "Temple Bell Hush",
    "hex": "#A8A69B",
    "family": "Greys & Neutrals",
    "finish": "Matt"
  },
  {
    "code": "NM101",
    "name": "Gilded Onyx",
    "hex": "#999C95",
    "family": "Greys & Neutrals",
    "finish": "Matt"
  },
  {
    "code": "NM102",
    "name": "Shekhawati",
    "hex": "#80827C",
    "family": "Greys & Neutrals",
    "finish": "Matt"
  },
  {
    "code": "NM103",
    "name": "Ajanta Carved",
    "hex": "#EBE5E1",
    "family": "Whites & Off-Whites",
    "finish": "Matt"
  },
  {
    "code": "NM104",
    "name": "Ice Landscape",
    "hex": "#D9D2CB",
    "family": "Greys & Neutrals",
    "finish": "Matt"
  },
  {
    "code": "NM105",
    "name": "Java Vapour",
    "hex": "#C8C3BA",
    "family": "Greys & Neutrals",
    "finish": "Matt"
  },
  {
    "code": "NM106",
    "name": "Hampi Sage",
    "hex": "#B7AEA8",
    "family": "Greys & Neutrals",
    "finish": "Matt"
  },
  {
    "code": "NM107",
    "name": "Windsor Portrait",
    "hex": "#B2A9AA",
    "family": "Greys & Neutrals",
    "finish": "Matt"
  },
  {
    "code": "NM108",
    "name": "Kashi Clay",
    "hex": "#998F92",
    "family": "Greys & Neutrals",
    "finish": "Matt"
  }
];

export const NILAYA_ARC_PEARLESCENT_SHADES: NilayaArcShade[] = [
  {
    "code": "NP001",
    "name": "Lotus Silk",
    "hex": "#F0E8E0",
    "family": "Whites & Off-Whites",
    "finish": "Pearlescent"
  },
  {
    "code": "NP002",
    "name": "Santorini Pearl",
    "hex": "#E6E3D9",
    "family": "Whites & Off-Whites",
    "finish": "Pearlescent"
  },
  {
    "code": "NP003",
    "name": "Taj Dawnlight",
    "hex": "#EDE5D5",
    "family": "Whites & Off-Whites",
    "finish": "Pearlescent"
  },
  {
    "code": "NP004",
    "name": "Egyptian Sand",
    "hex": "#ECDEC4",
    "family": "Oranges & Terracottas",
    "finish": "Pearlescent"
  },
  {
    "code": "NP005",
    "name": "Sandalwood Essence",
    "hex": "#E1CEAB",
    "family": "Creams & Beiges",
    "finish": "Pearlescent"
  },
  {
    "code": "NP006",
    "name": "Khajuraho Stone",
    "hex": "#CFBB92",
    "family": "Creams & Beiges",
    "finish": "Pearlescent"
  },
  {
    "code": "NP007",
    "name": "Himalayan Glow",
    "hex": "#ECE9E4",
    "family": "Whites & Off-Whites",
    "finish": "Pearlescent"
  },
  {
    "code": "NP008",
    "name": "Kashmir Pashmina",
    "hex": "#EDE9DA",
    "family": "Whites & Off-Whites",
    "finish": "Pearlescent"
  },
  {
    "code": "NP009",
    "name": "Kimono Cream",
    "hex": "#EDDFC2",
    "family": "Oranges & Terracottas",
    "finish": "Pearlescent"
  },
  {
    "code": "NP010",
    "name": "Kashi Calm",
    "hex": "#EFDBBD",
    "family": "Oranges & Terracottas",
    "finish": "Pearlescent"
  },
  {
    "code": "NP011",
    "name": "Arabian Gold",
    "hex": "#ECCE9D",
    "family": "Oranges & Terracottas",
    "finish": "Pearlescent"
  },
  {
    "code": "NP012",
    "name": "Marrakech Honey",
    "hex": "#E3BE90",
    "family": "Oranges & Terracottas",
    "finish": "Pearlescent"
  },
  {
    "code": "NP013",
    "name": "Provence Lace",
    "hex": "#ECE6E4",
    "family": "Whites & Off-Whites",
    "finish": "Pearlescent"
  },
  {
    "code": "NP014",
    "name": "Renaissance Rose",
    "hex": "#EBE3D9",
    "family": "Whites & Off-Whites",
    "finish": "Pearlescent"
  },
  {
    "code": "NP015",
    "name": "St. Tropez Veil",
    "hex": "#EEDFC7",
    "family": "Oranges & Terracottas",
    "finish": "Pearlescent"
  },
  {
    "code": "NP016",
    "name": "Pondicherry Pottery",
    "hex": "#E8D2B7",
    "family": "Oranges & Terracottas",
    "finish": "Pearlescent"
  },
  {
    "code": "NP017",
    "name": "Indus Mocha",
    "hex": "#D7BEA7",
    "family": "Creams & Beiges",
    "finish": "Pearlescent"
  },
  {
    "code": "NP018",
    "name": "Kutch Umber",
    "hex": "#CEAB8C",
    "family": "Oranges & Terracottas",
    "finish": "Pearlescent"
  },
  {
    "code": "NP019",
    "name": "Shankha",
    "hex": "#EAE5DA",
    "family": "Whites & Off-Whites",
    "finish": "Pearlescent"
  },
  {
    "code": "NP020",
    "name": "Cathedral Shadow",
    "hex": "#EDDDD1",
    "family": "Whites & Off-Whites",
    "finish": "Pearlescent"
  },
  {
    "code": "NP021",
    "name": "Baroque Ash",
    "hex": "#DACBBF",
    "family": "Creams & Beiges",
    "finish": "Pearlescent"
  },
  {
    "code": "NP022",
    "name": "Lippan Craft",
    "hex": "#D1BCAA",
    "family": "Creams & Beiges",
    "finish": "Pearlescent"
  },
  {
    "code": "NP023",
    "name": "Bengal Drift",
    "hex": "#C1AF9F",
    "family": "Creams & Beiges",
    "finish": "Pearlescent"
  },
  {
    "code": "NP024",
    "name": "Mokhoro Mud",
    "hex": "#A5958D",
    "family": "Oranges & Terracottas",
    "finish": "Pearlescent"
  },
  {
    "code": "NP025",
    "name": "Bavarian Grey",
    "hex": "#E7DED8",
    "family": "Whites & Off-Whites",
    "finish": "Pearlescent"
  },
  {
    "code": "NP026",
    "name": "Opal Frost",
    "hex": "#EBD9D0",
    "family": "Oranges & Terracottas",
    "finish": "Pearlescent"
  },
  {
    "code": "NP027",
    "name": "Mongolian Marl",
    "hex": "#D7C6C0",
    "family": "Oranges & Terracottas",
    "finish": "Pearlescent"
  },
  {
    "code": "NP028",
    "name": "Jaipur Romance",
    "hex": "#D8C3B9",
    "family": "Oranges & Terracottas",
    "finish": "Pearlescent"
  },
  {
    "code": "NP029",
    "name": "Nubian Camel",
    "hex": "#C9AC9E",
    "family": "Oranges & Terracottas",
    "finish": "Pearlescent"
  },
  {
    "code": "NP030",
    "name": "Chestnut Plush",
    "hex": "#B29C8F",
    "family": "Oranges & Terracottas",
    "finish": "Pearlescent"
  },
  {
    "code": "NP031",
    "name": "Alaskan Awe",
    "hex": "#E4E2DC",
    "family": "Whites & Off-Whites",
    "finish": "Pearlescent"
  },
  {
    "code": "NP032",
    "name": "Viking Horn",
    "hex": "#D8D3C4",
    "family": "Creams & Beiges",
    "finish": "Pearlescent"
  },
  {
    "code": "NP033",
    "name": "Narmada Stones",
    "hex": "#CCC2B4",
    "family": "Creams & Beiges",
    "finish": "Pearlescent"
  },
  {
    "code": "NP034",
    "name": "Kashgar Caravan",
    "hex": "#C7B9A4",
    "family": "Creams & Beiges",
    "finish": "Pearlescent"
  },
  {
    "code": "NP035",
    "name": "Sands of Luxor",
    "hex": "#A9A193",
    "family": "Oranges & Terracottas",
    "finish": "Pearlescent"
  },
  {
    "code": "NP036",
    "name": "Havana Tan",
    "hex": "#998D7A",
    "family": "Oranges & Terracottas",
    "finish": "Pearlescent"
  },
  {
    "code": "NP037",
    "name": "Iberian Sheen",
    "hex": "#EFE8CF",
    "family": "Whites & Off-Whites",
    "finish": "Pearlescent"
  },
  {
    "code": "NP038",
    "name": "Ancient Petra",
    "hex": "#EFE8C1",
    "family": "Yellows & Ochres",
    "finish": "Pearlescent"
  },
  {
    "code": "NP039",
    "name": "Forbidden City",
    "hex": "#F1E1B4",
    "family": "Yellows & Ochres",
    "finish": "Pearlescent"
  },
  {
    "code": "NP040",
    "name": "Sunrise Over Cuzco",
    "hex": "#F1DDA1",
    "family": "Yellows & Ochres",
    "finish": "Pearlescent"
  },
  {
    "code": "NP041",
    "name": "Mekong Straw",
    "hex": "#DFC386",
    "family": "Oranges & Terracottas",
    "finish": "Pearlescent"
  },
  {
    "code": "NP042",
    "name": "Taste of Moluccas",
    "hex": "#CFAA67",
    "family": "Oranges & Terracottas",
    "finish": "Pearlescent"
  },
  {
    "code": "NP043",
    "name": "Louvre Light",
    "hex": "#F2E4C8",
    "family": "Oranges & Terracottas",
    "finish": "Pearlescent"
  },
  {
    "code": "NP044",
    "name": "Crème Caramel",
    "hex": "#EFD9AC",
    "family": "Oranges & Terracottas",
    "finish": "Pearlescent"
  },
  {
    "code": "NP045",
    "name": "Amarillo Orchid",
    "hex": "#F1D2AF",
    "family": "Oranges & Terracottas",
    "finish": "Pearlescent"
  },
  {
    "code": "NP046",
    "name": "Spice Market",
    "hex": "#F5D5A2",
    "family": "Oranges & Terracottas",
    "finish": "Pearlescent"
  },
  {
    "code": "NP047",
    "name": "Adobe Flame",
    "hex": "#F2C686",
    "family": "Oranges & Terracottas",
    "finish": "Pearlescent"
  },
  {
    "code": "NP048",
    "name": "Citrine Glow",
    "hex": "#E4B168",
    "family": "Oranges & Terracottas",
    "finish": "Pearlescent"
  },
  {
    "code": "NP049",
    "name": "Sakura Dust",
    "hex": "#F1DEDC",
    "family": "Whites & Off-Whites",
    "finish": "Pearlescent"
  },
  {
    "code": "NP050",
    "name": "Berry Bliss",
    "hex": "#F4DACF",
    "family": "Oranges & Terracottas",
    "finish": "Pearlescent"
  },
  {
    "code": "NP051",
    "name": "Marzipan Savour",
    "hex": "#F2CEC4",
    "family": "Oranges & Terracottas",
    "finish": "Pearlescent"
  },
  {
    "code": "NP052",
    "name": "Pink Muhly",
    "hex": "#ECBEB1",
    "family": "Oranges & Terracottas",
    "finish": "Pearlescent"
  },
  {
    "code": "NP053",
    "name": "Empress Bloom",
    "hex": "#E4ACA3",
    "family": "Pinks & Reds",
    "finish": "Pearlescent"
  },
  {
    "code": "NP054",
    "name": "Kahwa",
    "hex": "#BD897F",
    "family": "Pinks & Reds",
    "finish": "Pearlescent"
  },
  {
    "code": "NP055",
    "name": "Rose Pompadour",
    "hex": "#F4DCDB",
    "family": "Whites & Off-Whites",
    "finish": "Pearlescent"
  },
  {
    "code": "NP056",
    "name": "Vanda Pink",
    "hex": "#E8CBCC",
    "family": "Pinks & Reds",
    "finish": "Pearlescent"
  },
  {
    "code": "NP057",
    "name": "Fallen Sakura",
    "hex": "#E5CACD",
    "family": "Pinks & Reds",
    "finish": "Pearlescent"
  },
  {
    "code": "NP058",
    "name": "Nur Jahan",
    "hex": "#EEBCC2",
    "family": "Pinks & Reds",
    "finish": "Pearlescent"
  },
  {
    "code": "NP059",
    "name": "Palace of Winds",
    "hex": "#D09DA3",
    "family": "Pinks & Reds",
    "finish": "Pearlescent"
  },
  {
    "code": "NP060",
    "name": "Warhol's Marilyn",
    "hex": "#C9818D",
    "family": "Pinks & Reds",
    "finish": "Pearlescent"
  },
  {
    "code": "NP061",
    "name": "Bhutan Breeze",
    "hex": "#EFD9DF",
    "family": "Whites & Off-Whites",
    "finish": "Pearlescent"
  },
  {
    "code": "NP062",
    "name": "Florence Dew",
    "hex": "#E8D1D6",
    "family": "Pinks & Reds",
    "finish": "Pearlescent"
  },
  {
    "code": "NP063",
    "name": "Panache Plume",
    "hex": "#DCC1C7",
    "family": "Pinks & Reds",
    "finish": "Pearlescent"
  },
  {
    "code": "NP064",
    "name": "Wisteria Dream",
    "hex": "#D1B4C1",
    "family": "Pinks & Reds",
    "finish": "Pearlescent"
  },
  {
    "code": "NP065",
    "name": "Flemish Plum",
    "hex": "#B9A1B0",
    "family": "Pinks & Reds",
    "finish": "Pearlescent"
  },
  {
    "code": "NP066",
    "name": "Royal Maharani",
    "hex": "#9B8499",
    "family": "Greys & Neutrals",
    "finish": "Pearlescent"
  },
  {
    "code": "NP067",
    "name": "Casablanca Wind",
    "hex": "#E6DEEA",
    "family": "Whites & Off-Whites",
    "finish": "Pearlescent"
  },
  {
    "code": "NP068",
    "name": "Leh Stillness",
    "hex": "#E2D5E6",
    "family": "Greys & Neutrals",
    "finish": "Pearlescent"
  },
  {
    "code": "NP069",
    "name": "Elysian Gale",
    "hex": "#D7CADB",
    "family": "Greys & Neutrals",
    "finish": "Pearlescent"
  },
  {
    "code": "NP070",
    "name": "Fairy Castle",
    "hex": "#CEBCD6",
    "family": "Purples & Mauves",
    "finish": "Pearlescent"
  },
  {
    "code": "NP071",
    "name": "Platinum Orchid",
    "hex": "#AFA8C8",
    "family": "Purples & Mauves",
    "finish": "Pearlescent"
  },
  {
    "code": "NP072",
    "name": "Mystic Amethyst",
    "hex": "#9891BF",
    "family": "Blues & Teals",
    "finish": "Pearlescent"
  },
  {
    "code": "NP073",
    "name": "Sultan's Fountain",
    "hex": "#CEE2E8",
    "family": "Blues & Teals",
    "finish": "Pearlescent"
  },
  {
    "code": "NP074",
    "name": "Sufi",
    "hex": "#C5DDE4",
    "family": "Blues & Teals",
    "finish": "Pearlescent"
  },
  {
    "code": "NP075",
    "name": "Skylark",
    "hex": "#BDD9EB",
    "family": "Blues & Teals",
    "finish": "Pearlescent"
  },
  {
    "code": "NP076",
    "name": "Capri Horizon",
    "hex": "#9CBBD2",
    "family": "Blues & Teals",
    "finish": "Pearlescent"
  },
  {
    "code": "NP077",
    "name": "Jade of Udaipur",
    "hex": "#8FA8D4",
    "family": "Blues & Teals",
    "finish": "Pearlescent"
  },
  {
    "code": "NP078",
    "name": "Indigo Thread",
    "hex": "#8BA9CD",
    "family": "Blues & Teals",
    "finish": "Pearlescent"
  },
  {
    "code": "NP079",
    "name": "Blue Ridge",
    "hex": "#CBE8E3",
    "family": "Greens & Olives",
    "finish": "Pearlescent"
  },
  {
    "code": "NP080",
    "name": "Saawan Neel",
    "hex": "#C3D8D2",
    "family": "Greens & Olives",
    "finish": "Pearlescent"
  },
  {
    "code": "NP081",
    "name": "Shivalik",
    "hex": "#ACCECA",
    "family": "Blues & Teals",
    "finish": "Pearlescent"
  },
  {
    "code": "NP082",
    "name": "Laguna Teal",
    "hex": "#95BFBC",
    "family": "Blues & Teals",
    "finish": "Pearlescent"
  },
  {
    "code": "NP083",
    "name": "Blue Loch",
    "hex": "#77A3A9",
    "family": "Blues & Teals",
    "finish": "Pearlescent"
  },
  {
    "code": "NP084",
    "name": "Andaman Tide",
    "hex": "#6B9BAB",
    "family": "Blues & Teals",
    "finish": "Pearlescent"
  },
  {
    "code": "NP085",
    "name": "Nilgiri Drop",
    "hex": "#D7EFDF",
    "family": "Whites & Off-Whites",
    "finish": "Pearlescent"
  },
  {
    "code": "NP086",
    "name": "Ooty Dew",
    "hex": "#D6E7D3",
    "family": "Greens & Olives",
    "finish": "Pearlescent"
  },
  {
    "code": "NP087",
    "name": "Birchwood Path",
    "hex": "#BCD6C0",
    "family": "Greens & Olives",
    "finish": "Pearlescent"
  },
  {
    "code": "NP088",
    "name": "Soft Alps",
    "hex": "#95C9AB",
    "family": "Greens & Olives",
    "finish": "Pearlescent"
  },
  {
    "code": "NP089",
    "name": "Amazon Canopy",
    "hex": "#93BEAA",
    "family": "Greens & Olives",
    "finish": "Pearlescent"
  },
  {
    "code": "NP090",
    "name": "Kanha Wilderness",
    "hex": "#649D86",
    "family": "Greens & Olives",
    "finish": "Pearlescent"
  },
  {
    "code": "NP091",
    "name": "Meghalaya Moss",
    "hex": "#D9DCC9",
    "family": "Yellows & Ochres",
    "finish": "Pearlescent"
  },
  {
    "code": "NP092",
    "name": "Oxford Bookshelves",
    "hex": "#C8D3B8",
    "family": "Greens & Olives",
    "finish": "Pearlescent"
  },
  {
    "code": "NP093",
    "name": "Shimla Shade",
    "hex": "#C8CFB8",
    "family": "Greens & Olives",
    "finish": "Pearlescent"
  },
  {
    "code": "NP094",
    "name": "Meadow Muse",
    "hex": "#AFB7A3",
    "family": "Greens & Olives",
    "finish": "Pearlescent"
  },
  {
    "code": "NP095",
    "name": "Emerald Dust",
    "hex": "#98A38D",
    "family": "Greys & Neutrals",
    "finish": "Pearlescent"
  },
  {
    "code": "NP096",
    "name": "Forest Herb",
    "hex": "#909987",
    "family": "Greys & Neutrals",
    "finish": "Pearlescent"
  },
  {
    "code": "NP097",
    "name": "Rann White",
    "hex": "#D3D4CF",
    "family": "Greys & Neutrals",
    "finish": "Pearlescent"
  },
  {
    "code": "NP098",
    "name": "Colosseum",
    "hex": "#D0CEC1",
    "family": "Greys & Neutrals",
    "finish": "Pearlescent"
  },
  {
    "code": "NP099",
    "name": "Chola Granite",
    "hex": "#B8B7A7",
    "family": "Greys & Neutrals",
    "finish": "Pearlescent"
  },
  {
    "code": "NP100",
    "name": "Sumatra Storm",
    "hex": "#A6A69B",
    "family": "Greys & Neutrals",
    "finish": "Pearlescent"
  },
  {
    "code": "NP101",
    "name": "Western Ghats",
    "hex": "#979C96",
    "family": "Greys & Neutrals",
    "finish": "Pearlescent"
  },
  {
    "code": "NP102",
    "name": "Nordic Land",
    "hex": "#7F827D",
    "family": "Greys & Neutrals",
    "finish": "Pearlescent"
  },
  {
    "code": "NP103",
    "name": "Arctic Ice",
    "hex": "#E9E5E2",
    "family": "Whites & Off-Whites",
    "finish": "Pearlescent"
  },
  {
    "code": "NP104",
    "name": "Cherrapunji Cloud",
    "hex": "#D8D3CC",
    "family": "Greys & Neutrals",
    "finish": "Pearlescent"
  },
  {
    "code": "NP105",
    "name": "Sanchi Patthar",
    "hex": "#C7C3BC",
    "family": "Greys & Neutrals",
    "finish": "Pearlescent"
  },
  {
    "code": "NP106",
    "name": "Scottish Moor",
    "hex": "#B5AEA8",
    "family": "Greys & Neutrals",
    "finish": "Pearlescent"
  },
  {
    "code": "NP107",
    "name": "Great Wall Grey",
    "hex": "#AFAAAA",
    "family": "Greys & Neutrals",
    "finish": "Pearlescent"
  },
  {
    "code": "NP108",
    "name": "Pompeii Ash",
    "hex": "#978F92",
    "family": "Greys & Neutrals",
    "finish": "Pearlescent"
  }
];

export function getNilayaArcPalette(
  product: { id?: number | string; name?: string; slug?: string } | null | undefined
): NilayaArcPalette | null {
  if (!product) return null;
  const idNum = Number(product.id);
  const nameLower = (product.name || '').toLowerCase();
  const slugLower = (product.slug || '').toLowerCase();

  if (
    idNum === 14 ||
    nameLower.includes('nilaya arc matt') ||
    slugLower.includes('nilaya-arc-matt')
  ) {
    return {
      label: 'Official Nilaya Arc Matt Shades',
      shortLabel: 'Nilaya Arc Matt',
      codeRange: 'NM001–NM108',
      finish: 'Matt',
      shades: NILAYA_ARC_MATT_SHADES,
    };
  }

  if (
    idNum === 60 ||
    nameLower.includes('nilaya arc pearlescent') ||
    slugLower.includes('nilaya-arc-pearlescent')
  ) {
    return {
      label: 'Official Nilaya Arc Pearlescent Shades',
      shortLabel: 'Nilaya Arc Pearlescent',
      codeRange: 'NP001–NP108',
      finish: 'Pearlescent',
      shades: NILAYA_ARC_PEARLESCENT_SHADES,
    };
  }

  return null;
}
