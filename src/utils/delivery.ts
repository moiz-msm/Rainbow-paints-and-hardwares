import { SHIPPING_ZONES, ShippingZone, SHOP_DETAILS } from './deliveryConfig';
import { useCartStore } from '../store/useCartStore';

export const SHOP_COORDINATES = {
  lat: SHOP_DETAILS.coordinates.lat,
  lon: SHOP_DETAILS.coordinates.lon,
  pincode: SHOP_DETAILS.coordinates.pincode,
  name: 'Ganapathy, Coimbatore'
};

// Local Coimbatore pincodes mapped to coordinates for lookup
export const LOCAL_COIMBATORE_PINCODES: Record<string, { lat: number; lon: number; name: string }> = {
  '641009': { lat: 11.0310, lon: 76.9740, name: 'Ganapathy Store Area' },
  '641035': { lat: 11.0772, lon: 77.0101, name: 'Saravanampatty' },
  '641006': { lat: 11.0260, lon: 76.9800, name: 'Ganapathy West' },
  '641012': { lat: 11.0183, lon: 76.9634, name: 'Gandhipuram' },
  '641004': { lat: 11.0272, lon: 77.0018, name: 'Peelamedu' },
  '641014': { lat: 11.0190, lon: 77.0250, name: 'Peelamedu East' },
  '641018': { lat: 11.0100, lon: 76.9600, name: 'Coimbatore Town' },
  '641011': { lat: 11.0232, lon: 76.9419, name: 'Saibaba Colony' },
  '641049': { lat: 11.0284, lon: 76.9016, name: 'Vadavalli' },
  '641001': { lat: 10.9961, lon: 76.9609, name: 'Coimbatore Head Office' },
  '641002': { lat: 11.0003, lon: 76.9531, name: 'Coimbatore Central' },
  '641045': { lat: 11.0069, lon: 76.9866, name: 'Puliyakulam' },
};

/**
 * Calculates straight line distance using Haversine formula
 */
export function getHaversineDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371; // Earth's radius in km
  const dLatVal = ((lat2 - lat1) * Math.PI) / 180;
  const dLonVal = ((lon2 - lon1) * Math.PI) / 180;
  
  const a =
    Math.sin(dLatVal / 2) * Math.sin(dLatVal / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLonVal / 2) *
      Math.sin(dLonVal / 2);
      
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

export interface EstimationResult {
  serviceable: boolean;
  distance: number | null;
  durationMin: number | null;
  text: string;
}

/**
 * Basic estimator for backward compatibility
 */
export function calculateDeliveryTime(distanceInKm: number): EstimationResult {
  const zone = SHIPPING_ZONES.find(
    (z) => distanceInKm >= z.minKm && distanceInKm < z.maxKm
  ) || SHIPPING_ZONES[SHIPPING_ZONES.length - 1];

  const serviceable = zone.id !== 'F';
  // 1 hr processing + travel time based on 25 km/h avg speed
  const processingMin = 60;
  const travelMin = Math.round((distanceInKm / 25) * 60);
  const totalDurationMin = processingMin + travelMin;

  let timeStr = '';
  if (serviceable) {
    const hours = Math.floor(totalDurationMin / 60);
    const mins = totalDurationMin % 60;
    timeStr = hours > 0 ? `${hours} hr ${mins} mins` : `${mins} mins`;
  }

  return {
    serviceable,
    distance: parseFloat(distanceInKm.toFixed(1)),
    durationMin: serviceable ? totalDurationMin : null,
    text: serviceable 
      ? `ETA: ${timeStr}`
      : `Outside direct coverage.`
  };
}

export interface CartWeightEstimation {
  totalWeightKg: number;
  volumetricWeightKg: number;
  billableWeightKg: number;
  packageCount: number;
}

export function estimateCartWeightAndDimensions(items?: any[]): CartWeightEstimation {
  const cartItems = items || (typeof window !== 'undefined' ? useCartStore.getState().items : []);
  let totalWeightKg = 0;
  let totalVolumeCubicCm = 0;
  let packageCount = 0;

  for (const item of cartItems) {
    const qty = item.quantity || 1;
    const size = item.size || 1;
    const nameLower = (item.name || "").toLowerCase();

    // Weight estimation: Paint / Primer / Waterproofing ~ 1.3 kg per Liter. Tools ~ 0.3 kg.
    let unitWeight = 1.3 * size;
    if (nameLower.includes("brush") || nameLower.includes("tool") || nameLower.includes("sandpaper") || nameLower.includes("roller")) {
      unitWeight = 0.3;
    } else if (nameLower.includes("putty") || nameLower.includes("cement")) {
      unitWeight = 1.0 * size;
    }

    const itemTotalWeight = unitWeight * qty;
    totalWeightKg += itemTotalWeight;

    // Volume estimation (approx box volume per Liter/kg of paint container)
    let unitVolume = 3500 * size;
    if (size >= 10) unitVolume = 36000;
    else if (size >= 4) unitVolume = 10000;
    else if (size <= 1) unitVolume = 3500;

    totalVolumeCubicCm += unitVolume * qty;
    packageCount += Math.ceil(qty / (size >= 10 ? 1 : (size >= 4 ? 2 : 4)));
  }

  const volumetricWeightKg = totalVolumeCubicCm / 5000;
  const billableWeightKg = Math.max(totalWeightKg, volumetricWeightKg);

  return {
    totalWeightKg: parseFloat(totalWeightKg.toFixed(2)),
    volumetricWeightKg: parseFloat(volumetricWeightKg.toFixed(2)),
    billableWeightKg: parseFloat(billableWeightKg.toFixed(2)),
    packageCount: Math.max(1, packageCount)
  };
}

export interface DeliveryDetails {
  zone: ShippingZone;
  distanceKm: number;
  durationText: string;
  durationMin: number;
  shippingFee: number;
  isFree: boolean;
  freeThresholdRemaining: number;
  eta: string;
  expectedDeliveryDate?: string;
  tatDays?: number;
  tatSource?: 'delhivery_live' | 'regional_estimate' | 'local_hub';
  city?: string;
  state?: string;
  isOda?: boolean;
  serviceable: boolean;
  weightEstimation?: CartWeightEstimation;
}

function estimateSurfaceTransitFromDistance(distanceKm: number): { days: number; label: string } {
  if (distanceKm <= 350) return { days: 3, label: '2–3 Days' };
  if (distanceKm <= 700) return { days: 4, label: '3–4 Days' };
  if (distanceKm <= 1200) return { days: 5, label: '4–5 Days' };
  if (distanceKm <= 1800) return { days: 6, label: '5–6 Days' };
  if (distanceKm <= 2400) return { days: 7, label: '6–7 Days' };
  return { days: 9, label: '7–9 Days' };
}

/**
 * Calculates delivery eligibility, pricing, thresholds, and ETAs based on road distance and cart items
 */
export function determineDeliveryDetails(distanceKm: number, cartSubtotal: number, apiDurationMin?: number | null, cartItems?: any[]): DeliveryDetails {
  const weightEst = estimateCartWeightAndDimensions(cartItems);

  // If distance > 35 km (or out of local Coimbatore radius), route via Delhivery Pan-India Surface Courier
  const isPanIndia = distanceKm > 35;

  if (isPanIndia) {
    const panIndiaBaseCharge = 149;
    const extraKg = Math.max(0, weightEst.billableWeightKg - 2);
    const weightCharge = Math.ceil(extraKg) * 35;
    const baseShippingFee = panIndiaBaseCharge + weightCharge;
    const isFree = false;
    const shippingFee = baseShippingFee;
    const transit = estimateSurfaceTransitFromDistance(distanceKm);
    const expectedDeliveryDate = new Date(Date.now() + transit.days * 24 * 60 * 60 * 1000).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });

    return {
      zone: {
        id: 'PAN-INDIA',
        name: 'Delhivery Surface',
        minKm: 35,
        maxKm: 999999,
        charge: panIndiaBaseCharge,
        freeThreshold: 10000,
        eta: transit.label
      },
      distanceKm: parseFloat(distanceKm.toFixed(1)),
      durationText: transit.label,
      durationMin: transit.days * 1440,
      shippingFee,
      isFree,
      freeThresholdRemaining: 0,
      eta: transit.label,
      expectedDeliveryDate,
      tatDays: transit.days,
      tatSource: 'regional_estimate',
      serviceable: true,
      weightEstimation: weightEst
    };
  }

  // Find Zone by thresholds for local Coimbatore delivery
  const zone = SHIPPING_ZONES.find(
    (z) => distanceKm >= z.minKm && distanceKm < z.maxKm
  ) || SHIPPING_ZONES[SHIPPING_ZONES.length - 2]; // Fallback to last local zone

  let baseShippingFee = zone.charge;

  // Add heavy cargo handling surcharge if billable weight > 25 kg
  if (weightEst.billableWeightKg > 25) {
    const extraKg = weightEst.billableWeightKg - 25;
    baseShippingFee += Math.ceil(extraKg / 10) * 40; // ₹40 per 10kg above 25kg
  }

  const freeThreshold = 10000;
  const isFree = cartSubtotal >= freeThreshold;
  const shippingFee = isFree ? 0 : baseShippingFee;
  const freeThresholdRemaining = Math.max(0, freeThreshold - cartSubtotal);
  const serviceable = zone.id !== 'F';

  // 1 hr processing + API provided time, OR fallback to Approx travel (25 km/h)
  const processingMin = 60;
  const travelMin = typeof apiDurationMin === 'number' ? apiDurationMin : Math.round((distanceKm / 25) * 60);
  const durationMin = processingMin + travelMin;
  
  let durationText = `${durationMin} mins`;
  if (durationMin >= 60) {
    const h = Math.floor(durationMin / 60);
    const m = durationMin % 60;
    durationText = m > 0 ? `${h} hr ${m} mins` : `${h} hr`;
  }
  
  const etaText = durationText;

  return {
    zone,
    distanceKm: parseFloat(distanceKm.toFixed(1)),
    durationText,
    durationMin,
    shippingFee,
    isFree,
    freeThresholdRemaining,
    eta: etaText,
    serviceable,
    weightEstimation: weightEst
  };
}

/**
 * Find the closest Coimbatore pincode from our local list based on distance
 */
export function findNearestLocalPincode(lat: number, lon: number): string | null {
  let closestPincode: string | null = null;
  let minDistance = Infinity;
  
  for (const [pincode, data] of Object.entries(LOCAL_COIMBATORE_PINCODES)) {
    const dist = getHaversineDistance(lat, lon, data.lat, data.lon);
    if (dist < minDistance) {
      minDistance = dist;
      closestPincode = pincode;
    }
  }
  
  // Snap only if the closest pincode is within 15 km of the coordinates (Coimbatore region)
  if (closestPincode && minDistance < 15) {
    return closestPincode;
  }
  return null;
}

export interface DetectedLocationResult {
  pincode: string | null;
  name: string | null;
  area?: string | null;
  street?: string | null;
  doorNo?: string | null;
  city?: string | null;
  state?: string | null;
  formattedAddress?: string | null;
  source?: string | null;
  attribution?: string | null;
}

/**
 * OpenStreetMap (OSM) / Google Maps Reverse Geocoder with localized nearest-neighbor pincode snapping
 */
export async function reverseGeocodeLatLng(lat: number, lon: number): Promise<DetectedLocationResult> {
  const localPincode = findNearestLocalPincode(lat, lon);
  
  try {
    const response = await fetch('/api/delivery/reverse-geocode', {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ lat, lon })
    });
    
    if (!response.ok) throw new Error('Geocoding response failed');
    const data = await response.json();
    
    // High accuracy Google Maps geocode takes precedence, with local fallback
    const pincode = data?.pincode || localPincode || null;
    const displayName = data?.name || data?.area || (localPincode ? `${LOCAL_COIMBATORE_PINCODES[localPincode].name}` : 'Coimbatore Area');
    
    return {
      pincode,
      name: displayName,
      area: data?.area || data?.name || null,
      street: data?.street || null,
      doorNo: data?.doorNo || null,
      city: data?.city || 'Coimbatore',
      state: data?.state || 'Tamil Nadu',
      formattedAddress: data?.formattedAddress || displayName,
      source: data?.source || 'google_maps',
      attribution: data?.attribution || 'Google Maps'
    };
  } catch (error) {
    console.error('Failed to reverse geocode:', error);
    return { 
      pincode: localPincode, 
      name: localPincode ? `${LOCAL_COIMBATORE_PINCODES[localPincode].name}, Coimbatore` : 'Coimbatore Area',
      city: 'Coimbatore',
      state: 'Tamil Nadu',
      formattedAddress: localPincode ? `${LOCAL_COIMBATORE_PINCODES[localPincode].name}, Coimbatore, Tamil Nadu ${localPincode}` : 'Coimbatore, Tamil Nadu',
      source: 'local'
    };
  }
}

/**
 * Chained Free IP Geolocation Lookup
 * Chain multiple free keyless IP Geolocation services with automatic fallbacks for maximum resilience
 */
export interface FreeIPLocationResult {
  lat: number;
  lon: number;
  pincode: string | null;
  city: string;
  region: string;
}

/**
 * OpenStreetMap Geocoder as fallback
 */
export async function geocodePincode(pincode: string): Promise<{ lat: number; lon: number; name: string } | null> {
  if (LOCAL_COIMBATORE_PINCODES[pincode]) {
    const cached = LOCAL_COIMBATORE_PINCODES[pincode];
    return { lat: cached.lat, lon: cached.lon, name: cached.name };
  }

  try {
    const response = await fetch('/api/delivery/geocode', {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ pincode })
    });
    if (response.ok) {
      const data = await response.json();
      if (data && data.lat && data.lon) {
        return {
          lat: parseFloat(data.lat),
          lon: parseFloat(data.lon),
          name: data.address || `Pincode ${pincode}`
        };
      }
    }
  } catch (error) {
    console.warn('Proxy geocode failed, trying direct public Nominatim:', error);
  }

  // Direct public client-side fallback to Nominatim
  try {
    const directRes = await fetch(`https://nominatim.openstreetmap.org/search?postalcode=${pincode}&country=India&format=json&limit=1`, {
      headers: { 'User-Agent': 'RainbowPaintsApp/1.0' }
    });
    if (directRes.ok) {
      const directData = await directRes.json();
      if (directData && directData.length > 0) {
        return {
          lat: parseFloat(directData[0].lat),
          lon: parseFloat(directData[0].lon),
          name: directData[0].display_name || `Pincode ${pincode}`
        };
      }
    }
  } catch (dirErr) {
    console.warn('Direct Nominatim lookup failed:', dirErr);
  }

  // Final fallback coordinates
  return { lat: 11.00284, lon: 76.96918, name: `Pincode ${pincode}` };
}
