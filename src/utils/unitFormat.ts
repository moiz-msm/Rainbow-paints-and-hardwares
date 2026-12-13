export interface NormalizedUnitInfo {
  /** Human-readable suffix attached directly to size number (includes leading space when appropriate). */
  displaySuffix: string;
  /** Compact lowercase token used in SKU/Merchant variant IDs (e.g. 'l', 'kg', 'roll', 'pc'). */
  skuSuffix: string;
  /** Clean singular display name for per-unit labels (e.g. 'Liter', 'Kg', 'Roll', 'Piece'). */
  unitName: string;
  /** UN/CEFACT unit code for Schema.org QuantitativeValue. */
  schemaUnitCode: string;
  isLiquid: boolean;
  isWeight: boolean;
}

export function normalizeProductUnit(rawUnit?: string | null): NormalizedUnitInfo {
  const trimmed = (rawUnit || '').trim();
  const lower = trimmed.toLowerCase();

  if (!lower || lower === 'l' || lower === 'ltr' || lower === 'liter' || lower === 'litre') {
    return {
      displaySuffix: 'L',
      skuSuffix: 'l',
      unitName: 'Liter',
      schemaUnitCode: 'LTR',
      isLiquid: true,
      isWeight: false,
    };
  }

  if (lower === 'kg' || lower === 'kgs' || lower === 'kilogram') {
    return {
      displaySuffix: 'kg',
      skuSuffix: 'kg',
      unitName: 'Kg',
      schemaUnitCode: 'KGM',
      isLiquid: false,
      isWeight: true,
    };
  }

  if (lower === 'ml') {
    return {
      displaySuffix: 'ml',
      skuSuffix: 'ml',
      unitName: 'ml',
      schemaUnitCode: 'MLT',
      isLiquid: false,
      isWeight: false,
    };
  }

  if (lower === 'roll' || lower === 'rolls') {
    return {
      displaySuffix: ' Roll',
      skuSuffix: 'roll',
      unitName: 'Roll',
      schemaUnitCode: 'RO',
      isLiquid: false,
      isWeight: false,
    };
  }

  if (lower === 'piece' || lower === 'pieces' || lower === 'pc' || lower === 'pcs') {
    return {
      displaySuffix: ' Piece',
      skuSuffix: 'pc',
      unitName: 'Piece',
      schemaUnitCode: 'H87',
      isLiquid: false,
      isWeight: false,
    };
  }

  if (lower === 'set' || lower === 'sets') {
    return {
      displaySuffix: ' Set',
      skuSuffix: 'set',
      unitName: 'Set',
      schemaUnitCode: 'SET',
      isLiquid: false,
      isWeight: false,
    };
  }

  if (lower === 'inch' || lower === 'inches') {
    return {
      displaySuffix: ' inch',
      skuSuffix: 'inch',
      unitName: 'Inch',
      schemaUnitCode: 'INH',
      isLiquid: false,
      isWeight: false,
    };
  }

  if (lower === 'grit') {
    return {
      displaySuffix: ' Grit',
      skuSuffix: 'grit',
      unitName: 'Grit',
      schemaUnitCode: 'C62',
      isLiquid: false,
      isWeight: false,
    };
  }

  if (lower === 'no.' || lower === 'no') {
    return {
      displaySuffix: ' No.',
      skuSuffix: 'no',
      unitName: 'No.',
      schemaUnitCode: 'C62',
      isLiquid: false,
      isWeight: false,
    };
  }

  if (lower === 'm' || lower === 'meter' || lower === 'metre') {
    return {
      displaySuffix: ' m',
      skuSuffix: 'm',
      unitName: 'Meter',
      schemaUnitCode: 'MTR',
      isLiquid: false,
      isWeight: false,
    };
  }

  const cleanToken = lower.replace(/[^a-z0-9]+/g, '') || 'u';
  return {
    displaySuffix: ` ${trimmed}`,
    skuSuffix: cleanToken,
    unitName: trimmed,
    schemaUnitCode: 'C62',
    isLiquid: false,
    isWeight: false,
  };
}

export function isWeightUnit(rawUnit?: string | null): boolean {
  return normalizeProductUnit(rawUnit).isWeight;
}

/**
 * Formats a product pack size cleanly across UI, pre-rendered HTML, JSON-LD, and Merchant Feed.
 * Examples:
 *  - (0.5, 'L') -> '500ml'
 *  - (0.225, 'kg') -> '225g'
 *  - (1, 'Roll') -> '1 Roll'
 *  - (1, 'piece') -> '1 Piece'
 *  - (20, 'L') -> '20L'
 *  - (25, 'kg') -> '25kg'
 */
export function formatPackSizeLabel(sizeVal: number, rawUnit?: string | null): string {
  const info = normalizeProductUnit(rawUnit);
  if (info.isLiquid && sizeVal > 0 && sizeVal < 1) {
    return `${Math.round(sizeVal * 1000)}ml`;
  }
  if (info.isWeight && sizeVal > 0 && sizeVal < 1) {
    return `${Math.round(sizeVal * 1000)}g`;
  }
  return `${sizeVal}${info.displaySuffix}`;
}

/**
 * Formats a compact lowercase SKU/variant suffix without spaces (e.g. '1roll', '1pc', '20l', '25kg').
 */
export function formatPackSkuSuffix(sizeVal: number, rawUnit?: string | null): string {
  const info = normalizeProductUnit(rawUnit);
  return `${String(sizeVal).toLowerCase()}${info.skuSuffix}`;
}
