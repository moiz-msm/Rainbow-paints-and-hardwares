/**
 * Shade Service
 * Handles loading, searching, and filtering of paint shades.
 * Uses dynamic imports to keep bundles small.
 */

export interface Shade {
  id: string;
  name: string;
  shadeCode: string;
  hex: string;
  rgb: string;
  brand: string;
  category: string;
  finish: string;
  popular: boolean;
  family: string;
}

let asianShades: Shade[] = [];
let nilayaShades: Shade[] = [];
let bergerShades: Shade[] = [];
let mrfShades: Shade[] = [];
let ralShades: Shade[] = [];

export const COLOR_BRAND_META = [
  { id: 'asian', slug: 'asian-paints', name: 'Asian Paints', tagline: 'Royale, Apcolite & Apex Shade Catalogue' },
  { id: 'nilaya', slug: 'nilaya-arc', name: 'Nilaya Arc', tagline: 'Asian Paints Nilaya Arc Matt (NM) & Pearlescent (NP) Shades' },
  { id: 'berger', slug: 'berger-paints', name: 'Berger Paints', tagline: 'Silk Glamor, Easy Clean & WeatherCoat Shades' },
  { id: 'mrf', slug: 'mrf-paints', name: 'MRF Paints', tagline: 'Aquafresh & Vapocure Colour Shades' },
  { id: 'ral', slug: 'ral-classic', name: 'RAL Classic', tagline: 'International Industrial & Architectural Standards' },
] as const;

export const COLOR_FAMILY_META = [
  { slug: 'whites', label: 'Whites & Off-Whites', swatch: '#F7F5EE', desc: 'Crisp pure whites, warm ivories, and soft off-whites' },
  { slug: 'neutrals', label: 'Creams & Neutrals', swatch: '#E6DAC6', desc: 'Timeless beiges, sands, taupes, and warm creams' },
  { slug: 'greys', label: 'Greys & Charcoals', swatch: '#7D8597', desc: 'Cool silvers, architectural concrete greys, and deep slates' },
  { slug: 'blues', label: 'Blues & Teals', swatch: '#2B59C3', desc: 'Serene sky blues, coastal teals, and royal navy shades' },
  { slug: 'greens', label: 'Greens & Sages', swatch: '#4F772D', desc: 'Muted eucalyptus, olive greens, and fresh botanical tones' },
  { slug: 'yellows', label: 'Yellows & Ochres', swatch: '#F4C430', desc: 'Sunny buttercreams, warm mustard, and golden tones' },
  { slug: 'oranges', label: 'Oranges & Terracotta', swatch: '#E76F51', desc: 'Earthy terracotta, warm peach, and spiced coral shades' },
  { slug: 'pinks', label: 'Pinks & Roses', swatch: '#E5989B', desc: 'Blush pastel pinks, dusty rose, and warm mauve shades' },
  { slug: 'reds', label: 'Reds & Maroons', swatch: '#C1121F', desc: 'Rich crimson, heritage brick red, and deep wine tones' },
  { slug: 'purples', label: 'Purples & Lilacs', swatch: '#6D597A', desc: 'Soft lavender mists, plum accents, and royal violet shades' },
  { slug: 'browns', label: 'Browns & Earths', swatch: '#7F5539', desc: 'Warm coffee browns, walnut wood tones, and chocolate hues' },
] as const;

export function normalizeBrandKey(brandInput: string): string {
  const b = (brandInput || '').toLowerCase().trim();
  if (b.includes('nilaya')) return 'nilaya';
  if (b.includes('asian')) return 'asian';
  if (b.includes('berger')) return 'berger';
  if (b.includes('mrf')) return 'mrf';
  if (b.includes('ral')) return 'ral';
  return 'all';
}

export function normalizeFamilySlug(familyInput: string): string {
  const f = (familyInput || '').toLowerCase().trim().replace(/\s+/g, '-');
  if (!f || f === 'all') return 'all';
  if (f === 'off-whites' || f === 'off-white' || f === 'white' || f === 'whites') return 'whites';
  if (f === 'neutral' || f === 'neutrals' || f === 'cream' || f === 'creams') return 'neutrals';
  if (f === 'grey' || f === 'greys' || f === 'gray' || f === 'grays') return 'greys';
  if (f === 'blue' || f === 'blues') return 'blues';
  if (f === 'green' || f === 'greens') return 'greens';
  if (f === 'yellow' || f === 'yellows') return 'yellows';
  if (f === 'orange' || f === 'oranges') return 'oranges';
  if (f === 'pink' || f === 'pinks') return 'pinks';
  if (f === 'red' || f === 'reds') return 'reds';
  if (f === 'purple' || f === 'purples') return 'purples';
  if (f === 'brown' || f === 'browns') return 'browns';
  return f;
}

/**
 * Lazy loads brand data
 */
async function loadBrandData(brand: string): Promise<Shade[]> {
  const key = normalizeBrandKey(brand);
  if (key === 'asian') {
    if (asianShades.length === 0) {
      const data = await import('../data/shades/asian-paints.json');
      const unique = new Map<string, Shade>();
      data.default.forEach((s: Shade) => {
        if (!unique.has(s.id)) unique.set(s.id, s);
      });
      asianShades = Array.from(unique.values());
    }
    return asianShades;
  }

  if (key === 'nilaya') {
    if (nilayaShades.length === 0) {
      const data = await import('../data/shades/nilaya-arc.json');
      const unique = new Map<string, Shade>();
      data.default.forEach((s: Shade) => {
        if (!unique.has(s.id)) unique.set(s.id, s);
      });
      nilayaShades = Array.from(unique.values());
    }
    return nilayaShades;
  }

  if (key === 'berger') {
    if (bergerShades.length === 0) {
      const data = await import('../data/shades/berger-paints.json');
      const unique = new Map<string, Shade>();
      data.default.forEach((s: Shade) => {
        if (!unique.has(s.id)) unique.set(s.id, s);
      });
      bergerShades = Array.from(unique.values());
    }
    return bergerShades;
  }

  if (key === 'mrf') {
    if (mrfShades.length === 0) {
      const data = await import('../data/shades/mrf-paints.json');
      const unique = new Map<string, Shade>();
      data.default.forEach((s: Shade) => {
        if (!unique.has(s.id)) unique.set(s.id, s);
      });
      mrfShades = Array.from(unique.values());
    }
    return mrfShades;
  }

  if (key === 'ral') {
    if (ralShades.length === 0) {
      const data = await import('../data/shades/ral-classic.json');
      const unique = new Map<string, Shade>();
      data.default.forEach((s: Shade) => {
        if (!unique.has(s.id)) unique.set(s.id, s);
      });
      ralShades = Array.from(unique.values());
    }
    return ralShades;
  }

  return [];
}

export const shadeService = {
  /**
   * Fetches shades with filtering
   */
  async getShades(options: {
    brand?: string;
    family?: string;
    search?: string;
    limit?: number;
    offset?: number;
  } = {}): Promise<{ shades: Shade[]; total: number }> {
    const { brand = 'all', family = 'all', search = '', limit = 100, offset = 0 } = options;

    let pool: Shade[] = [];
    const brandKey = normalizeBrandKey(brand);

    // Load required brands
    if (brandKey === 'all') {
      const [asian, nilaya, berger, mrf, ral] = await Promise.all([
        loadBrandData('asian'),
        loadBrandData('nilaya'),
        loadBrandData('berger'),
        loadBrandData('mrf'),
        loadBrandData('ral'),
      ]);
      pool = [...asian, ...nilaya, ...berger, ...mrf, ...ral];
    } else {
      pool = await loadBrandData(brandKey);
    }

    const wantedFamily = normalizeFamilySlug(family);

    // Apply Filters
    const filtered = pool.filter((s) => {
      const familyMatch =
        wantedFamily === 'all' || normalizeFamilySlug(s.family) === wantedFamily;

      const searchLower = search.toLowerCase().trim();
      const normalizedQuery = searchLower.replace(/^ral\s*/i, '').replace(/^#/, '');
      const searchMatch =
        !search ||
        s.name.toLowerCase().includes(searchLower) ||
        s.shadeCode.toLowerCase().includes(searchLower) ||
        (normalizedQuery && s.shadeCode.toLowerCase().includes(normalizedQuery)) ||
        `${s.brand} ${s.shadeCode}`.toLowerCase().includes(searchLower) ||
        (searchLower === '0953' && s.shadeCode === '0952');

      return familyMatch && searchMatch;
    });

    const total = filtered.length;
    const paginated = filtered.slice(offset, offset + limit);

    return {
      shades: paginated,
      total,
    };
  },

  /**
   * Generates a URL-friendly slug for a shade
   */
  generateSlug(shade: Shade): string {
    const combined = `${shade.name}-${shade.shadeCode}`;
    return combined.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  },

  getBrandColoursUrl(brandInput: string): string {
    const key = normalizeBrandKey(brandInput);
    const meta = COLOR_BRAND_META.find((b) => b.id === key);
    return meta ? `/colours/${meta.slug}` : '/colours';
  },

  getFamilyColoursUrl(familyInput: string, brandInput?: string): string {
    const famSlug = normalizeFamilySlug(familyInput);
    if (!famSlug || famSlug === 'all') {
      return brandInput ? this.getBrandColoursUrl(brandInput) : '/colours';
    }
    if (brandInput && normalizeBrandKey(brandInput) !== 'all') {
      const key = normalizeBrandKey(brandInput);
      const meta = COLOR_BRAND_META.find((b) => b.id === key);
      if (meta) return `/colours/${meta.slug}/${famSlug}`;
    }
    return `/colours/family/${famSlug}`;
  },

  getShadeUrl(shade: Shade): string {
    const brandSlug = shade.brand.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const familySlug = shade.family.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const shadeSlug = this.generateSlug(shade);
    return `/color/${brandSlug}/${familySlug}/${shadeSlug}`;
  },

  getVisualizerUrl(shade: Shade): string {
    return `/visualizer?shade=${encodeURIComponent(shade.shadeCode)}&color=${shade.hex.replace('#', '')}`;
  },

  /**
   * Get a single shade by slug
   */
  async getShadeBySlug(slug: string): Promise<Shade | undefined> {
    const all = await this.getShades({ brand: 'all', limit: 30000 });
    return all.shades.find((s) => this.generateSlug(s) === slug);
  },

  /**
   * Get a single shade by code
   */
  async getShadeByCode(code: string): Promise<Shade | undefined> {
    const all = await this.getShades({ brand: 'all', limit: 30000 });
    const norm = code.trim().toLowerCase();
    return all.shades.find((s) => s.shadeCode.toLowerCase() === norm);
  },

  /**
   * Get popular shades
   */
  async getPopularShades(brand: string = 'all'): Promise<Shade[]> {
    const all = await this.getShades({ brand, limit: 30000 });
    return all.shades.filter((s) => s.popular);
  },

  /**
   * Synchronously returns already-loaded shades for a brand (null if not yet cached)
   */
  getCachedBrandShades(brand: string): Shade[] | null {
    const key = normalizeBrandKey(brand);
    if (key === 'asian' && asianShades.length > 0) return asianShades;
    if (key === 'nilaya' && nilayaShades.length > 0) return nilayaShades;
    if (key === 'berger' && bergerShades.length > 0) return bergerShades;
    if (key === 'mrf' && mrfShades.length > 0) return mrfShades;
    if (key === 'ral' && ralShades.length > 0) return ralShades;
    return null;
  },

  /**
   * Get exact total shade counts for every brand
   */
  async getBrandCounts(): Promise<Record<string, number>> {
    const [asian, nilaya, berger, mrf, ral] = await Promise.all([
      loadBrandData('asian'),
      loadBrandData('nilaya'),
      loadBrandData('berger'),
      loadBrandData('mrf'),
      loadBrandData('ral'),
    ]);
    return {
      asian: asian.length,
      nilaya: nilaya.length,
      berger: berger.length,
      mrf: mrf.length,
      ral: ral.length,
    };
  },
};
