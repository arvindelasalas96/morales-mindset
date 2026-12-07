// Media pulled from Will's old site (moralesmindset.com, "Strength and Skill
// by Will") on 2026-12-08 as placeholders. Replace with originals from Will.
// All files in public/media. Alt text describes what is in the picture.

export const MEDIA = {
  poster: { src: "/media/intro-poster.webp", alt: "Will in his home gym, talking to camera", w: 802, h: 1426 },
  handstand: { src: "/media/handstand.webp", alt: "Will doing a handstand on a log by a lake", w: 1270, h: 952 },
  camp: { src: "/media/camp.webp", alt: "Will kneeling with his daughter at a campsite", w: 1270, h: 952 },
  vest: { src: "/media/vest.webp", alt: "Will in a weighted vest on a trail with a friend", w: 952, h: 1269 },
  tri: { src: "/media/tri.webp", alt: "Will in a wetsuit at a triathlon transition area", w: 952, h: 1269 },
  yurt: { src: "/media/yurt.webp", alt: "Will in a cowboy hat inside a yurt before a session", w: 1270, h: 952 },
  gravel: { src: "/media/gravel.webp", alt: "Will on a gravel road run in Nebraska", w: 1270, h: 952 },
  garage: { src: "/media/garage.webp", alt: "Will mid-breath in his garage gym", w: 896, h: 1345 },
  thumb9090: { src: "/media/thumb-9090.webp", alt: "Will demonstrating the 90-90 hip position", w: 1568, h: 722 },
  thumbBand: { src: "/media/thumb-band.webp", alt: "Will demonstrating band stretches in a gym", w: 1403, h: 840 },
  logo: { src: "/media/logo.webp", alt: "Strength and Skill by Will logo", w: 512, h: 512 },
};

// YouTube videos from the old site, in its order. Titles unknown until Will
// confirms; the first is used as the featured routine.
export const YOUTUBE_IDS = ["29i_LRfYrG0", "7Sd0mGb8Bys", "lHyYJV0B2Nc", "ebOKjcJl4UU"];

// The order photos fill the zoom grid (14 tiles).
export const GRID_PHOTOS = [
  MEDIA.vest, MEDIA.gravel, MEDIA.thumb9090, MEDIA.yurt, MEDIA.garage,
  MEDIA.camp, MEDIA.tri, MEDIA.thumbBand, MEDIA.handstand, MEDIA.poster,
  MEDIA.yurt, MEDIA.vest, MEDIA.gravel, MEDIA.tri,
];
