/* Intro flow settings.
   A/B TEST: abTest.enabled = true serves one of two narration cuts per visitor (50/50, remembered in localStorage).
   Set abTest.enabled = false to go back to the single fallback video below (videoSrc / poster / captions).
   To change the split, edit abTest.split (percent for each variant; they should add up to 100).
   Counts are anonymous tallies kept on the free Abacus counter service (no cookies, no personal data).
   Results page: /ab-results/ (not linked from the site). Test override: add ?variant=cartoon or ?variant=realistic (not counted). */
window.GG_INTRO = {
  /* Single video (used when abTest.enabled is false): latest premium cinematic hockey/basketball alternating cut, v2, cleaned as v3, crawl transitions kept and eased as v5 (owner, Dec 11 2026 1:04 PM CT; cleanup 2:01 PM CT; natural flow 4:30 PM CT). */
  videoSrc: "media/btmu-narrated-premium-v5.mp4",
  poster: "media/btmu-poster-premium-v5.jpg",
  captions: "media/btmu-narration.vtt",
  mapUrl: "../map/?from=intro",
  abTest: {
    enabled: true,
    id: "intro-video-v2",
    split: { cartoon: 50, realistic: 50 },
    storageKey: "gg-ab-intro-video-v2",
    variants: {
      cartoon:   { label: "Cartoon/comic",  videoSrc: "media/btmu-narrated-cartoon.mp4",   poster: "media/btmu-poster-cartoon.jpg",   captions: "media/btmu-narration.vtt" },
      realistic: { label: "Realistic",      videoSrc: "media/btmu-narrated-premium-v5.mp4", poster: "media/btmu-poster-premium-v5.jpg", captions: "media/btmu-narration.vtt" }
    },
    counter: { base: "https://abacus.jasoncameron.dev", namespace: "goldenguild-intro-ab2", prodHosts: ["goldenguildusa.com", "www.goldenguildusa.com", "jpn8rvvr55-crypto.github.io"] },
    previous: { id: "intro-video-v1", namespace: "goldenguild-intro-ab1", prodHosts: ["jpn8rvvr55-crypto.github.io"] }
  }
};
