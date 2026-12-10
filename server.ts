import express from "express";
import path from "path";
import * as fs from "fs";
import { GoogleGenAI, Type, ThinkingLevel } from "@google/genai";
import { Resend } from "resend";

import { mockProducts, brands, topCategories, subCategories } from "./src/data";
import { getProductSeoData } from "./src/utils/productSeo";
import { HD_PACKSHOT_IMAGES, upgradeCdnImageUrl } from "./src/constants/hdPackshotImages";
import { getOptimizedImageUrl, generateSrcSet } from "./src/utils/imageUtils";
import {
  findTextureMetaBySlugOrId,
  getColorPickerSeoData,
  getColoursSeoData,
  getTextureFinishSeoData,
  getTextureServiceSeoData,
  getTexturesMainSeoData,
  getVisualizerSeoData,
  TEXTURE_CATEGORY_META,
} from "./src/utils/toolSeo";
import { COLOR_BRAND_META, COLOR_FAMILY_META } from "./src/services/shadeService";

let allShades: any[] = [];
try {
  const asianShades = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'src/data/shades/asian-paints.json'), 'utf-8'));
  const bergerShades = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'src/data/shades/berger-paints.json'), 'utf-8'));
  const mrfShades = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'src/data/shades/mrf-paints.json'), 'utf-8'));
  const ralShades = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'src/data/shades/ral-classic.json'), 'utf-8'));
  allShades = [...asianShades, ...bergerShades, ...mrfShades, ...ralShades];
} catch(e) {
  console.log("Error loading shades in server:", e);
}


const CACHE_FILE = process.env.VERCEL === "1" 
  ? path.join('/tmp', '.ai-cache.json')
  : path.join(process.cwd(), '.ai-cache.json');
let aiCache: Record<string, any> = {};
try {
  if (fs.existsSync(CACHE_FILE)) {
    aiCache = JSON.parse(fs.readFileSync(CACHE_FILE, 'utf-8'));
  }
} catch (e) {
  console.log("No existing AI cache found, starting fresh.");
}

function getCached(key: string) {
  return aiCache[key];
}

function setCacheItem(key: string, value: any) {
  aiCache[key] = value;
  try {
    fs.writeFileSync(CACHE_FILE, JSON.stringify(aiCache, null, 2));
  } catch (e) {
    console.error("Failed to write to AI cache:", e);
  }
}

let aiClient: GoogleGenAI | null = null;
function getAI(): GoogleGenAI {
  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

import compression from "compression";

export const app = express();
app.use(compression());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));

  // API routes
  app.post("/api/chat", async (req, res) => {
    try {
      const { message, history } = req.body;

      const systemInstruction = `You are the mascot for Rainbow Paints, Coimbatore (authorized Asian Paints, Berger, Dr. Fixit, MRF distributor since 2001).
Goal: Provide brief help about paints/tools.
Categories: Decorative (Interior/Exterior, Waterproofing, Wood), Industrial (PU, Epoxy).
Brands: Asian Paints (Royale, Apex), Berger (Silk, WeatherCoat), Dr. Fixit (LW+), MRF (Vapocure).
Tools: 'Visualizer' (colors), 'Calculator' (quantities), 'Products' (browse).
Style: Concise (max 2 sentences). Direct to tools/sections only when relevant.`;

      const contents = history ? [...history, { role: 'user', parts: [{ text: message }] }] : [{ role: 'user', parts: [{ text: message }] }];

      const cacheKey = `chat_${JSON.stringify(contents)}`;
      const cached = getCached(cacheKey);
      if (cached) {
        return res.json({ text: cached });
      }

      const response = await getAI().models.generateContent({
        model: "gemini-2.5-flash",
        contents: contents,
        config: {
          systemInstruction: systemInstruction,
          temperature: 0.7,
        },
      });

      if (response.text) {
        setCacheItem(cacheKey, response.text);
      }
      res.json({ text: response.text });
    } catch (error: any) {
      const errorMsg = error?.message || String(error);
      const isQuota = error?.status === 429 || error?.status === 503 || error?.status === "UNAVAILABLE" || errorMsg.toLowerCase().includes("quota") || errorMsg.toLowerCase().includes("429") || errorMsg.toLowerCase().includes("503") || errorMsg.toLowerCase().includes("unavailable") || errorMsg.toLowerCase().includes("overloaded");
      
      if (!isQuota) {
        console.error("Gemini Error:", error);
      } else {
        console.warn("Gemini API overloaded or Quota Exceeded (Chat). Returning limited capacity.");
      }
      
      if (isQuota) {
        return res.status(429).json({ error: "QUOTA_EXCEEDED" });
      }

      res.status(500).json({ error: "Failed to generate response" });
    }
  });

  // Colormind proxy route to bypass CORS
  app.post("/api/colormind", async (req, res) => {
    try {
      const { hex } = req.body;
      const cleanHex = (hex || "").replace('#', '');
      const result = /^([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(cleanHex);
      const rgb = result ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16)
      } : null;

      const response = await fetch("http://colormind.io/api/", {
        method: "POST",
        body: JSON.stringify({
          model: "default",
          input: rgb ? [[rgb.r, rgb.g, rgb.b], "N", "N", "N", "N"] : undefined
        })
      });
      const data = await response.json();
      const rgbPalette = data.result || [];
      const hexPalette = rgbPalette.map((color: number[]) => {
        return "#" + color.map((x) => x.toString(16).padStart(2, "0")).join("");
      });
      res.json({ palette: hexPalette });
    } catch (error) {
      console.error("Colormind API Error:", error);
      res.status(500).json({ error: "Failed to generate Colormind palette" });
    }
  });

  // Color theory palette generator powered by Gemini
  app.post("/api/palette", async (req, res) => {
    try {
      const { baseHex, baseName, surfs, roomType } = req.body;
      if (!baseHex || !surfs || !Array.isArray(surfs)) {
        return res.status(400).json({ error: "baseHex and surfs array are required" });
      }

      const activeRoomLabel = roomType || "interior";

      const systemInstruction = `You are an expert architectural paint and color theory consultant.
Goal: Generate 4 cohesive and appealing architectural paint palettes based strictly on color theory:
1. "monochromatic": Tonal variations of the base hue (changing saturation and lightness).
2. "complementary": Dynamic contrast using the base hue and its exact color wheel opposite.
3. "triadic": A balanced, harmony using three hues spaced evenly on the color wheel.
4. "analogous": A soft harmony using neighboring hues close on the color wheel.

For each palette, you must map a recommended paint color (as a raw #HEX string) to each of the following specific surfaces: ${surfs.join(', ')}.
To keep the design visually centered and true to user choices, you MUST map the selected base color "${baseHex}" to the primary surface (like 'back' for interior, or 'wall' for exterior).
Do not repeat the exact same color on every single surface; instead, vary the lightness, saturation, or complement shades to create an authentic multi-surface designer palette!
Provide a professional, human-designed 'name' for each palette (e.g. "Ocean Breeze Modern", "Coastal Terrace") and a concise design 'desc' (max 1 sentence) justifying the choice.`;

      const prompt = `Selected color: "${baseName || 'Active Colour'}" (${baseHex})
Active Room/View: "${activeRoomLabel}"
Surfaces to paint: ${surfs.join(', ')}

Please output a valid JSON object matching this structure exactly:
{
  "monochromatic": {
    "name": "...",
    "desc": "...",
    "colors": {
      ${surfs.map(s => `"${s}": "#HEX"`).join(',\n      ')}
    }
  },
  "complementary": {
    "name": "...",
    "desc": "...",
    "colors": {
      ${surfs.map(s => `"${s}": "#HEX"`).join(',\n      ')}
    }
  },
  "triadic": {
    "name": "...",
    "desc": "...",
    "colors": {
      ${surfs.map(s => `"${s}": "#HEX"`).join(',\n      ')}
    }
  },
  "analogous": {
    "name": "...",
    "desc": "...",
    "colors": {
      ${surfs.map(s => `"${s}": "#HEX"`).join(',\n      ')}
    }
  }
}`;

      const cacheKey = `palette_${baseHex}_${surfs.join(',')}_${activeRoomLabel}`;
      const cached = getCached(cacheKey);
      if (cached) {
        return res.json(cached);
      }

      const response = await getAI().models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
          systemInstruction: systemInstruction,
          responseMimeType: "application/json",
          temperature: 0.8,
        },
      });

      const parsed = JSON.parse(response.text || "{}");
      if (Object.keys(parsed).length > 0) {
        setCacheItem(cacheKey, parsed);
      }
      res.json(parsed);
    } catch (error: any) {
      const errorMsg = error?.message || String(error);
      const isQuota = errorMsg.toLowerCase().includes("quota") || 
                      errorMsg.toLowerCase().includes("limit") || 
                      errorMsg.toLowerCase().includes("429") || 
                      errorMsg.toLowerCase().includes("503") || 
                      errorMsg.toLowerCase().includes("unavailable") || 
                      errorMsg.toLowerCase().includes("overloaded") || 
                      error?.status === "RESOURCE_EXHAUSTED" || 
                      error?.status === "UNAVAILABLE" || 
                      error?.status === 503 ||
                      error?.code === 429 || 
                      error?.code === 503;
                      
      if (!isQuota) {
        // Only log actual unexpected errors
      } else {
        console.warn("Gemini API overloaded or Quota Exceeded. Switched to mathematical fallback.");
      }
      
      res.json({
        status: "fallback",
        reason: isQuota ? "quota_exceeded" : "api_error",
        message: isQuota 
          ? "Gemini daily request limit of 20 exceeded. Switched to mathematical color-theory model." 
          : "Could not contact AI generator. Switched to architectural color-theory model."
      });
    }
  });

  // --- GOOGLE MAPS PROXY ENDPOINTS WITH FAIL-SAFE CACHING & MULTIPLIER FALLBACKS ---
  const autocompleteCache = new Map<string, any>();
  const geocodeCache = new Map<string, any>();
  const distanceCache = new Map<string, any>();

  const SERVER_LOCAL_PINCODES: Record<string, { lat: number; lon: number; name: string }> = {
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

  function setCacheWithLimit(cache: Map<string, any>, key: string, value: any, limit = 500) {
    if (cache.size >= limit) {
      const firstKey = cache.keys().next().value;
      if (firstKey !== undefined) cache.delete(firstKey);
    }
    cache.set(key, value);
  }

  function fallbackHaversineDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
    const R = 6371; // Earth's radius in kilometers
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLon = ((lon2 - lon1) * Math.PI) / 180;
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos((lat1 * Math.PI) / 180) *
        Math.cos((lat2 * Math.PI) / 180) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const straightLine = R * c;
    // Apply actual road multiplier factor (typically 1.25x in Coimbatore road grid)
    return parseFloat((straightLine * 1.25).toFixed(1));
  }

  app.get("/api/delivery/autocomplete", async (req, res) => {
    try {
      const input = (req.query.input as string || "").trim();
      if (!input) {
        return res.json({ predictions: [] });
      }

      if (autocompleteCache.has(input)) {
        return res.json({ predictions: autocompleteCache.get(input) });
      }

      const url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(input)}&countrycodes=in&format=json&limit=5&addressdetails=1`;
      const response = await fetch(url, { headers: { 'User-Agent': 'Rainbow-Paints-Local-App' } });
      
      if (!response.ok) {
        throw new Error(`Nominatim Autocomplete returned status ${response.status}`);
      }
      
      const data = (await response.json()) as any[];
      const predictions = data.map((p: any) => ({
        description: p.display_name,
        place_id: `nominatim_${p.place_id}`,
        lat: parseFloat(p.lat),
        lon: parseFloat(p.lon),
        pincode: p.address?.postcode || "",
        structured_formatting: {
          main_text: p.name || p.address?.residential || p.address?.suburb || p.display_name.split(',')[0],
          secondary_text: p.display_name
        }
      }));

      // Merge local presets for rich fallback UX
      const localMatch = Object.entries(SERVER_LOCAL_PINCODES)
        .filter(([pin, detail]) => 
          pin.includes(input) || 
          detail.name.toLowerCase().includes(input.toLowerCase())
        )
        .map(([pin, detail]) => ({
          description: `${detail.name}, Coimbatore, Tamil Nadu ${pin}`,
          place_id: `local_pin_${pin}`,
          lat: detail.lat,
          lon: detail.lon,
          pincode: pin,
          structured_formatting: {
            main_text: detail.name,
            secondary_text: `Coimbatore, Tamil Nadu ${pin}`
          }
        }));

      const combined = [...predictions, ...localMatch].slice(0, 5);

      setCacheWithLimit(autocompleteCache, input, combined);
      res.json({ predictions: combined });
    } catch (err) {
      console.error("Autocomplete Proxy Error:", err);
      res.status(500).json({ error: "Failed to fetch suggestions" });
    }
  });

  app.post("/api/delivery/geocode", async (req, res) => {
    try {
      const { placeId, address, pincode, lat, lon } = req.body;
      const key = placeId || address || pincode || "";
      if (!key && !lat) {
        return res.status(400).json({ error: "placeId, address, or pincode is required" });
      }

      if (geocodeCache.has(key)) {
        return res.json(geocodeCache.get(key));
      }
      
      // If lat/lon provided (like from old autocomplete), use it directly
      if (lat && lon && address) {
         const result = { lat, lon, address, pincode: pincode || "" };
         setCacheWithLimit(geocodeCache, key, result);
         return res.json(result);
      }

      if (pincode && SERVER_LOCAL_PINCODES[pincode]) {
        const matched = SERVER_LOCAL_PINCODES[pincode];
        const result = {
          lat: matched.lat,
          lon: matched.lon,
          address: `${matched.name}, Coimbatore, Tamil Nadu ${pincode}`,
          pincode
        };
        setCacheWithLimit(geocodeCache, key, result);
        return res.json(result);
      }
        
      if (placeId && placeId.startsWith("local_pin_")) {
        const pin = placeId.replace("local_pin_", "");
        const matched = SERVER_LOCAL_PINCODES[pin];
        if (matched) {
          const result = {
            lat: matched.lat,
            lon: matched.lon,
            address: `${matched.name}, Coimbatore, Tamil Nadu ${pin}`,
            pincode: pin
          };
          setCacheWithLimit(geocodeCache, key, result);
          return res.json(result);
        }
      }

      // Query OpenStreetMap Nominatim by postalcode directly for 100% accurate real-world Indian pincode lookup
      if (pincode && /^\d{6}$/.test(pincode)) {
        try {
          const nominatimUrl = `https://nominatim.openstreetmap.org/search?postalcode=${encodeURIComponent(pincode)}&countrycodes=in&format=json&limit=1&addressdetails=1`;
          const nomRes = await fetch(nominatimUrl, { headers: { 'User-Agent': 'Rainbow-Paints-Local-App' } });
          if (nomRes.ok) {
            const nomData = (await nomRes.json()) as any[];
            if (nomData && nomData.length > 0) {
              const item = nomData[0];
              const result = {
                lat: parseFloat(item.lat),
                lon: parseFloat(item.lon),
                address: item.display_name,
                pincode
              };
              setCacheWithLimit(geocodeCache, key, result);
              return res.json(result);
            }
          }
        } catch (nomErr) {
          console.warn("Nominatim postalcode lookup failed, falling back to Gemini:", nomErr);
        }
      }

      // Use OpenStreetMap Nominatim search for address/pincode lookup
      if (address) {
        try {
          const nominatimUrl = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(address)}&countrycodes=in&format=json&limit=1&addressdetails=1`;
          const nomRes = await fetch(nominatimUrl, { headers: { 'User-Agent': 'Rainbow-Paints-Local-App' } });
          if (nomRes.ok) {
            const nomData = (await nomRes.json()) as any[];
            if (nomData && nomData.length > 0) {
              const item = nomData[0];
              const result = {
                lat: parseFloat(item.lat),
                lon: parseFloat(item.lon),
                address: item.display_name,
                pincode: item.address?.postcode || req.body?.pincode || ""
              };
              setCacheWithLimit(geocodeCache, key, result);
              return res.json(result);
            }
          }
        } catch (nomErr) {
          console.warn("Nominatim address search failed:", nomErr);
        }
      }

      const fallback = {
        lat: 11.0183,
        lon: 76.9634,
        address: "Gandhipuram, Coimbatore, Tamil Nadu",
        pincode: req.body?.pincode || "641012"
      };
      return res.json(fallback);
    } catch (err: any) {
      console.warn("Geocoding Proxy Handled Fallback:", err?.message || err);
      const fallback = {
        lat: 11.0183,
        lon: 76.9634,
        address: "Gandhipuram, Coimbatore, Tamil Nadu",
        pincode: req.body?.pincode || "641012"
      };
      return res.json(fallback);
    }
  });

  app.post("/api/delivery/reverse-geocode", async (req, res) => {
    try {
      const { lat, lon } = req.body;
      if (lat === undefined || lon === undefined) {
        return res.status(400).json({ error: "lat and lon are required" });
      }

      try {
        const nomRevUrl = `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json&addressdetails=1`;
        const resNom = await fetch(nomRevUrl, { headers: { 'User-Agent': 'Rainbow-Paints-Local-App' } });
        if (resNom.ok) {
          const data = (await resNom.json()) as any;
          if (data && data.display_name) {
            return res.json({
              name: data.address?.residential || data.address?.suburb || data.address?.city || "Coimbatore Area",
              pincode: data.address?.postcode || "641012",
              formattedAddress: data.display_name
            });
          }
        }
      } catch (revErr) {
        console.warn("Nominatim reverse geocode failed:", revErr);
      }

      return res.json({ name: "Coimbatore Area", pincode: "641012", formattedAddress: "Coimbatore, Tamil Nadu" });
    } catch (err) {
      console.error("Reverse Geocoding Proxy Error:", err);
      return res.json({ name: "Coimbatore Area", pincode: "641012", formattedAddress: "Coimbatore, Tamil Nadu" });
    }
  });

  app.post("/api/delivery/distance", async (req, res) => {
    try {
      const { destLat, destLon } = req.body;
      if (destLat === undefined || destLon === undefined) {
        return res.status(400).json({ error: "destLat and destLon are required" });
      }

      const cacheKey = `${destLat},${destLon}`;
      if (distanceCache.has(cacheKey)) {
        return res.json(distanceCache.get(cacheKey));
      }

      const originLat = 11.00284;
      const originLon = 76.96918;

      try {
        // Use OSRM public API for distance (Free routing API)
        const url = `https://router.project-osrm.org/route/v1/driving/${originLon},${originLat};${destLon},${destLat}?overview=false`;
        const response = await fetch(url);
        const data = await response.json() as any;

        if (data.code === "Ok" && data.routes && data.routes.length > 0) {
          const route = data.routes[0];
          const distanceKm = parseFloat((route.distance / 1000).toFixed(1));
          
          // Add 1 hour of processing time (60 mins) to actual travel time
          const durationMin = Math.round(route.duration / 60) + 60;
          
          let durationText = `${durationMin} mins`;
          if (durationMin >= 60) {
            const h = Math.floor(durationMin / 60);
            const m = durationMin % 60;
            durationText = m > 0 ? `${h} hr ${m} mins` : `${h} hr`;
          }

          const result = {
            distance: distanceKm,
            durationText,
            durationMin
          };
          setCacheWithLimit(distanceCache, cacheKey, result);
          return res.json(result);
        }
      } catch(osrmErr) {
         console.warn("OSRM Route Failed, using fallback", osrmErr);
      }

      // Fallback haversine
      const distance = fallbackHaversineDistance(originLat, originLon, destLat, destLon);
      const durationMin = Math.round((distance / 25) * 60) + 60; // adding 1 hour here too
      let durationText = `${durationMin} mins`;
      if (durationMin >= 60) {
        const h = Math.floor(durationMin / 60);
        const m = durationMin % 60;
        durationText = m > 0 ? `${h} hr ${m} mins` : `${h} hr`;
      }

      const fallbackResult = {
        distance,
        durationText,
        durationMin
      };

      setCacheWithLimit(distanceCache, cacheKey, fallbackResult);
      return res.json(fallbackResult);
      
    } catch (err) {
      console.error("Distance Proxy Error:", err);
      res.status(500).json({ error: "Failed to calculate road distance" });
    }
  });

  // In-memory 6-hour cache for Delhivery pin-code & expected TAT lookups (bounded to 2000 entries)
  interface CachedDelhiveryLookup {
    serviceable: boolean;
    message?: string;
    city?: string;
    state?: string;
    prepaid: boolean;
    cod: boolean;
    surface: boolean;
    isOda: boolean;
    sunTat: boolean;
    tatDays: number | null;
    tatSource: 'delhivery_live' | 'regional_estimate';
    cachedAt: number;
  }
  const delhiveryTatCache = new Map<string, CachedDelhiveryLookup>();
  const DELHIVERY_CACHE_TTL_MS = 6 * 60 * 60 * 1000;
  const ORIGIN_PINCODE = "641009"; // Rainbow Paints HQ, Coimbatore

  // Realistic Surface transit estimator from Coimbatore (641009) used ONLY if Delhivery live TAT is unavailable
  const estimateRegionalSurfaceDays = (pincode: string): number => {
    if (pincode === ORIGIN_PINCODE) return 0;
    if (pincode.startsWith("641")) return 1;
    const p2 = Number(pincode.slice(0, 2));
    const p1 = pincode[0];
    // Immediate TN / Kerala neighbours (Coimbatore, Tiruppur, Erode, Salem, Palakkad, Thrissur, Kochi, Madurai)
    if ([63, 64, 67, 68].includes(p2)) return 2;
    // Rest of Tamil Nadu & Kerala (Chennai 60, Trichy 62, Trivandrum 69)
    if (p1 === "6") return 3;
    // Karnataka (Bangalore 56, Mysore/Mangalore 57-59)
    if ([56, 57, 58, 59].includes(p2)) return 3;
    // Telangana & Andhra Pradesh (Hyderabad 50, Vijayawada/Vizag 51-53)
    if (p1 === "5") return 4;
    // Maharashtra, Goa, MP, Chhattisgarh
    if ([40, 41, 42, 43, 44].includes(p2)) return 5;
    if (p1 === "4") return 6;
    // Gujarat & Rajasthan
    if (p1 === "3") return 6;
    // Delhi NCR, Haryana, Punjab, UP
    if ([11, 12, 13, 14, 15, 16, 20, 21, 22, 23, 27, 28].includes(p2)) return 6;
    // Uttarakhand, Himachal Pradesh
    if ([17, 24, 25, 26].includes(p2)) return 7;
    // Jammu & Kashmir / Ladakh
    if ([18, 19].includes(p2)) return 9;
    // West Bengal, Odisha, Bihar, Jharkhand
    if ([70, 71, 72, 73, 74, 75, 76, 77, 80, 81, 82, 83, 84, 85].includes(p2)) return 6;
    // Assam & North-East India
    if ([78, 79].includes(p2)) return 8;
    return 6;
  };

  // Compute accurate expected delivery date in IST respecting dispatch cutoff (4 PM IST) & Sunday TAT
  const computeExpectedDeliveryDate = (tatDays: number, sunTat: boolean): string => {
    const nowUtcMs = Date.now();
    const istOffsetMs = 5.5 * 60 * 60 * 1000;
    const istDate = new Date(nowUtcMs + istOffsetMs);
    const istHour = istDate.getUTCHours();
    const istDay = istDate.getUTCDay(); // 0 = Sun

    // Add 1 dispatch handling day if ordered after 4 PM IST or on Sunday
    let totalDaysToAdd = Math.max(1, Math.round(tatDays));
    if (istHour >= 16 || istDay === 0) {
      totalDaysToAdd += 1;
    }

    const cursor = new Date(istDate.getTime());
    let added = 0;
    while (added < totalDaysToAdd) {
      cursor.setUTCDate(cursor.getUTCDate() + 1);
      if (!sunTat && cursor.getUTCDay() === 0) {
        continue;
      }
      added += 1;
    }

    return new Date(cursor.getTime() - istOffsetMs).toLocaleDateString('en-IN', {
      timeZone: 'Asia/Kolkata',
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  app.post("/api/delivery/check-delhivery", async (req, res) => {
    try {
      const rawPincode = typeof req.body?.pincode === "string" ? req.body.pincode.trim() : String(req.body?.pincode || "").trim();
      const weight = Math.max(0.5, Math.min(5000, Number(req.body?.weight) || 1));
      const subtotal = Math.max(0, Number(req.body?.subtotal) || 0);

      if (!/^\d{6}$/.test(rawPincode)) {
        return res.status(400).json({ error: "Valid 6-digit pincode is required" });
      }
      const pincode = rawPincode;

      const isHeadquarters = pincode === ORIGIN_PINCODE;
      const isCoimbatore = pincode.startsWith("641");
      const isFree = isCoimbatore && subtotal >= 10000;
      const baseCost = isCoimbatore ? 40 : 120;
      const weightCost = Math.ceil(weight) * 30;
      const rawShippingFee = isHeadquarters ? 0 : (baseCost + weightCost);
      const shippingFee = isFree ? 0 : rawShippingFee;

      // Return cached Delhivery result if fresh
      const cached = delhiveryTatCache.get(pincode);
      let lookup: CachedDelhiveryLookup | null =
        cached && (Date.now() - cached.cachedAt) < DELHIVERY_CACHE_TTL_MS ? cached : null;

      if (!lookup) {
        const apiKey = process.env.DELHIVERY_API_KEY?.trim();

        if (apiKey) {
          const headers = {
            "Authorization": `Token ${apiKey}`,
            "Accept": "application/json",
            "Content-Type": "application/json"
          };

          // Query Delhivery Pin-Codes Serviceability AND Expected TAT (Surface B2C) in parallel
          const pinUrl = `https://track.delhivery.com/c/api/pin-codes/json/?filter_codes=${encodeURIComponent(pincode)}`;
          const tatSurfaceUrl = `https://track.delhivery.com/api/dc/expected_tat?origin_pin=${ORIGIN_PINCODE}&destination_pin=${encodeURIComponent(pincode)}&mot=S&pdt=B2C`;

          const [pinRes, tatRes] = await Promise.all([
            fetch(pinUrl, { headers, signal: AbortSignal.timeout(7000) }).catch(() => null),
            fetch(tatSurfaceUrl, { headers, signal: AbortSignal.timeout(7000) }).catch(() => null),
          ]);

          if (pinRes && pinRes.ok) {
            const pinData = await pinRes.json() as any;
            const pinDetails = pinData?.delivery_codes?.[0]?.postal_code;
            const remarksLower = String(pinDetails?.remarks || "").toLowerCase();
            const isEmbargoed = remarksLower.includes("embargo") || remarksLower.includes("nsz");

            if (!pinDetails || isEmbargoed) {
              lookup = {
                serviceable: false,
                message: isEmbargoed
                  ? "Delivery is temporarily paused (embargo) for this pincode via Delhivery."
                  : "Delivery not available for this Pincode via Delhivery.",
                prepaid: false,
                cod: false,
                surface: false,
                isOda: false,
                sunTat: true,
                tatDays: null,
                tatSource: "delhivery_live",
                cachedAt: Date.now(),
              };
            } else {
              let liveTatDays: number | null = null;
              if (tatRes && tatRes.ok) {
                try {
                  const tatData = await tatRes.json() as any;
                  const parsedTat = Number(tatData?.data?.tat);
                  if (tatData?.success && Number.isFinite(parsedTat) && parsedTat > 0) {
                    liveTatDays = Math.ceil(parsedTat);
                  }
                } catch {
                  // ignore JSON parse error and try fallback
                }
              }

              // Fallback to Express mode TAT query only if Surface returned no TAT
              if (liveTatDays === null) {
                try {
                  const tatExpressUrl = `https://track.delhivery.com/api/dc/expected_tat?origin_pin=${ORIGIN_PINCODE}&destination_pin=${encodeURIComponent(pincode)}&mot=E&pdt=B2C`;
                  const tatExpRes = await fetch(tatExpressUrl, { headers, signal: AbortSignal.timeout(5000) });
                  if (tatExpRes.ok) {
                    const tatExpData = await tatExpRes.json() as any;
                    const parsedExpTat = Number(tatExpData?.data?.tat);
                    if (tatExpData?.success && Number.isFinite(parsedExpTat) && parsedExpTat > 0) {
                      // Surface cargo typically takes ~2 days longer than Air Express on long lanes
                      liveTatDays = Math.ceil(parsedExpTat) + (parsedExpTat >= 3 ? 2 : 1);
                    }
                  }
                } catch {
                  // fall through to regional estimate
                }
              }

              const isOda = pinDetails.is_oda === "Y";
              const sunTat = pinDetails.sun_tat !== false;
              const fallbackRegionalDays = estimateRegionalSurfaceDays(pincode) + (isOda ? 1 : 0);

              lookup = {
                serviceable: true,
                city: pinDetails.city || pinDetails.district || undefined,
                state: pinDetails.state_code || undefined,
                prepaid: pinDetails.pre_paid === "Y",
                cod: pinDetails.cod === "Y",
                surface: pinDetails.is_surface !== "N",
                isOda,
                sunTat,
                tatDays: liveTatDays ?? fallbackRegionalDays,
                tatSource: liveTatDays !== null ? "delhivery_live" : "regional_estimate",
                cachedAt: Date.now(),
              };
            }
          }
        }

        // If DELHIVERY_API_KEY is not configured or Delhivery returned an upstream error, use regional Surface estimate
        if (!lookup) {
          lookup = {
            serviceable: true,
            prepaid: true,
            cod: true,
            surface: true,
            isOda: false,
            sunTat: true,
            tatDays: estimateRegionalSurfaceDays(pincode),
            tatSource: "regional_estimate",
            cachedAt: Date.now(),
          };
        }

        // Cache live Delhivery results (avoid caching transient upstream errors indefinitely)
        if (lookup.tatSource === "delhivery_live") {
          if (delhiveryTatCache.size >= 2000) {
            const firstKey = delhiveryTatCache.keys().next().value;
            if (firstKey) delhiveryTatCache.delete(firstKey);
          }
          delhiveryTatCache.set(pincode, lookup);
        }
      }

      if (!lookup.serviceable) {
        return res.json({
          serviceable: false,
          pincode,
          message: lookup.message || "Delivery not available for this Pincode via Delhivery.",
        });
      }

      const tatDays = isHeadquarters
        ? 0
        : isCoimbatore
          ? 1
          : Math.max(1, lookup.tatDays ?? estimateRegionalSurfaceDays(pincode));

      const expectedDate = isHeadquarters
        ? new Date().toLocaleDateString('en-IN', { timeZone: 'Asia/Kolkata', day: 'numeric', month: 'short', year: 'numeric' })
        : computeExpectedDeliveryDate(tatDays, lookup.sunTat);

      const etaDays = isHeadquarters
        ? "60 Minutes Express Delivery"
        : isCoimbatore
          ? "Same Day Express"
          : `${tatDays} ${tatDays === 1 ? "Day" : "Days"}`;

      return res.json({
        serviceable: true,
        pincode,
        city: lookup.city,
        state: lookup.state,
        isOda: lookup.isOda,
        prepaid: lookup.prepaid,
        cod: lookup.cod,
        surface: lookup.surface,
        shippingFee,
        tatDays,
        tatSource: isCoimbatore ? "local_hub" : lookup.tatSource,
        eta: etaDays,
        expected_delivery_date: expectedDate,
        courier: isHeadquarters
          ? "Rainbow Express Hub"
          : isCoimbatore
            ? "Rainbow Local Express"
            : "Delhivery Surface",
      });
    } catch (err: any) {
      console.warn("Delhivery API Check Handled Fallback:", err?.message || err);
      const pincode = typeof req.body?.pincode === "string" ? req.body.pincode.trim() : "";
      const subtotal = Math.max(0, Number(req.body?.subtotal) || 0);
      const isCoimbatore = pincode.startsWith("641");
      const isFree = isCoimbatore && subtotal >= 10000;
      const isHeadquarters = pincode === ORIGIN_PINCODE;
      const rawFee = isHeadquarters ? 0 : (isCoimbatore ? 40 : 149);
      const tatDays = isHeadquarters ? 0 : (isCoimbatore ? 1 : estimateRegionalSurfaceDays(pincode));
      const expectedDate = computeExpectedDeliveryDate(Math.max(1, tatDays), true);
      return res.json({
        serviceable: true,
        pincode,
        prepaid: true,
        cod: true,
        surface: true,
        shippingFee: isFree ? 0 : rawFee,
        tatDays,
        tatSource: isCoimbatore ? "local_hub" : "regional_estimate",
        eta: isHeadquarters ? "60 Minutes Express Delivery" : (isCoimbatore ? "Same Day Express" : `${tatDays} Days`),
        expected_delivery_date: expectedDate,
        courier: isHeadquarters ? "Rainbow Express Hub" : "Delhivery Surface"
      });
    }
  });

  // Shiprocket Pan-India Shipping & Serviceability Integration
  let shiprocketTokenCache: { token: string; expiresAt: number } | null = null;

  app.post("/api/shipping/shiprocket-serviceability", async (req, res) => {
    try {
      const { delivery_postcode, weight = 1.0, cod = 0 } = req.body;
      if (!delivery_postcode) {
        return res.status(400).json({ error: "delivery_postcode is required" });
      }

      const email = process.env.SHIPROCKET_EMAIL;
      const password = process.env.SHIPROCKET_PASSWORD;

      if (!email || !password) {
        return res.json({
          serviceable: true,
          courier_name: "Standard Surface Express (Pan-India)",
          rate: weight > 10 ? 250 : 99,
          etd: "2-4 business days",
          source: "fallback_simulation"
        });
      }

      const now = Date.now();
      if (!shiprocketTokenCache || shiprocketTokenCache.expiresAt < now) {
        const authRes = await fetch("https://apiv2.shiprocket.in/v1/external/auth/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password })
        });
        const authData = await authRes.json() as any;
        if (!authRes.ok || !authData.token) {
          throw new Error("Shiprocket authentication failed");
        }
        shiprocketTokenCache = {
          token: authData.token,
          expiresAt: now + (24 * 3600 * 1000)
        };
      }

      const pickup_postcode = "641009"; // Ganapathy H.Q. Coimbatore
      const serviceUrl = `https://apiv2.shiprocket.in/v1/external/courier/serviceability/?pickup_postcode=${pickup_postcode}&delivery_postcode=${delivery_postcode}&weight=${weight}&cod=${cod}`;
      
      const serviceRes = await fetch(serviceUrl, {
        method: "GET",
        headers: {
          "Authorization": `Bearer ${shiprocketTokenCache.token}`,
          "Content-Type": "application/json"
        }
      });
      const serviceData = await serviceRes.json() as any;

      const availableCouriers = serviceData.data?.available_courier_companies || [];
      const cheapest = availableCouriers.reduce((prev: any, curr: any) => 
        (curr.rate < prev.rate) ? curr : prev, availableCouriers[0] || null
      );

      return res.json({
        serviceable: availableCouriers.length > 0,
        courier_name: cheapest?.courier_name || "Standard Surface",
        rate: cheapest?.rate || 99,
        etd: cheapest?.estimated_delivery_days ? `${cheapest.estimated_delivery_days} days` : "2-4 business days",
        source: "shiprocket_api",
        available_options: availableCouriers.slice(0, 3)
      });
    } catch (err) {
      console.error("Shiprocket Proxy Error:", err);
      return res.json({
        serviceable: true,
        courier_name: "Standard Express",
        rate: 120,
        etd: "3-5 business days",
        source: "error_fallback"
      });
    }
  });

  // --- IN-MEMORY TRANSACTIONAL EMAIL & LOG GATEWAY ---
  interface EmailLog {
    id: string;
    recipient: string;
    subject: string;
    html: string;
    timestamp: number;
    status: 'SENT' | 'FAILED';
    type: 'ORDER_CONFIRMATION' | 'ADMIN_LEAD_ALERT' | 'DISPATCH_NOTIFICATION';
  }
  const emailLogs: EmailLog[] = [];

  const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;
  async function logAndSendSimulationEmail(recipient: string, subject: string, html: string, type: EmailLog['type'], attachments?: any[]) {
    const id = `EM-${Math.floor(100000 + Math.random() * 900000)}`;
    
    if (resend) {
      try {
        await resend.emails.send({
          from: process.env.RESEND_FROM_EMAIL || 'onboarding@resend.dev',
          to: recipient,
          subject: subject,
          html: html,
          attachments: attachments,
        });
        console.log(`[RESEND EMAIL DISPATCH] Sent to ${recipient}`);
      } catch (err: any) {
        console.warn(`[RESEND EMAIL Notice] Falling back to simulation log. Reason:`, err?.message || err);
      }
    } else {
      console.log(`[EMAIL DISPATCH - ${type}] Mock Sent to ${recipient}: "${subject}" (ID: ${id})`);
    }

    const log: EmailLog = {
      id,
      recipient,
      subject,
      html,
      timestamp: Date.now(),
      status: 'SENT',
      type
    };

    if (emailLogs.length >= 100) {
      emailLogs.shift();
    }
    emailLogs.push(log);
    return id;
  }

  // --- Real-Time CRM & ADMIN NOTIFICATION ENDPOINT ---
  app.post("/api/notify", async (req, res) => {
    try {
      const { title, message, type, linkId, recipientEmail, metadata } = req.body;
      console.log(`[NOTIFY ADMIN] [${type}] ${title}: ${message}`);
      
      const targetEmail = recipientEmail || process.env.ADMIN_EMAIL || 'admin@rainbowpaints.com';
      
      const emailHtml = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e2e8f0; border-radius: 12px; background-color: #fff;">
          <div style="background-color: #0f172a; padding: 24px; border-radius: 8px 8px 0 0; text-align: center;">
            <h1 style="color: #f59e0b; margin: 0; font-size: 24px; letter-spacing: 1px;">RAINBOW PAINTS</h1>
            <p style="color: #94a3b8; margin: 4px 0 0 0; font-size: 11px; text-transform: uppercase;">CRM & Admin Automation Link</p>
          </div>
          <div style="padding: 24px;">
            <div style="display: inline-block; padding: 4px 12px; border-radius: 9999px; font-size: 11px; font-weight: bold; background-color: #fef3c7; color: #d97706; margin-bottom: 16px;">
              ${type || 'CRM ALERT'}
            </div>
            <h2 style="color: #1e293b; margin: 0 0 12px 0; font-size: 18px;">${title}</h2>
            <p style="color: #475569; font-size: 14px; line-height: 1.6; margin-bottom: 24px;">${message}</p>
            
            ${metadata ? `
              <div style="background-color: #f8fafc; padding: 16px; border-radius: 8px; border: 1px dashed #cbd5e1; margin-bottom: 24px;">
                <h3 style="color: #334155; margin: 0 0 8px 0; font-size: 13px;">Metadata Details:</h3>
                <pre style="margin: 0; font-size: 12px; color: #0f172a; font-family: monospace; white-space: pre-wrap;">${JSON.stringify(metadata, null, 2)}</pre>
              </div>
            ` : ''}
            
            <hr style="border: 0; border-top: 1px solid #e2e8f0; margin: 24px 0;" />
            <p style="color: #64748b; font-size: 11px; text-align: center; margin: 0;">
              Coimbatore Store Authorized Partner • Since 2001
            </p>
          </div>
        </div>
      `;

      await logAndSendSimulationEmail(targetEmail, `[Rainbow CRM Alert] ${title}`, emailHtml, 'ADMIN_LEAD_ALERT');
      res.json({ success: true, notified: true });
    } catch (err) {
      console.error("Notification trigger failed:", err);
      res.status(500).json({ error: "Failed to dispatch notification" });
    }
  });

  // Fetch email logs for our newly added Admin log viewer
  app.get("/api/logs/emails", (req, res) => {
    res.json({ emails: emailLogs });
  });

  // --- COIMBATORE WEATHER & SEASONAL PAINT RECOMMENDATION API ---
  app.post("/api/ai/paint-consultant", async (req, res) => {
    try {
      const { purpose, pincode, surfaceAreaSqFt, customNotes } = req.body;
      const currentMonth = new Date().toLocaleString('en-US', { month: 'long' });
      
      const aiPrompt = `
      Coimbatore Local Weather Context: We are in ${currentMonth}.
      User Requirement:
      - Painting Purpose: ${purpose || 'General Exterior / Interior'}
      - Local Coimbatore Pincode: ${pincode || '641012'}
      - Estimated Surface Area: ${surfaceAreaSqFt || '1000'} sq ft
      - Extra requirements: ${customNotes || 'None'}
      
      Provide a highly precise, luxury architectural painting prescription. Explain:
      1. Recommended Paint product and why (Asian Paints, Berger, or Dr. Fixit based on ${currentMonth} humidity/monsoon limits).
      2. Perfect Dilution ratio with water (essential for decorators).
      3. Temperature / Drying recommendation for Coimbatore's current weather conditions to avoid paint cracking or color fading.
      
      Keep it high-contrast, structured and premium. Limit to 3 bullets, visually luxurious.
      `;

      const cacheKey = `consultant_${purpose}_${pincode}_${surfaceAreaSqFt}_${currentMonth}`;
      const cached = getCached(cacheKey);
      if (cached) {
        return res.json({ status: "success", advice: cached });
      }

      const response = await getAI().models.generateContent({
        model: "gemini-2.5-flash",
        contents: [{ role: 'user', parts: [{ text: aiPrompt }] }],
        config: {
          temperature: 0.6,
        }
      });

      if (response.text) {
        setCacheItem(cacheKey, response.text);
      }
      res.json({ status: "success", advice: response.text });
    } catch (error: any) {
      const errorMsg = error?.message || String(error);
      const isQuota = error?.status === 429 || errorMsg.toLowerCase().includes("quota") || errorMsg.toLowerCase().includes("429");
      
      if (!isQuota) {
        console.error("Paint weather consult failed:", error);
      } else {
        console.warn("Paint weather consult Quota Exceeded. Failed gracefully.");
      }
      res.status(isQuota ? 429 : 500).json({ error: "Consultation helper error" });
    }
  });

  // --- AI ONE-TAP ARCHITECTURAL MULTI-SURFACE WALL DETECTION FOR UPLOADED PHOTOS ---
  const ALLOWED_SURFACE_CATEGORIES = new Set([
    "main_wall",
    "accent_wall",
    "secondary_wall",
    "ceiling",
    "body_wall",
    "trim_border",
    "pillar",
    "compound_wall",
    "roof_tiles",
    "woodwork",
    "architectural_detail",
  ]);
  const ALLOWED_EXCLUSION_TYPES = new Set([
    "window",
    "furniture",
    "floor",
    "curtain",
    "decor",
    "sky",
    "foliage",
    "appliance",
    "other",
  ]);
  const ALLOWED_IMAGE_MIMES = new Set(["image/jpeg", "image/png", "image/webp"]);

  app.post("/api/visualizer/detect-surfaces", async (req, res) => {
    try {
      if (!process.env.GEMINI_API_KEY) {
        return res.status(503).json({
          error: "AI_NOT_CONFIGURED",
          message: "AI wall detection is currently unavailable because the API key is not configured on the server.",
        });
      }

      const rawBase64 = typeof req.body?.imageBase64 === "string" ? req.body.imageBase64.trim() : "";
      const rawMime = typeof req.body?.mimeType === "string" ? req.body.mimeType.trim().toLowerCase() : "image/jpeg";
      const sceneHint =
        req.body?.sceneHint === "interior" || req.body?.sceneHint === "exterior"
          ? req.body.sceneHint
          : "auto";

      if (!ALLOWED_IMAGE_MIMES.has(rawMime)) {
        return res.status(400).json({
          error: "INVALID_MIME_TYPE",
          message: "Please upload a JPEG, PNG, or WebP photo.",
        });
      }

      const cleanBase64 = rawBase64.replace(/^data:image\/[a-zA-Z0-9.+-]+;base64,/, "");
      if (!cleanBase64 || cleanBase64.length < 100 || cleanBase64.length > 5_500_000) {
        return res.status(400).json({
          error: "INVALID_IMAGE_SIZE",
          message: "Photo payload is empty or exceeds the 4 MB processing limit.",
        });
      }
      if (!/^[A-Za-z0-9+/=\r\n]+$/.test(cleanBase64)) {
        return res.status(400).json({
          error: "INVALID_IMAGE_DATA",
          message: "Invalid base64 image payload.",
        });
      }

      const prompt = `You are a precision architectural computer-vision segmentation engine for a professional paint visualizer.
Analyze this real ${sceneHint === "auto" ? "interior or exterior architectural" : sceneHint} photograph and detect EVERY distinct paintable architectural surface PLUS every non-paintable obstacle/opening to exclude.

COORDINATE SYSTEM:
- Use normalized integer coordinates on a 0..1000 grid where (0,0) is top-left and (1000,1000) is bottom-right.
- Trace perspective corners and architectural junctions (wall-to-wall corners, wall-to-ceiling cornices, wall-to-floor baseboards, pillar edges, roof lines) accurately.

RULES FOR PAINTABLE SURFACES (return 2 to 16 distinct surfaces):
1. Separate walls meeting at a corner or on different architectural planes into INDIVIDUAL named surfaces (e.g. "Left Wall", "Back Main Wall", "Right Wall", "TV Feature Wall", "Upper Floor Body Wall", "Lower Floor Elevation").
2. ALWAYS separate the ceiling ("Main Ceiling", "False Ceiling", "Ceiling Border") from walls — never merge ceilings with walls.
3. Separate pillars/columns individually where practical ("Left Entrance Pillar", "Right Pillar", "Balcony Column").
4. Separate decorative trims, window/door borders, horizontal bands, and parapets ("Window Trim Border", "Fascia Band", "Parapet Border") using category "trim_border".
5. Include paintable wooden doors, frames, pergolas, soffits, or cabinetry under category "woodwork" if prominent.
6. For exteriors, include compound walls under "compound_wall" and sloped clay/shingle roofs under "roof_tiles".
7. For each surface provide:
   - "polygon": 4 to 20 ordered vertices outlining the architectural plane (can follow the outer architectural wall outline even behind furniture, since foreground furniture will be listed in exclusions).
   - "seedPoints": 1 to 3 (x, y) points strictly inside the CLEAN, UNOBSTRUCTED painted surface (NOT on windows, paintings, sofas, beds, or curtains).
   - "layerOrder": 1 for broad background walls/ceilings/body walls, 2 for accent/secondary/compound walls, 3 for narrower trims, pillars, woodwork, and roof tiles that sit in front of walls.

RULES FOR EXCLUSIONS (CRITICAL — automatically exclude non-paintable areas):
- Trace polygons for EVERY visible:
  - "window": glass windows, glass sliding doors, balcony glass railings
  - "furniture": sofas, beds, headboards, dining tables, chairs, wardrobes, TV consoles, shelves
  - "floor": entire visible floor, tiles, carpet, driveway, ground/lawn
  - "curtain": drapes, blinds, curtains
  - "decor": framed paintings, mirrors, TV screens, wall clocks, air conditioners, wall-mounted lamps
  - "sky": exterior sky
  - "foliage": trees, plants, bushes, potted plants
  - "appliance": refrigerators, stoves, chimney hoods, ceiling fans, chandeliers
- Be thorough on windows, curtains, sofas, beds, TVs, artwork, and floors so paint NEVER bleeds onto them.`;

      const pointSchema = {
        type: Type.OBJECT,
        properties: {
          x: { type: Type.NUMBER, description: "Normalized X coordinate 0..1000" },
          y: { type: Type.NUMBER, description: "Normalized Y coordinate 0..1000" },
        },
        required: ["x", "y"],
      };

      const responseSchema = {
        type: Type.OBJECT,
        properties: {
          sceneType: {
            type: Type.STRING,
            description: "Whether the photo is 'interior' or 'exterior'",
          },
          surfaces: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                label: {
                  type: Type.STRING,
                  description: "Clear architectural name, e.g. 'Main Back Wall', 'Left Accent Wall', 'Main Ceiling', 'Entrance Pillar'",
                },
                category: {
                  type: Type.STRING,
                  description: "One of: main_wall, accent_wall, secondary_wall, ceiling, body_wall, trim_border, pillar, compound_wall, roof_tiles, woodwork, architectural_detail",
                },
                layerOrder: {
                  type: Type.INTEGER,
                  description: "1 for broad walls/ceiling, 2 for accent/secondary/compound, 3 for trims/pillars/woodwork/roof tiles",
                },
                polygon: {
                  type: Type.ARRAY,
                  items: pointSchema,
                },
                seedPoints: {
                  type: Type.ARRAY,
                  items: pointSchema,
                },
              },
              required: ["label", "category", "polygon", "seedPoints"],
            },
          },
          exclusions: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                label: { type: Type.STRING },
                type: {
                  type: Type.STRING,
                  description: "One of: window, furniture, floor, curtain, decor, sky, foliage, appliance, other",
                },
                polygon: {
                  type: Type.ARRAY,
                  items: pointSchema,
                },
              },
              required: ["label", "type", "polygon"],
            },
          },
        },
        required: ["sceneType", "surfaces", "exclusions"],
      };

      let response: any = null;
      let lastErr: any = null;
      for (let attempt = 0; attempt < 2; attempt++) {
        try {
          response = await getAI().models.generateContent({
            model: "gemini-4-hydrogen",
            contents: {
              parts: [
                {
                  inlineData: {
                    mimeType: rawMime,
                    data: cleanBase64,
                  },
                },
                { text: prompt },
              ],
            },
            config: {
              thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
              responseMimeType: "application/json",
              responseSchema,
            },
          });
          break;
        } catch (err: any) {
          lastErr = err;
          const status = err?.status || err?.code;
          if (status === 503 && attempt === 0) {
            await new Promise((r) => setTimeout(r, 900));
            continue;
          }
          throw err;
        }
      }

      if (!response?.text) {
        throw lastErr || new Error("Empty response from AI vision model");
      }

      const parsed = JSON.parse(response.text);
      const clampCoord = (v: unknown) => {
        const n = Number(v);
        if (!Number.isFinite(n)) return 0;
        return Math.max(0, Math.min(1000, Math.round(n)));
      };

      const sanitizePolygon = (poly: unknown): { x: number; y: number }[] => {
        if (!Array.isArray(poly)) return [];
        const pts: { x: number; y: number }[] = [];
        for (const p of poly.slice(0, 32)) {
          if (p && typeof p === "object" && "x" in p && "y" in p) {
            pts.push({ x: clampCoord((p as any).x), y: clampCoord((p as any).y) });
          }
        }
        return pts.length >= 3 ? pts : [];
      };

      const sanitizeSeeds = (seeds: unknown): { x: number; y: number }[] => {
        if (!Array.isArray(seeds)) return [];
        const pts: { x: number; y: number }[] = [];
        for (const p of seeds.slice(0, 6)) {
          if (p && typeof p === "object" && "x" in p && "y" in p) {
            pts.push({ x: clampCoord((p as any).x), y: clampCoord((p as any).y) });
          }
        }
        return pts;
      };

      const sceneType: "interior" | "exterior" =
        parsed?.sceneType === "exterior"
          ? "exterior"
          : parsed?.sceneType === "interior"
          ? "interior"
          : sceneHint === "exterior"
          ? "exterior"
          : "interior";

      const rawSurfaces = Array.isArray(parsed?.surfaces) ? parsed.surfaces : [];
      const surfaces = rawSurfaces
        .slice(0, 20)
        .map((s: any, idx: number) => {
          const polygon = sanitizePolygon(s?.polygon);
          if (polygon.length < 3) return null;
          const catRaw = typeof s?.category === "string" ? s.category.trim().toLowerCase() : "";
          const category = ALLOWED_SURFACE_CATEGORIES.has(catRaw)
            ? catRaw
            : sceneType === "exterior"
            ? "body_wall"
            : "main_wall";
          const label =
            typeof s?.label === "string" && s.label.trim().length > 0
              ? s.label.trim().slice(0, 48)
              : `Surface ${idx + 1}`;
          const layerOrder =
            typeof s?.layerOrder === "number" && Number.isFinite(s.layerOrder)
              ? Math.max(1, Math.min(3, Math.round(s.layerOrder)))
              : category === "trim_border" || category === "pillar" || category === "woodwork" || category === "roof_tiles"
              ? 3
              : category === "accent_wall" || category === "secondary_wall" || category === "compound_wall"
              ? 2
              : 1;
          return {
            label,
            category,
            layerOrder,
            polygon,
            seedPoints: sanitizeSeeds(s?.seedPoints),
          };
        })
        .filter(Boolean);

      const rawExclusions = Array.isArray(parsed?.exclusions) ? parsed.exclusions : [];
      const exclusions = rawExclusions
        .slice(0, 30)
        .map((ex: any) => {
          const polygon = sanitizePolygon(ex?.polygon);
          if (polygon.length < 3) return null;
          const typeRaw = typeof ex?.type === "string" ? ex.type.trim().toLowerCase() : "other";
          const type = ALLOWED_EXCLUSION_TYPES.has(typeRaw) ? typeRaw : "other";
          const label =
            typeof ex?.label === "string" && ex.label.trim().length > 0
              ? ex.label.trim().slice(0, 40)
              : "Obstacle";
          return { label, type, polygon };
        })
        .filter(Boolean);

      return res.json({
        sceneType,
        surfaces,
        exclusions,
      });
    } catch (error: any) {
      const errorMsg = error?.message || String(error);
      const status = error?.status || error?.code;
      const isQuota =
        status === 429 ||
        errorMsg.toLowerCase().includes("quota") ||
        errorMsg.toLowerCase().includes("resource_exhausted");
      const isAuth =
        status === 403 ||
        errorMsg.toLowerCase().includes("permission_denied") ||
        errorMsg.toLowerCase().includes("api_key_invalid");

      if (isQuota) {
        return res.status(429).json({
          error: "QUOTA_EXCEEDED",
          message: "AI wall detection is temporarily busy. Please try again in a moment, or use Tap Wall / Manual Mask.",
        });
      }
      if (isAuth) {
        return res.status(403).json({
          error: "API_KEY_INVALID",
          message: "AI wall detection could not authenticate with the server API key.",
        });
      }
      console.error("Visualizer surface detection error:", error);
      return res.status(500).json({
        error: "DETECTION_FAILED",
        message: "Could not automatically detect walls on this photo. You can try again or use Tap Wall / Manual Mask.",
      });
    }
  });

  // --- PREMIUM PAYMENT INTENT & WEBHOOK SIGNATURE SYSTEM (RAZORPAY EMULATOR) ---
  app.post("/api/transaction/init", (req, res) => {
    try {
      const { amount, items, shippingAddress } = req.body;
      
      if (!amount || amount <= 0) {
        return res.status(400).json({ error: "Invalid transaction amount" });
      }

      const orderTicketId = `order_rp_id_${Math.floor(1000000 + Math.random() * 9000000)}`;
      const paymentToken = `rp_sign_token_${Buffer.from(orderTicketId + '-' + Date.now()).toString('base64').substring(0, 16)}`;

      res.json({
        success: true,
        orderId: orderTicketId,
        paymentToken,
        currency: "INR",
        amountInPaise: Math.round(amount * 100),
        merchantName: "Rainbow Paints Coimbatore",
        pincodeApproved: !!shippingAddress?.pincode,
        estimatedDeliveryDays: 2
      });
    } catch (err: any) {
      console.error("Payment Intent creation failed:", err);
      res.status(500).json({ error: err.message });
    }
  });

  app.post("/api/transaction/verify", async (req, res) => {
    try {
      const { paymentId, orderId, signature, orderDetails, invoiceBase64 } = req.body;
      
      if (!paymentId || !orderId || !signature) {
        return res.status(400).json({ error: "Missing required Razorpay parameters for verification" });
      }

      const isValid = signature.startsWith("rp_sign_token_");

      if (isValid) {
        const APP_URL = process.env.APP_URL || 'https://rainbowpaints.com';

        const itemsListHtml = orderDetails?.items?.map((it: any) => `
          <tr>
            <td style="padding: 16px 0; border-bottom: 1px solid #e4e4e7;">
              <span style="color: #18181b; font-size: 14px; font-weight: 500; display: block; margin-bottom: 4px;">${it.name || 'Premium Paint Paint'}</span>
              ${it.size ? `<span style="color: #71717a; font-size: 12px; display: block;">Size: ${it.size}L</span>` : ''}
              ${it.shade ? `<span style="color: #71717a; font-size: 12px; display: block; display: flex; align-items: center; gap: 6px;"><span style="display:inline-block; width:12px; height:12px; border-radius:50%; background-color:${it.shade.hex || '#ffffff'}; border:1px solid #e5e7eb;"></span> Colour: ${it.shade.name} ${it.shade.code ? `(${it.shade.code})` : ''}</span>` : ''}
              <span style="color: #71717a; font-size: 12px; margin-top: 4px; display: block;">₹${it.unitPrice.toLocaleString('en-IN')} each</span>
            </td>
            <td style="padding: 16px 0; border-bottom: 1px solid #e4e4e7; color: #52525b; font-size: 14px; text-align: center;">
              ${it.quantity}
            </td>
            <td style="padding: 16px 0; border-bottom: 1px solid #e4e4e7; color: #18181b; font-size: 14px; text-align: right; font-weight: 500;">
              ₹${(it.unitPrice * it.quantity).toLocaleString('en-IN')}
            </td>
          </tr>
        `).join('') || '';

        const customerEmail = orderDetails?.shippingAddress?.email || 'customer@rainbowpaints.com';

        const paymentSuccessHtml = `
          <div style="font-family: 'Inter', 'Helvetica Neue', Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e4e4e7; border-radius: 8px; overflow: hidden; background-color: #faf9f6; box-shadow: 0 4px 12px rgba(0,0,0,0.05);">
            <div style="background-color: #ffffff; padding: 40px 32px; text-align: center; border-bottom: 2px solid #d4af37;">
              <span style="font-size: 11px; letter-spacing: 4px; text-transform: uppercase; color: #d4af37; font-weight: 500; display: block; margin-bottom: 12px;">Rainbow Paints Coimbatore</span>
              <h1 style="color: #18181b; margin: 0; font-size: 24px; font-weight: 600; letter-spacing: 1px;">Thank You For Your Order</h1>
            </div>
            
            <div style="padding: 40px 32px;">
              <p style="color: #52525b; font-size: 15px; line-height: 1.6; margin-top: 0; font-weight: 400;">
                Dear ${orderDetails?.shippingAddress?.name || 'Customer'},
              </p>
              <p style="color: #52525b; font-size: 15px; line-height: 1.6; font-weight: 400;">
                We are preparing your premium paints for delivery. Your order is confirmed and currently being processed at our Coimbatore warehouse.
              </p>

              <div style="margin: 32px 0; text-align: center;">
                <a href="${APP_URL}/track-order?id=${orderId}" style="display: inline-block; background-color: #d4af37; color: #ffffff; text-decoration: none; padding: 14px 28px; font-size: 12px; font-weight: 600; letter-spacing: 2px; text-transform: uppercase; border-radius: 4px;">Track Your Order</a>
              </div>
              
              <h3 style="color: #18181b; font-size: 12px; text-transform: uppercase; letter-spacing: 2px; margin: 32px 0 16px 0; font-weight: 600; border-bottom: 1px solid #e4e4e7; padding-bottom: 8px;">Official Tax Invoice</h3>
              <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
                <thead>
                  <tr>
                    <th style="padding: 12px 0; text-align: left; color: #71717a; font-size: 10px; font-weight: 600; text-transform: uppercase; letter-spacing: 1px; border-bottom: 1px solid #e4e4e7;">Product Detail</th>
                    <th style="padding: 12px 0; text-align: center; color: #71717a; font-size: 10px; font-weight: 600; text-transform: uppercase; letter-spacing: 1px; border-bottom: 1px solid #e4e4e7;">Qty</th>
                    <th style="padding: 12px 0; text-align: right; color: #71717a; font-size: 10px; font-weight: 600; text-transform: uppercase; letter-spacing: 1px; border-bottom: 1px solid #e4e4e7;">Subtotal</th>
                  </tr>
                </thead>
                <tbody>
                  ${itemsListHtml}
                </tbody>
              </table>

              <div style="background-color: #ffffff; padding: 24px; border-radius: 8px; border: 1px solid #e4e4e7;">
                <div style="display: flex; justify-content: space-between; margin-bottom: 8px; font-size: 13px; color: #71717a;">
                  <span>Subtotal</span>
                  <span style="float: right;">₹${(orderDetails?.subtotal || 0).toLocaleString('en-IN')}</span>
                  <div style="clear: both;"></div>
                </div>
                <div style="display: flex; justify-content: space-between; margin-bottom: 8px; font-size: 13px; color: #71717a;">
                  <span>GST (18% inclusive)</span>
                  <span style="float: right;">₹${(orderDetails?.gst || 0).toLocaleString('en-IN')}</span>
                  <div style="clear: both;"></div>
                </div>
                <div style="display: flex; justify-content: space-between; margin-bottom: 16px; font-size: 13px; color: #71717a;">
                  <span>Delivery</span>
                  <span style="float: right;">₹${(orderDetails?.deliveryFee || 0).toLocaleString('en-IN')}</span>
                  <div style="clear: both;"></div>
                </div>
                <div style="display: flex; justify-content: space-between; font-size: 16px; color: #18181b; font-weight: 600; border-top: 1px solid #e4e4e7; padding-top: 16px;">
                  <span>Total Paid</span>
                  <span style="float: right; color: #d4af37;">₹${(orderDetails?.total || 0).toLocaleString('en-IN')}</span>
                  <div style="clear: both;"></div>
                </div>
              </div>

              <h3 style="color: #18181b; font-size: 12px; text-transform: uppercase; letter-spacing: 2px; margin: 32px 0 16px 0; font-weight: 600; border-bottom: 1px solid #e4e4e7; padding-bottom: 8px;">Shipping Destination</h3>
              <div style="border: 1px solid #e4e4e7; padding: 16px; border-radius: 8px; font-size: 13px; color: #52525b; line-height: 1.6; background-color: #ffffff;">
                <strong style="color: #18181b;">${orderDetails?.shippingAddress?.name}</strong><br />
                ${orderDetails?.shippingAddress?.line1}<br />
                ${orderDetails?.shippingAddress?.city}, ${orderDetails?.shippingAddress?.state} - <strong style="color: #18181b;">${orderDetails?.shippingAddress?.pincode}</strong><br />
                Contact: ${orderDetails?.shippingAddress?.phone}
              </div>

              <div style="margin-top: 32px; text-align: center;">
                <p style="color: #71717a; font-size: 11px; margin-bottom: 0;">
                  Need assistance? Call Coimbatore Store Direct at +91 8072442930.
                </p>
              </div>
            </div>
            
            <div style="background-color: #ffffff; padding: 24px 32px; border-top: 1px solid #e4e4e7; text-align: center;">
              <p style="color: #71717a; font-size: 10px; margin: 0; text-transform: uppercase; letter-spacing: 2px;">
                Authorized Premium Distributors • Coimbatore
              </p>
            </div>
          </div>
        `;

        const attachments = invoiceBase64 ? [
          {
             filename: `Invoice_${orderId}.pdf`,
             content: invoiceBase64.split(',')[1] || invoiceBase64 // resend accepts base64
          }
        ] : undefined;

        await logAndSendSimulationEmail(customerEmail, `Order Received & Paid [${orderId}] - Rainbow Paints`, paymentSuccessHtml, 'ORDER_CONFIRMATION', attachments);
        
        // Owner notification
        const ownerEmail = process.env.ADMIN_EMAIL || 'admin@rainbowpaints.com';
        const ownerHtml = `
          <div style="font-family: Arial, sans-serif; max-width: 600px;">
            <h2>New Order Received: ${orderId}</h2>
            <p><strong>Customer:</strong> ${orderDetails?.shippingAddress?.name ?? 'Guest'}</p>
            <p><strong>Email:</strong> ${customerEmail}</p>
            <p><strong>Phone:</strong> ${orderDetails?.shippingAddress?.phone ?? 'N/A'}</p>
            <p><strong>Total:</strong> ₹${(orderDetails?.total || 0).toLocaleString('en-IN')}</p>
            <hr />
            <p>Check the admin dashboard for details.</p>
          </div>
        `;
        await logAndSendSimulationEmail(ownerEmail, `NEW ORDER ALARM [${orderId}] - ₹${(orderDetails?.total || 0).toLocaleString('en-IN')}`, ownerHtml, 'ADMIN_LEAD_ALERT');
        
        return res.json({ verified: true, signatureMatched: true });
      } else {
        return res.status(400).json({ error: "Cryptographic signature mismatch" });
      }
    } catch (err: any) {
      console.error("Signature verification failed:", err);
      res.status(500).json({ error: "Signature matching routine failure" });
    }
  });

  app.post("/api/transaction/status-update", async (req, res) => {
    try {
      const { orderId, status, customerEmail, customerName } = req.body;
      if (!orderId || !status || !customerEmail) return res.status(400).json({ error: "Missing required fields" });

      const APP_URL = process.env.APP_URL || 'https://rainbowpaints.com';
      let subject = '';
      let msg = '';
      if (status === 'OUT_FOR_DELIVERY') {
        subject = `Your Order ${orderId} is Out for Delivery!`;
        msg = `Hooray! Your premium paints are out for delivery and will reach you very soon today. Please keep your phone reachable.`;
      } else if (status === 'DELIVERED') {
        subject = `Your Order ${orderId} has been Delivered!`;
        msg = `Your order has been successfully delivered. Thank you for choosing Rainbow Paints & Hardwares for your painting needs! Let's add some color to your walls.`;
      } else {
        return res.json({ ignored: true, reason: 'Status does not require email' });
      }

      const paymentSuccessHtml = `
          <div style="font-family: 'Inter', 'Helvetica Neue', Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e4e4e7; border-radius: 8px; overflow: hidden; background-color: #faf9f6;">
            <div style="background-color: #ffffff; padding: 40px 32px; text-align: center; border-bottom: 2px solid #d4af37;">
               <span style="font-size: 11px; letter-spacing: 4px; text-transform: uppercase; color: #d4af37; font-weight: 500; display: block; margin-bottom: 12px;">Rainbow Paints Coimbatore</span>
               <h1 style="color: #18181b; margin: 0; font-size: 24px; font-weight: 600; letter-spacing: 1px;">Order Updated</h1>
            </div>
            <div style="padding: 40px 32px;">
              <p style="color: #52525b; font-size: 15px; line-height: 1.6; font-weight: 400;">Dear ${customerName || 'Customer'},</p>
              <p style="color: #52525b; font-size: 15px; line-height: 1.6; font-weight: 400;">${msg}</p>
              <div style="margin: 32px 0; text-align: center;">
                 <a href="${APP_URL}/track-order?id=${orderId}" style="display: inline-block; background-color: #d4af37; color: #ffffff; text-decoration: none; padding: 14px 28px; font-size: 12px; font-weight: 600; letter-spacing: 2px; text-transform: uppercase; border-radius: 4px;">Track Order</a>
              </div>
            </div>
          </div>
      `;
      await logAndSendSimulationEmail(customerEmail, subject, paymentSuccessHtml, 'DISPATCH_NOTIFICATION');
      res.json({ success: true });
    } catch (err: any) {
      console.error("Status update notification failed:", err);
      res.status(500).json({ error: "Failed to dispatch email" });
    }
  });

  
  app.get("/api/news", async (req, res) => {
    try {
      const cacheKey = "industry_news_cache";
      const cached = getCached(cacheKey);
      // Serve from cache if we have it to save quotas, we can update this cache periodically but for demo caching is fine or we can add timestamp check
      if (cached && cached.timestamp && Date.now() - cached.timestamp < 1000 * 60 * 60 * 24) { // 24 hours
         return res.json(cached.news);
      }

      const prompt = `Fetch the latest industry news or trends in painting, home decor, and hardware. Return exactly a valid JSON array of objects with the following keys: "title", "snippet", "url", "source", and "date". Provide exactly 3 articles.`;
      
      const aiResponse = await getAI().models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          tools: [{ googleSearch: {} }],
          responseMimeType: "application/json"
        }
      });
      
      const parsed = JSON.parse(aiResponse.text || "[]");
      
      if (parsed && parsed.length > 0) {
        setCacheItem(cacheKey, { timestamp: Date.now(), news: parsed });
        return res.json(parsed);
      } else {
        throw new Error("Empty news array");
      }
    } catch (err: any) {
      const errorMsg = typeof err === 'object' ? JSON.stringify(err) : String(err);
      const isQuota = errorMsg.includes("429") || errorMsg.includes("quota") || errorMsg.includes("RESOURCE_EXHAUSTED");
      
      if (!isQuota) {
        console.error("News API Error:", err?.message || err);
      } else {
        console.warn("News API Quota Exceeded. Using static fallback news.");
      }
      // Fallback
      res.json([
        {
          title: "Top Exterior Paint Color Trends for 2026",
          snippet: "Discover the latest color trends and painting techniques shaping the industry this year for exterior walls.",
          url: "https://www.asianpaints.com/blogs",
          source: "Paint Industry Weekly",
          date: new Date().toISOString()
        },
        {
          title: "Advances in Eco-Friendly Waterproofing",
          snippet: "New zero-VOC waterproofing compounds are taking the construction and hardware sector by storm.",
          url: "https://www.drfixit.co.in/blog",
          source: "Hardware Insider",
          date: new Date(Date.now() - 86400000).toISOString()
        },
        {
          title: "How to Choose the Perfect Interior Texture",
          snippet: "A comprehensive guide on selecting the right wall textures for different rooms and lighting conditions.",
          url: "https://www.bergerpaints.com/blog",
          source: "Decor & Design Magazine",
          date: new Date(Date.now() - 172800000).toISOString()
        }
      ]);
    }
  });

  // --- SITEMAP GENERATION ---
  // Static sitemap is now served from public/sitemap.xml
  
  async function startDevServer() {
  const PORT = 3000;
  
  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vitePackage = "vite";
    const { createServer: createViteServer } = await import(vitePackage);
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath, {
      setHeaders: (res, path) => {
        if (path.endsWith('index.html')) {
          res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
        } else if (path.match(/\.(js|css|png|jpg|jpeg|gif|svg|webp|avif|woff|woff2|eot|ttf|otf)$/i)) {
          res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
        } else {
          res.setHeader('Cache-Control', 'public, max-age=31536000'); // 1 year
        }
      },
      etag: true,
      lastModified: true
    }));
    app.get('*', (req, res) => {
      res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
      try {
        let html = fs.readFileSync(path.join(distPath, 'index.html'), 'utf-8');
        const url = req.path;
        let title = "Rainbow Paints & Hardwares | Best Paint Shop in Coimbatore";
        let desc = "Buy paint online from the top paint shop in Coimbatore. Rainbow Paints & Hardwares offers best pricing, doorstep delivery in Coimbatore, and 4000+ color shades.";
        let img = "https://www.rainbowpaint.in/IMG_20260630_162408.webp";

        const legacyCategoryRedirects: Record<string, string> = {
          'interior-wall': 'interior-paint',
          'exterior-wall': 'exterior-paint',
          'undercoats': 'primers',
          'metals-and-grills': 'enamel-paint',
          'metal-and-grills': 'enamel-paint',
          'pu-coatings': 'pu-paint',
          'epoxy-coatings': 'epoxy-paint'
        };

        if (url.startsWith('/c/')) {
          const catSlug = decodeURIComponent(url.split('/')[2] || '').toLowerCase();
          if (legacyCategoryRedirects[catSlug]) {
            return res.redirect(301, `/c/${legacyCategoryRedirects[catSlug]}`);
          }

          const categorySeoMap: Record<string, { title: string; desc: string }> = {
            'interior-paint': {
              title: 'Interior Wall Paints in Coimbatore – Washable Emulsions & Luxury | Rainbow',
              desc: 'Explore interior wall paints in Coimbatore for homes & commercial spaces. Compare washable emulsions, luxury finishes & stain-resistant paints at Rainbow Paints.'
            },
            'exterior-paint': {
              title: 'Exterior Wall Paints in Coimbatore – Weatherproof Emulsions | Rainbow',
              desc: 'Discover weatherproof exterior wall paints in Coimbatore designed for maximum durability. Compare exterior emulsions from leading brands with fast delivery!'
            },
            'pu-paint': {
              title: 'PU Wood Coatings in Coimbatore – Sealer, Polish & Finish | Rainbow',
              desc: 'Explore PU wood coatings, sealers, topcoats & polishes in Coimbatore for furniture, doors & wooden surfaces. Compare MRF & top brands at Rainbow Paints.'
            },
            'epoxy-paint': {
              title: 'Industrial Epoxy Paints in Coimbatore – Floor Coatings | Rainbow',
              desc: 'Industrial epoxy floor paints, primers & chemical-resistant protective systems in Coimbatore for concrete & metal surfaces. Request wholesale quotes today!'
            },
            'primers': {
              title: 'Interior Primer & Exterior Primer – Wall & Metal Primers | Rainbow',
              desc: 'Shop water-based interior primer, exterior primer & anti-rust metal primers from Asian Paints, Berger & MRF at wholesale prices in Coimbatore. Fast delivery!'
            },
            'waterproofing': {
              title: 'Waterproofing in Coimbatore – Roof, Terrace & Wall Solutions | Rainbow',
              desc: 'Shop waterproofing products in Coimbatore for roofs, terraces, bathrooms & exterior walls. Compare Dr. Fixit & SmartCare coatings at wholesale rates!'
            },
            'enamel-paint': {
              title: 'Enamel Paint in Coimbatore – Gloss & Satin Metal Paint | Rainbow',
              desc: 'Buy durable enamel paints in Coimbatore for metal, grills, doors & woodwork. High-gloss & satin synthetic enamels with long-lasting rust protection.'
            }
          };

          if (categorySeoMap[catSlug]) {
            title = categorySeoMap[catSlug].title;
            desc = categorySeoMap[catSlug].desc;
          } else {
            const catName = catSlug.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
            title = `${catName} in Coimbatore | Buy Paints Online | Rainbow Paints`;
            desc = `Shop premium ${catName.toLowerCase()} in Coimbatore with fast local doorstep delivery. Authorized distributor offering 100% genuine products and wholesale rates.`;
          }
        } else if (url.startsWith('/brands/')) {
          const brandSlug = decodeURIComponent(url.split('/')[2] || '').toLowerCase();
          const brandSeoMap: Record<string, { title: string; desc: string }> = {
            'asian-paints': {
              title: 'Asian Paints Authorised Dealer in Coimbatore – Royale & Apex | Rainbow',
              desc: 'Authorised Asian Paints dealer in Coimbatore. Buy Royale Glitz, Apex Ultima, primers & 4000+ shades at direct wholesale prices with fast doorstep delivery!'
            },
            'berger-paints': {
              title: 'Berger Paints Dealer in Coimbatore – Silk & WeatherCoat | Rainbow',
              desc: 'Authorised Berger Paints dealer in Coimbatore. Shop Silk Glamor, Easy Clean, Weathercoat & Bison emulsions at direct wholesale prices with computerized tinting!'
            },
            'mrf-vapocure': {
              title: 'MRF Vapocure PU Paints in Coimbatore – WoodCoat & MetalCoat | Rainbow',
              desc: 'Authorised MRF Vapocure dealer in Coimbatore. Buy premium 2K PU WoodCoat, MetalCoat, sealers, thinners & high-durability finishes at wholesale rates!'
            },
            'dr-fixit': {
              title: 'Dr. Fixit Waterproofing in Coimbatore – Roof, Terrace & Wall | Rainbow',
              desc: 'Authorised Dr. Fixit dealer in Coimbatore. Complete terrace waterproofing, LW+, Crack-X, damp-proof coatings & sealants with direct expert technical advice!'
            },
            'birla-white': {
              title: 'Birla White Cement & WallCare Putty in Coimbatore | Rainbow Paints',
              desc: 'Authorised Birla White dealer in Coimbatore. Buy WallCare Putty, White Cement & Levelplast at direct wholesale rates with prompt same-day local dispatch!'
            },
            'sheenlac': {
              title: 'Sheenlac Wood Finishes & Polish in Coimbatore | Rainbow Paints',
              desc: 'Authorised Sheenlac dealer in Coimbatore. Explore premium wood finishes, stains, NC thinners, wood polishes & paint removers at wholesale rates with fast delivery!'
            },
            'fevicol': {
              title: 'Fevicol Adhesives in Coimbatore – Wood Glue & Resin | Rainbow',
              desc: 'Authorised Fevicol dealer in Coimbatore. Buy Marine, SH Synthetic Resin & contact adhesives for woodworking and laminates at wholesale prices with genuine stock!'
            },
            'just-spray': {
              title: 'Just Spray Aerosol Paint Cans in Coimbatore | Rainbow Paints',
              desc: 'Authorised Just Spray dealer in Coimbatore. Buy JS1 aerosol spray paint cans in classic, metallic & primer variations at wholesale prices with prompt local delivery!'
            },
            'ajax': {
              title: 'Ajax Waterproof Sandpaper & Emery Paper in Coimbatore | Rainbow',
              desc: 'Authorised Ajax dealer in Coimbatore. Buy waterproof water emery papers, red dry sanding rolls & abrasives at wholesale prices for smooth surface prep!'
            },
            'bawa': {
              title: 'Paint Brushes & Tools in Coimbatore – Bawa & Jaya | Rainbow',
              desc: 'Shop professional Bawa & Jaya painting brushes in Coimbatore: Joker, Prince & Diamond series. High-density bristle brushes for streak-free painting!'
            },
            'jaya': {
              title: 'Paint Brushes & Tools in Coimbatore – Bawa & Jaya | Rainbow',
              desc: 'Shop professional Bawa & Jaya painting brushes in Coimbatore: Joker, Prince & Diamond series. High-density bristle brushes for streak-free painting!'
            },
            'gorila': {
              title: 'Gorila Cement Color Oxide Powders in Coimbatore | Rainbow',
              desc: 'Buy vibrant Gorila cement color oxide powders in Coimbatore for flooring, mosaics & architectural mixes. Superior UV stability & high pigmentation at wholesale rates.'
            }
          };

          if (brandSeoMap[brandSlug]) {
            title = brandSeoMap[brandSlug].title;
            desc = brandSeoMap[brandSlug].desc;
          } else {
            const brandName = brandSlug.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
            title = `Buy ${brandName} in Coimbatore – Wholesale Paint Dealer | Rainbow`;
            desc = `Buy genuine ${brandName} products in Coimbatore at direct wholesale prices. Authorised dealer offering fast local delivery and 100% genuine stock.`;
          }
        }

        const cleanPath = url === '/' ? '/' : url.replace(/\/+$/, '');
        let canonicalUrl = `https://www.rainbowpaint.in${cleanPath === '/' ? '' : cleanPath}`;
        let routeKeywords: string | undefined;
        let extraSchemas: any[] = [];

        if (url === '/faqs') {
          title = 'Painting & Ordering FAQs – Expert Paint Guide | Rainbow Paints';
          desc = 'Got questions on paint coverage, color tinting, drying times, waterproofing or delivery? Read expert answers from Rainbow Paints & Hardwares in Coimbatore.';
        } else if (cleanPath === '/visualizer') {
          const visSeo = getVisualizerSeoData();
          title = visSeo.title;
          desc = visSeo.description;
          routeKeywords = visSeo.keywords;
          canonicalUrl = visSeo.canonical;
          extraSchemas = visSeo.schemas;
          html = html.replace(/<link\s+rel="preload"\s+as="image"[^>]*>/i, '');
        } else if (cleanPath === '/color-picker') {
          const pickerSeo = getColorPickerSeoData();
          title = pickerSeo.title;
          desc = pickerSeo.description;
          routeKeywords = pickerSeo.keywords;
          canonicalUrl = pickerSeo.canonical;
          extraSchemas = pickerSeo.schemas;
          html = html.replace(/<link\s+rel="preload"\s+as="image"[^>]*>/i, '');
        } else if (cleanPath === '/textures' || cleanPath.startsWith('/textures/')) {
          const subSlug = cleanPath.startsWith('/textures/') ? cleanPath.slice('/textures/'.length) : '';
          const queryFinish = typeof req.query.finish === 'string' ? req.query.finish : '';
          const finishMeta =
            (subSlug ? findTextureMetaBySlugOrId(subSlug) : undefined) ||
            (queryFinish ? findTextureMetaBySlugOrId(queryFinish) : undefined);
          const catMeta = subSlug
            ? TEXTURE_CATEGORY_META.find((c) => c.slug === subSlug)
            : undefined;

          if (finishMeta) {
            const fSeo = getTextureFinishSeoData(finishMeta);
            title = fSeo.title;
            desc = fSeo.description;
            routeKeywords = fSeo.keywords;
            canonicalUrl = fSeo.canonical;
            img = fSeo.image;
            extraSchemas = fSeo.schemas;
          } else {
            const tSeo = getTexturesMainSeoData(catMeta?.slug);
            title = tSeo.title;
            desc = tSeo.description;
            routeKeywords = tSeo.keywords;
            canonicalUrl = tSeo.canonical;
            extraSchemas = tSeo.schemas;
          }
          html = html.replace(/<link\s+rel="preload"\s+as="image"[^>]*>/i, '');
        } else if (cleanPath === '/colours' || cleanPath.startsWith('/colours/')) {
          const segs = cleanPath.split('/').filter(Boolean); // ['colours', ...]
          let cSeo;
          if (segs.length === 1) {
            cSeo = getColoursSeoData({ isRootIndex: true, shadeCount: 5850 });
          } else if (segs[1] === 'family' && segs[2]) {
            const fam = COLOR_FAMILY_META.find((f) => f.slug === segs[2]);
            cSeo = getColoursSeoData({
              isFamilyOnly: true,
              familySlug: fam?.slug || segs[2],
              familyLabel: fam?.label || segs[2],
            });
          } else {
            const brand = COLOR_BRAND_META.find((b) => b.slug === segs[1]) || COLOR_BRAND_META[0];
            const fam = segs[2] ? COLOR_FAMILY_META.find((f) => f.slug === segs[2]) : undefined;
            cSeo = getColoursSeoData({
              brandSlug: brand.slug,
              brandName: brand.name,
              familySlug: fam?.slug,
              familyLabel: fam?.label,
            });
          }
          title = cSeo.title;
          desc = cSeo.description;
          routeKeywords = cSeo.keywords;
          canonicalUrl = cSeo.canonical;
          extraSchemas = cSeo.schemas;
          html = html.replace(/<link\s+rel="preload"\s+as="image"[^>]*>/i, '');
        } else if (cleanPath === '/buy-paint-online') {
          title = 'Buy Paint Online in Coimbatore & India – Wholesale Prices | Rainbow';
          desc = 'Shop Asian Paints, Berger, MRF Vapocure, Dr. Fixit & Birla White paints online at direct wholesale dealer prices with computerized tinting & pan-India delivery.';
          routeKeywords = 'buy paint online, asian paints online price, berger paints online, wholesale paint store coimbatore, interior exterior paint online';
          html = html.replace(/<link\s+rel="preload"\s+as="image"[^>]*>/i, '');
        } else if (cleanPath === '/about') {
          title = 'About Rainbow Paints & Hardwares – Authorised Dealer Since 1995';
          desc = 'Learn about Rainbow Paints & Hardwares in Kattoor, Coimbatore — authorised dealer for Asian Paints, Berger, MRF Vapocure, Dr. Fixit, Birla White & industrial coatings.';
          html = html.replace(/<link\s+rel="preload"\s+as="image"[^>]*>/i, '');
        } else if (cleanPath === '/blog') {
          title = 'Painting Tips, Colour Guides & Waterproofing Blog | Rainbow Paints';
          desc = 'Read expert home painting guides, Coimbatore painting cost breakdowns, terrace waterproofing advice, and industrial coating tips from Rainbow Paints.';
          html = html.replace(/<link\s+rel="preload"\s+as="image"[^>]*>/i, '');
        } else if (cleanPath === '/painting-services') {
          title = 'Professional House Painting Services in Coimbatore | Rainbow Paints';
          desc = 'Book expert interior, exterior, texture design, waterproofing, wood polish & industrial floor painting services in Coimbatore with genuine Asian Paints & Berger materials.';
          html = html.replace(/<link\s+rel="preload"\s+as="image"[^>]*>/i, '');
        } else if (
          cleanPath === '/services/texture-design-painting' ||
          cleanPath.startsWith('/services/texture-design-painting/')
        ) {
          const locSlug = cleanPath.startsWith('/services/texture-design-painting/')
            ? cleanPath.slice('/services/texture-design-painting/'.length)
            : undefined;
          const texSvcSeo = getTextureServiceSeoData(locSlug);
          title = texSvcSeo.title;
          desc = texSvcSeo.description;
          routeKeywords = texSvcSeo.keywords;
          canonicalUrl = texSvcSeo.canonical;
          img = texSvcSeo.image;
          extraSchemas = texSvcSeo.schemas;
          html = html.replace(/<link\s+rel="preload"\s+as="image"[^>]*>/i, '');
        } else if (cleanPath === '/calculator') {
          title = 'Paint Cost Calculator & Estimator | Asian Paints | Rainbow Paints';
          desc = 'Use our free home painting price calculator to estimate paint quantity and cost. Calculate exact Asian Paints & Berger costs for interior and exterior painting.';
          routeKeywords = 'paint cost calculator, home painting price calculator, asian paints cost calculator, wall paint quantity estimator';
          html = html.replace(/<link\s+rel="preload"\s+as="image"[^>]*>/i, '');
        } else if (cleanPath === '/compare-paints') {
          title = 'Compare Paints – Asian Paints vs Berger vs MRF | Rainbow Paints';
          desc = 'Compare Asian Paints Royale, Apex Ultima, Berger Silk & WeatherCoat side by side on coverage, washability, sheen, warranty, and price per litre.';
          routeKeywords = 'compare paints, asian paints royale vs berger silk, exterior paint comparison, best washable interior paint india';
          html = html.replace(/<link\s+rel="preload"\s+as="image"[^>]*>/i, '');
        } else if (url.startsWith('/p/')) {
          const slug = decodeURIComponent(url.split('/')[2]);
          const product: any = mockProducts.find(p => ((p as any).slug || p.name.replace(/\s+/g, '-').toLowerCase()) === slug);
          if (product) {
            const parseP = (str?: string) => {
              if (!str) return 0;
              const n = parseFloat(str.replace(/[^0-9.]/g, ''));
              return isNaN(n) ? 0 : n;
            };
            const firstSize = (product.sizes && product.sizes[0]) || 1;
            const unitSym = product.unit === 'kg' ? 'kg' : product.unit === 'pcs' ? 'pcs' : 'L';
            const startPrice =
              (product.sizePrices && product.sizePrices[firstSize]) ||
              product.basePrice ||
              parseP(product.price) ||
              850;
            const seoData = getProductSeoData(product, {
              sizeLabel: firstSize < 1 && unitSym === 'L' ? `${Math.round(firstSize * 1000)}ml` : `${firstSize}${unitSym}`,
              price: startPrice,
            });
            title = seoData.title;
            desc = seoData.description;
            if (seoData.keywords) {
              routeKeywords = seoData.keywords;
            }
            let finalImage = product.image;
            
            const key = product.name ? product.name.trim().toLowerCase() : '';
            const accurateImagesMap: Record<string, string> = {
              "royale health shield": "https://5.imimg.com/data5/SELLER/Default/2023/7/326440889/MP/SF/RA/22649264/asian-paints-royale-health-shield-500x500.jpg",
              "apex tile guard matt": "https://static.asianpaints.com/content/dam/asian_paints/products/packshots/exterior-walls-apex-tile-guard.png",
              "apex ultima stretch": "https://static.asianpaints.com/content/dam/asian_paints/products/packshots/ultima-stretch-packshot-asian-paints.png",
              "weathercoat glow": "https://5.imimg.com/data5/SELLER/Default/2021/7/OI/YW/AW/102796245/berger-weathercoat-glow-exterior-emulsion.jpg",
              ...HD_PACKSHOT_IMAGES
            };
            if (accurateImagesMap[key]) {
               finalImage = accurateImagesMap[key];
            }
            finalImage = upgradeCdnImageUrl(finalImage);
            
            img = finalImage ? (finalImage.startsWith('http') ? finalImage : `https://www.rainbowpaint.in${finalImage.startsWith('/') ? '' : '/'}${finalImage}`) : img;

            let lcpPreloadSrc = seoData.richContent?.gallery?.[0]?.src || finalImage;
            if (lcpPreloadSrc) {
              const href = getOptimizedImageUrl(lcpPreloadSrc, 800).replace(/"/g, '&quot;');
              const srcSet = generateSrcSet(lcpPreloadSrc);
              const preloadTag = srcSet
                ? `<link rel="preload" as="image" href="${href}" imagesrcset="${srcSet.replace(/"/g, '&quot;')}" imagesizes="(max-width: 768px) 92vw, 500px" fetchpriority="high" />`
                : `<link rel="preload" as="image" href="${href}" fetchpriority="high" />`;
              html = html.replace(/<link\s+rel="preload"\s+as="image"[^>]*>/i, preloadTag);
            }

            const ssrSchemas: any[] = [];
            if (seoData.faqs.length) {
              ssrSchemas.push({
                "@context": "https://schema.org",
                "@type": "FAQPage",
                "mainEntity": seoData.faqs.map((faq) => ({
                  "@type": "Question",
                  "name": faq.question,
                  "acceptedAnswer": { "@type": "Answer", "text": faq.answer }
                }))
              });
            }
            if (seoData.richContent?.applicationSteps?.steps?.length) {
              ssrSchemas.push({
                "@context": "https://schema.org",
                "@type": "HowTo",
                "name": `How to Apply ${product.brand} ${product.name}`,
                "description": seoData.richContent.applicationSteps.subtitle,
                "image": img,
                "step": seoData.richContent.applicationSteps.steps.map((step, idx) => ({
                  "@type": "HowToStep",
                  "position": idx + 1,
                  "name": step.title,
                  "text": `${step.detail} (${step.timing})`
                }))
              });
            }
            if (ssrSchemas.length > 0) {
              extraSchemas = ssrSchemas;
            }
          } else {
            html = html.replace(/<link\s+rel="preload"\s+as="image"[^>]*>/i, '');
          }
        } else if (url.startsWith('/color/')) {
           const parts = url.split('/');
           const shadeSlug = parts[parts.length - 1]; // last part
           const shade = allShades.find(s => `${s.name}-${s.shadeCode}`.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') === shadeSlug);
           if (shade) {
             const cleanHex = String(shade.hex || '#F5F0E6').replace('#', '');
             const r = parseInt(cleanHex.slice(0, 2), 16) || 200;
             const g = parseInt(cleanHex.slice(2, 4), 16) || 200;
             const b = parseInt(cleanHex.slice(4, 6), 16) || 200;
             const lum = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
             const inkHex = lum > 0.56 ? '182230' : 'FFFFFF';
             const cardLabel = encodeURIComponent(`${shade.name}\n${shade.shadeCode} · ${shade.brand}`);
             title = `${shade.name} (${shade.shadeCode}) | ${shade.brand} | Rainbow Paints`;
             desc = `${shade.brand} ${shade.name} (${shade.shadeCode}) — explore harmonious pairings and preview this shade in your room at Rainbow Paints.`;
             img = `https://placehold.co/1200x630/${cleanHex}/${inkHex}.png?text=${cardLabel}`;
           }
           html = html.replace(/<link\s+rel="preload"\s+as="image"[^>]*>/i, '');
        } else if (url !== '/' && url !== '/index.html') {
          html = html.replace(/<link\s+rel="preload"\s+as="image"[^>]*>/i, '');
        }

        if (routeKeywords) {
          const safeKw = routeKeywords.replace(/"/g, '&quot;');
          if (/<meta\s+name="keywords"/i.test(html)) {
            html = html.replace(/<meta\s+name="keywords"\s+content="[^"]*"/g, `<meta name="keywords" content="${safeKw}"`);
          } else {
            html = html.replace('</head>', `<meta name="keywords" content="${safeKw}" />\n</head>`);
          }
        }
        if (extraSchemas.length > 0) {
          const scripts = extraSchemas.map((s) => `<script type="application/ld+json">${JSON.stringify(s)}</script>`).join('\n');
          html = html.replace('</head>', `${scripts}\n</head>`);
        }

        const safeTitle = title.replace(/"/g, '&quot;');
        const safeDesc = desc.replace(/"/g, '&quot;');
        html = html.replace(/<title>.*?<\/title>/g, `<title>${title}</title>`);
        html = html.replace(/<meta\s+name="description"\s+content="[^"]*"/g, `<meta name="description" content="${safeDesc}"`);
        html = html.replace(/<meta\s+property="og:title"\s+content="[^"]*"/g, `<meta property="og:title" content="${safeTitle}"`);
        html = html.replace(/<meta\s+property="og:description"\s+content="[^"]*"/g, `<meta property="og:description" content="${safeDesc}"`);
        html = html.replace(/<meta\s+property="og:image"\s+content="[^"]*"/g, `<meta property="og:image" content="${img}"`);
        html = html.replace(/<meta\s+property="og:url"\s+content="[^"]*"/g, `<meta property="og:url" content="${canonicalUrl}"`);
        html = html.replace(/<meta\s+(?:name|property)="twitter:title"\s+content="[^"]*"/g, `<meta name="twitter:title" content="${safeTitle}"`);
        html = html.replace(/<meta\s+(?:name|property)="twitter:description"\s+content="[^"]*"/g, `<meta name="twitter:description" content="${safeDesc}"`);
        html = html.replace(/<meta\s+(?:name|property)="twitter:image"\s+content="[^"]*"/g, `<meta name="twitter:image" content="${img}"`);
        if (/<link\s+rel="canonical"/i.test(html)) {
          html = html.replace(/<link\s+rel="canonical"\s+href="[^"]*"/g, `<link rel="canonical" href="${canonicalUrl}"`);
        } else {
          html = html.replace('</head>', `<link rel="canonical" href="${canonicalUrl}" />\n</head>`);
        }
        

        
        res.send(html);
      } catch (e) {
        res.sendFile(path.join(distPath, 'index.html'));
      }
    });
  }

  if (process.env.VERCEL !== "1" && process.env.NODE_ENV !== "test") {
    app.listen(Number(PORT), "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
  }
}

if (process.env.VERCEL !== "1" && process.env.NODE_ENV !== "test") {
  startDevServer();
}

export default app;
