/**
 * Central registry of verified 1024x1024 studio-restored HD product packshots.
 * Keys are normalized lowercase product names matching both Firestore and local catalog entries.
 */
export const HD_PACKSHOT_IMAGES: Record<string, string> = {
  'royale luxury emulsion': '/assets/aistudio/royale_luxury_emulsion_packshot_hd.webp',
  'royale glitz reserve': '/assets/aistudio/royale_glitz_reserve_packshot_hd.webp',
  'royale glitz': '/assets/aistudio/royale_glitz_packshot_hd.webp',
  'royale shyne luxury emulsion': '/assets/aistudio/royale_shyne_packshot_hd.webp',
  'royale shyne': '/assets/aistudio/royale_shyne_packshot_hd.webp',
  'royale aspira': '/assets/aistudio/royale_aspira_packshot_hd.webp',
  'apcolite all protek shyne': '/assets/aistudio/apcolite_all_protek_shyne_packshot_hd.webp',
  'apcolite premium emulsion': '/assets/aistudio/apcolite_premium_emulsion_packshot_hd.webp',
  'apex ultima': '/assets/aistudio/apex_ultima_packshot_hd.webp',
  'apex ultima protek': '/assets/aistudio/apex_ultima_protek_packshot_hd.webp',
  'apex ultima protek duralife': '/assets/aistudio/apex_ultima_protek_duralife_packshot_hd.webp',
  'apex dust proof': '/assets/aistudio/apex_dust_proof_packshot_hd.webp',
  'tractor emulsion': '/assets/aistudio/tractor_emulsion_packshot_hd.webp',
  'nilaya arc matt': '/assets/aistudio/nilaya_arc_matt_packshot_hd.webp',
  'nilaya arc pearlescent': '/assets/aistudio/nilaya_arc_pearlescent_packshot_hd.webp',
  'royale glitz ultra matt': '/assets/aistudio/royale_glitz_ultra_matt_packshot_hd.webp',
  'apcolite all protek matt': '/assets/aistudio/apcolite_all_protek_matt_packshot_hd.webp',
  'royale matt emulsion': '/assets/aistudio/royale_matt_emulsion_packshot_hd.webp',
  'royale matt': '/assets/aistudio/royale_matt_emulsion_packshot_hd.webp',
  'royale play safari': '/assets/aistudio/royale_play_safari_packshot_hd.webp',
  'royale play stucco': '/assets/aistudio/royale_play_stucco_packshot_hd.webp',
  'apex floor guard': '/assets/aistudio/apex_floor_guard_packshot_hd.webp',
  'apex tile guard': '/assets/aistudio/apex_tile_guard_packshot_hd.webp',
  'apex tile guard matt': '/assets/aistudio/apex_tile_guard_packshot_hd.webp',
  'ace exterior emulsion': '/assets/aistudio/ace_exterior_emulsion_packshot_hd.webp',
  'smartcare damp proof': '/assets/aistudio/smartcare_damp_proof_packshot_hd.webp',
  'smartcare damp proof ultra': '/assets/aistudio/smartcare_damp_proof_ultra_packshot_hd.webp',
  'smartcare damp sheath interior': '/assets/aistudio/smartcare_damp_sheath_interior_packshot_hd.webp',
  'smartcare damp sheath interior primer': '/assets/aistudio/smartcare_damp_sheath_interior_packshot_hd.webp',
  'berger epoxy floor paint - pro epishield mark 100': '/assets/aistudio/Berger_Pro_Epishield_Golden_Yellow_Drum_4b354320.webp',
  'berger guideline road and kerb marking 164 floor paint (water based)': '/assets/aistudio/Berger_Guideline_Road_Marking_Paint_Bucket_f35b7aa2.webp',
  'trucare laser distance meter': 'https://static.asianpaints.com/content/dam/asian_paints/products/Tools/packshots/mech-tools/5057AA98122-asian-paints.png',
  'trucare moisture meter': 'https://static.asianpaints.com/content/dam/asian_paints/products/Tools/packshots/mech-tools/5057AI10122-asian-paints.png',
  'trucare electric wall sander': 'https://static.asianpaints.com/content/dam/asian_paints/products/Tools/packshots/mech-tools/50571015100-asian-paints.png',
  'trucare paint sprayer': 'https://static.asianpaints.com/content/dam/asian_paints/products/Tools/packshots/mech-tools/8057AP71122-asian-paints.png',
  'trucare economy putty mixer': 'https://static.asianpaints.com/content/dam/asian_paints/products/Tools/packshots/mech-tools/5057HO56122-asian-paints.png',
};

/**
 * Upgrades supported third-party CDN parameters (Berger Paints, Unsplash, IndiaMART,
 * Birla White, Justdial, Flipkart) to verified full-resolution native variants
 * without altering the underlying authentic product photo.
 */
export function upgradeCdnImageUrl(url?: string): string {
  if (!url) return '';
  let upgraded = url;
  if (upgraded.includes('/assets/aistudio/')) {
    upgraded = upgraded.replace(/\.(png|jpe?g)$/i, '.webp');
  }
  if (upgraded.includes('images.bergerpaints.com')) {
    upgraded = upgraded
      .replace(/width=\d+/g, 'width=800')
      .replace(/quality=\d+/g, 'quality=82');
  }
  if (upgraded.includes('images.unsplash.com')) {
    upgraded = upgraded
      .replace(/([?&])w=\d+\b/g, '$1w=800')
      .replace(/([?&])q=\d+\b/g, '$1q=75');
  }
  if (
    upgraded.includes('5.imimg.com') &&
    /-500x500\.(jpe?g|png|webp)$/i.test(upgraded) &&
    !upgraded.includes('/3923053/')
  ) {
    upgraded = upgraded.replace(/-500x500\.(jpe?g|png|webp)$/i, '-1000x1000.$1');
  }
  if (upgraded.includes('www.birlawhite.com/_next/image')) {
    const match = upgraded.match(/[?&]url=([^&]+)/);
    if (match?.[1]) {
      try {
        upgraded = decodeURIComponent(match[1]);
      } catch {
        // Keep original URL if decoding fails
      }
    }
  }
  if (upgraded.includes('content.jdmagicbox.com')) {
    upgraded = upgraded.replace(/Resize=\(360,360\)/g, 'Resize=(600,600)');
  }
  if (upgraded.includes('rukminim2.flixcart.com/image/480/640/')) {
    upgraded = upgraded.replace('/image/480/640/', '/image/832/832/');
  }
  return upgraded;
}
