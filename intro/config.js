/* Intro flow settings.
   A/B TEST: abTest.enabled = true serves one of two narration cuts per visitor (50/50, remembered in localStorage).
   Set abTest.enabled = false to go back to the single fallback video below (videoSrc / poster / captions).
   To change the split, edit abTest.split (percent for each variant; they should add up to 100).
   Counts are anonymous tallies kept on the free Abacus counter service (no cookies, no personal data).
   Results page: /ab-results/ (not linked from the site). Test override: add ?variant=cartoon or ?variant=realistic (not counted). */
window.GG_INTRO = {
  /* Fallback single video (used when abTest.enabled is false). This is the earlier "covering" cut. */
  videoSrc: "media/btmu-narrated-covering.mp4",
  poster: "media/btmu-poster-covering.jpg",
  captions: "media/btmu-narration.vtt",
  mapUrl: "../map/?from=intro",
  abTest: {
    enabled: true,
    id: "intro-video-v1",
    split: { cartoon: 50, realistic: 50 },
    storageKey: "gg-ab-intro-video-v1",
    variants: {
      cartoon:   { label: "Cartoon/comic",  videoSrc: "media/btmu-narrated-cartoon.mp4",   poster: "media/btmu-poster-cartoon.jpg",   captions: "media/btmu-narration.vtt" },
      realistic: { label: "Realistic",      videoSrc: "media/btmu-narrated-realistic.mp4", poster: "media/btmu-poster-realistic.jpg", captions: "media/btmu-narration.vtt" }
    },
    counter: { base: "https://abacus.jasoncameron.dev", namespace: "goldenguild-intro-ab1", prodHost: "jpn8rvvr55-crypto.github.io" }
  }
};
