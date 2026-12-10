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
  // Originals Will sent on 2026-12-10
  wallHandstand: { src: "/media/wall-handstand.webp", alt: "Will holding a handstand against a gym wall", w: 768, h: 1024 },
  sunValley: { src: "/media/sun-valley.webp", alt: "Will laughing mid-climb at the 29029 in Sun Valley with two friends", w: 1600, h: 1067 },
  gondola: { src: "/media/gondola.webp", alt: "Will posing with hiking poles under a gondola line at the 29029", w: 1190, h: 885 },
  kbHandstand: { src: "/media/kb-handstand.webp", alt: "Will in a one-arm handstand on a kettlebell", w: 1147, h: 1600 },
  ironman: { src: "/media/ironman.webp", alt: "Will crossing the Ironman 70.3 Omaha finish line", w: 640, h: 960 },
  attic: { src: "/media/attic.webp", alt: "Will standing in a timber-frame loft before a mobility session, mats and balls laid out", w: 1200, h: 1600 },
  ikmf: { src: "/media/ikmf.webp", alt: "Will with two kettlebells overhead at the IKMF Games", w: 1290, h: 1407 },
  tedx: { src: "/media/tedx.webp", alt: "Will on stage at TEDxOmaha 2024", w: 1289, h: 1570 },
  bjj: { src: "/media/bjj.webp", alt: "Will flexing on the mats at his jiu-jitsu gym", w: 472, h: 1024 },
  windmill: { src: "/media/windmill.webp", alt: "Will in a kettlebell windmill, barefoot in a gym", w: 1440, h: 1440 },
  tree: { src: "/media/tree.webp", alt: "Will hanging upside down from a tree", w: 768, h: 1024 },
};

// YouTube videos from the old site, in its order. Titles unknown until Will
// confirms; the first is used as the featured routine.
export const YOUTUBE_IDS = ["29i_LRfYrG0", "7Sd0mGb8Bys", "lHyYJV0B2Nc", "ebOKjcJl4UU"];
export const TEDX_ID = "iZTsKFY9tUY";
// Two more videos Will sent on 2026-12-10 (titles pending)
export const WILL_VIDEO_IDS = ["FAvbhilJy2A", "KrKNhylhej8"];
export const CARSON_ARTICLE = "https://www.carsongroup.com/insights/blog/will-morales-and-ron-carson-health-happiness-resilience/";

// The order photos fill the zoom grid (14 tiles).
export const GRID_PHOTOS = [
  MEDIA.sunValley, MEDIA.ikmf, MEDIA.thumb9090, MEDIA.tree, MEDIA.bjj,
  MEDIA.ironman, MEDIA.wallHandstand, MEDIA.windmill, MEDIA.tedx, MEDIA.gondola,
  MEDIA.attic, MEDIA.vest, MEDIA.gravel, MEDIA.camp,
];
