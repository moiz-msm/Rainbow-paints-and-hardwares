import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import {
  reverseGeocodeLatLng,
  geocodePincode,
  determineDeliveryDetails,
  EstimationResult,
  DeliveryDetails,
  findNearestLocalPincode,
  estimateCartWeightAndDimensions
} from '../utils/delivery';
import { lookupLocalPincode } from '../utils/deliveryZones';
import { useCartStore } from './useCartStore';

// Fallback results session cache to avoid repeat API hits as requested
const sessionFallbackCache = new Map<string, any>();

// Utility helper to request road distance via our secure proxy service
async function fetchRoadDistance(lat: number, lon: number): Promise<{ distance: number; durationText: string; durationMin: number }> {
  const cacheKey = `dist_${lat.toFixed(4)}_${lon.toFixed(4)}`;
  if (sessionFallbackCache.has(cacheKey)) {
    return sessionFallbackCache.get(cacheKey);
  }

  const originLat = 11.00284; // 54 Cox Street Coimbatore
  const originLon = 76.96918;

  try {
    const response = await fetch('/api/delivery/distance', {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ destLat: lat, destLon: lon })
    });
    
    if (response.ok) {
      const result = await response.json();
      sessionFallbackCache.set(cacheKey, result);
      return result;
    }
  } catch (err) {
    console.warn("Proxy Route distance lookup failed, falling back to Haversine * 1.25 multiplier:", err);
  }

  // Fallback Haversine * 1.25 road multiplier
  const dLat = ((lat - originLat) * Math.PI) / 180;
  const dLon = ((lon - originLon) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((originLat * Math.PI) / 180) *
      Math.cos((lat * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const estDistanceKm = parseFloat((6371 * c * 1.25).toFixed(1));
  const durationMin = Math.round((estDistanceKm / 25) * 60); // Travel time only

  const durationText = durationMin >= 60 
    ? `${Math.floor(durationMin / 60)} hr ${durationMin % 60 > 0 ? durationMin % 60 + ' mins' : ''}`.trim()
    : `${durationMin} mins`;

  const fallbackResult = {
    distance: estDistanceKm,
    durationText: durationText,
    durationMin
  };
  sessionFallbackCache.set(cacheKey, fallbackResult);
  return fallbackResult;
}

// Utility helper to query geocoding / address details via OSM Nominatim
async function fetchGeocodeByPincode(pincode: string): Promise<{ lat: number; lon: number; address: string; pincode: string } | null> {
  const cacheKey = `geo_${pincode}`;
  if (sessionFallbackCache.has(cacheKey)) {
    return sessionFallbackCache.get(cacheKey);
  }

  // Now query OSM Nominatim API
  const osmResult = await geocodePincode(pincode);
  if (osmResult) {
    const result = {
      lat: osmResult.lat,
      lon: osmResult.lon,
      address: osmResult.name,
      pincode
    };
    sessionFallbackCache.set(cacheKey, result);
    return result;
  }

  return null;
}

interface DeliveryState {
  pincode: string | null;
  locationName: string | null;
  formattedAddress: string | null;
  detectedArea: string | null;
  detectedStreet: string | null;
  detectedDoorNo: string | null;
  detectedCity: string | null;
  detectedState: string | null;
  detectedSource: string | null;
  latitude: number | null;
  longitude: number | null;
  loading: boolean;
  error: string | null;
  trackingStatus: 'idle' | 'prompting' | 'serviceable' | 'not-serviceable' | 'denied' | 'error';
  estimation: EstimationResult | null;
  
  // Core high-performance matrix fields
  distanceKm: number | null;
  durationText: string | null;
  durationMin: number | null;
  deliveryDetails: DeliveryDetails | null;
  hasRequestedPermission: boolean;
  cartSubtotal: number;
  
  trackUserLocation: (force?: boolean, currentSubtotal?: number) => Promise<void>;
  updateLocationByCoordinates: (lat: number, lon: number, customName?: string, currentSubtotal?: number) => Promise<void>;
  updateLocationByPincode: (pincode: string, currentSubtotal?: number) => Promise<boolean>;
  updateCartSubtotal: (subtotal: number) => void;
  clearLocation: () => void;
}

export const useDeliveryStore = create<DeliveryState>()(
  persist(
    (set, get) => ({
      pincode: null,
      locationName: null,
      formattedAddress: null,
      detectedArea: null,
      detectedStreet: null,
      detectedDoorNo: null,
      detectedCity: null,
      detectedState: null,
      detectedSource: null,
      latitude: null,
      longitude: null,
      loading: false,
      error: null,
      trackingStatus: 'idle',
      estimation: null,
      
      distanceKm: null,
      durationText: null,
      durationMin: null,
      deliveryDetails: null,
      hasRequestedPermission: false,
      cartSubtotal: 0,

      trackUserLocation: async (force = false, currentSubtotal) => {
        const subtotal = currentSubtotal !== undefined ? currentSubtotal : get().cartSubtotal;
        
        if (!navigator.geolocation) {
          set({
            error: 'Geolocation is not supported by your browser.',
            trackingStatus: 'error'
          });
          return;
        }

        if (!force && get().pincode) {
          return;
        }

        set({ loading: true, trackingStatus: 'prompting', hasRequestedPermission: true, error: null });

        return new Promise<void>((resolve) => {
          navigator.geolocation.getCurrentPosition(
            async (position) => {
              const { latitude, longitude } = position.coords;
              const geoDetails = await reverseGeocodeLatLng(latitude, longitude);
              const targetPincode = geoDetails.pincode || '641009';
              await get().updateLocationByPincode(targetPincode, subtotal);
              set({ latitude, longitude });
              resolve();
            },
            async (err) => {
              console.warn('Geolocation failed:', err);
              set({
                error: 'We need your location to estimate serviceability and delivery times. Please enter your pincode below.',
                trackingStatus: 'denied',
                loading: false
              });
              resolve();
            },
            { enableHighAccuracy: true, timeout: 8000, maximumAge: 0 }
          );
        });
      },

      updateLocationByCoordinates: async (lat: number, lon: number, customName?: string, currentSubtotal?: number) => {
        const subtotal = currentSubtotal !== undefined ? currentSubtotal : get().cartSubtotal;
        set({ loading: true, error: null });
        const geoDetails = await reverseGeocodeLatLng(lat, lon);
        const targetPincode = geoDetails.pincode || '641009';
        await get().updateLocationByPincode(targetPincode, subtotal);
        set({ latitude: lat, longitude: lon, locationName: customName || geoDetails.name || 'Selected Location' });
      },

      updateLocationByPincode: async (pincodeStr: string, currentSubtotal?: number) => {
        const subtotal = currentSubtotal !== undefined ? currentSubtotal : get().cartSubtotal;
        const cleanedPincode = pincodeStr.replace(/\s+/g, '').trim();
        if (!/^\d{6}$/.test(cleanedPincode)) {
          set({ error: 'Please enter a valid 6-digit Indian pincode.' });
          return false;
        }

        set({ loading: true, error: null });

        const cartItems = useCartStore.getState().items;
        const weightEst = estimateCartWeightAndDimensions(cartItems);
        const billableWeight = Math.max(1, weightEst.billableWeightKg);

        try {
          const res = await fetch('/api/delivery/check-delhivery', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ pincode: cleanedPincode, weight: billableWeight, subtotal })
          });
          
          if (res.ok) {
            const data = await res.json();
            if (data.serviceable) {
              const isLocal = cleanedPincode.startsWith('641');
              const isFree = isLocal && subtotal >= 10000;
              const tatDays = typeof data.tatDays === 'number' ? data.tatDays : (isLocal ? 1 : undefined);
              const durationMin = isLocal ? 120 : (tatDays ? tatDays * 1440 : 7200);
              const activeDetails: DeliveryDetails = {
                zone: {
                  id: isLocal ? 'LOCAL' : 'PAN-INDIA',
                  name: data.courier || 'Delhivery Surface',
                  minKm: 0,
                  maxKm: 999999,
                  charge: data.shippingFee,
                  freeThreshold: 10000,
                  eta: data.eta
                },
                distanceKm: isLocal ? 5 : 1200,
                durationText: data.eta,
                durationMin,
                shippingFee: data.shippingFee,
                isFree,
                freeThresholdRemaining: isLocal ? Math.max(0, 10000 - subtotal) : 0,
                eta: data.eta,
                expectedDeliveryDate: data.expected_delivery_date,
                tatDays,
                tatSource: data.tatSource,
                city: data.city,
                state: data.state,
                isOda: Boolean(data.isOda),
                serviceable: true
              };

              const legacyEstimation: EstimationResult = {
                serviceable: true,
                distance: activeDetails.distanceKm,
                durationMin: activeDetails.durationMin,
                text: `Estimated delivery: ${activeDetails.eta}`
              };

              const locationData = await fetchGeocodeByPincode(cleanedPincode);
              const delhiveryLocationLabel = data.city
                ? [data.city, data.state].filter(Boolean).join(', ')
                : null;

              set({
                pincode: cleanedPincode,
                locationName: delhiveryLocationLabel || locationData?.address || (isLocal ? 'Coimbatore Region' : `Pincode ${cleanedPincode}`),
                detectedCity: data.city || null,
                detectedState: data.state || null,
                latitude: locationData?.lat || 11.00284,
                longitude: locationData?.lon || 76.96918,
                distanceKm: activeDetails.distanceKm,
                durationText: activeDetails.durationText,
                durationMin: activeDetails.durationMin,
                deliveryDetails: activeDetails,
                estimation: legacyEstimation,
                trackingStatus: 'serviceable',
                loading: false,
                cartSubtotal: subtotal,
                error: null,
                hasRequestedPermission: true
              });
              return true;
            } else {
              set({
                loading: false,
                error: data.message || 'Delivery not available for this Pincode via Delhivery.',
                trackingStatus: 'not-serviceable'
              });
              return false;
            }
          }
        } catch (apiErr) {
          console.warn("Delhivery Store check failed, falling back to local matrix:", apiErr);
        }

        // --- METHOD 1: LOCAL PINCODE DATABASE LOOKUP (OFFLINE FALLBACK) ---
        const localMatch = lookupLocalPincode(cleanedPincode);
        let lat: number, lon: number, locationName: string;
        
        if (localMatch) {
          lat = localMatch.lat;
          lon = localMatch.lon;
          locationName = `${localMatch.name}, Coimbatore`;
        } else {
          // --- METHOD 2: FREE API FALLBACK SYSTEM (Pincode not in local DB) ---
          const locationData = await fetchGeocodeByPincode(cleanedPincode);
          if (!locationData) {
            set({
              loading: false,
              error: 'Pincode unreachable. Please check entry and retry.'
            });
            return false;
          }
          lat = locationData.lat;
          lon = locationData.lon;
          locationName = locationData.address;
        }

        const roadData = await fetchRoadDistance(lat, lon);
        const activeDetails = determineDeliveryDetails(roadData.distance, subtotal, roadData.durationMin);

        const legacyEstimation: EstimationResult = {
          serviceable: activeDetails.serviceable,
          distance: activeDetails.distanceKm,
          durationMin: roadData.durationMin,
          text: activeDetails.serviceable 
            ? `Estimated delivery: ${activeDetails.eta}`
            : `Outside direct coverage range.`
        };

        set({
          pincode: cleanedPincode,
          locationName,
          latitude: lat,
          longitude: lon,
          distanceKm: roadData.distance,
          durationText: roadData.durationText,
          durationMin: roadData.durationMin,
          deliveryDetails: activeDetails,
          estimation: legacyEstimation,
          trackingStatus: activeDetails.serviceable ? 'serviceable' : 'not-serviceable',
          loading: false,
          cartSubtotal: subtotal,
          error: null,
          hasRequestedPermission: true
        });

        return true;
      },

      updateCartSubtotal: (subtotal: number) => {
        const { distanceKm: currentDistance, deliveryDetails: currentDetails, pincode: currentPincode } = get();
        set({ cartSubtotal: subtotal });

        // Preserve live Delhivery / regional TAT details; only update local free-shipping threshold
        if (currentDetails && (currentDetails.tatSource || currentDetails.expectedDeliveryDate || currentDetails.zone?.id === 'PAN-INDIA' || currentDetails.zone?.id === 'LOCAL')) {
          const isLocal = Boolean(currentPincode && currentPincode.startsWith('641'));
          if (isLocal) {
            const isFree = subtotal >= 10000;
            const freeThresholdRemaining = Math.max(0, 10000 - subtotal);
            set({
              deliveryDetails: {
                ...currentDetails,
                isFree,
                freeThresholdRemaining,
                shippingFee: isFree ? 0 : currentDetails.zone.charge,
              }
            });
          }
          return;
        }

        if (currentDistance !== null) {
          const activeDetails = determineDeliveryDetails(currentDistance, subtotal, get().durationMin);
          set({ deliveryDetails: activeDetails });
        }
      },

      clearLocation: () => {
        set({
          pincode: null,
          locationName: null,
          latitude: null,
          longitude: null,
          distanceKm: null,
          durationText: null,
          durationMin: null,
          deliveryDetails: null,
          estimation: null,
          trackingStatus: 'idle',
          error: null,
          hasRequestedPermission: false
        });
      }
    }),
    {
      name: 'delivery-location-storage',
      version: 2,
      migrate: (persistedState: any, version: number) => {
        if (version < 2 && persistedState) {
          // Clear legacy hardcoded '3-5 Business Days' cached entries so users get live Delhivery TAT
          return {
            ...persistedState,
            deliveryDetails: null,
            estimation: null,
            durationText: null,
            trackingStatus: 'idle',
          };
        }
        return persistedState;
      },
      partialize: (state) => ({
        pincode: state.pincode,
        locationName: state.locationName,
        latitude: state.latitude,
        longitude: state.longitude,
        distanceKm: state.distanceKm,
        durationText: state.durationText,
        durationMin: state.durationMin,
        deliveryDetails: state.deliveryDetails,
        estimation: state.estimation,
        trackingStatus: state.trackingStatus,
        hasRequestedPermission: state.hasRequestedPermission,
        cartSubtotal: state.cartSubtotal
      })
    }
  )
);
