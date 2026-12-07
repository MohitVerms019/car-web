import { CINEMATIC_CLIPS } from './clips';

export const GALLERY_CATEGORIES = ['All', 'Video', 'Exterior', 'Interior', 'Details', 'Environments'];

export const GALLERY_ITEMS = [
  {
    id: 'vid-hero',
    type: 'video',
    category: 'Video',
    title: 'Chapter 01 — Emergence in Obsidian Studio',
    caption:
      'Champagne-gold and exposed forged-carbon silhouette emerging from obsidian shadow as ice-white LED blades ignite.',
    src: '/videos/aurora-hero.mp4',
    poster: '/images/aurora-studio.jpg',
    alt: 'AURORA hypercar emerging from darkness in studio video',
    duration: 'Loop',
  },
  {
    id: 'vid-doors',
    type: 'video',
    category: 'Video',
    title: 'Chapter 02 — Dihedral Doors Articulation',
    caption:
      'A-pillar dihedral doors lift outward and upward inside the obsidian studio, revealing the espresso leather cockpit.',
    src: '/videos/aurora-doors.mp4',
    poster: '/images/aurora-cockpit.jpg',
    alt: 'AURORA dihedral doors opening in studio video',
    duration: 'Loop',
  },
  {
    id: 'vid-engine',
    type: 'video',
    category: 'Video',
    title: 'Chapter 03 — V12-E Engine Cover Reveal',
    caption:
      'Louvered carbon-fiber clamshell hinges upward to expose twin intake plenums, titanium X-brace, and 24k gold thermal foil.',
    src: '/videos/aurora-engine.mp4',
    poster: '/images/aurora-powertrain.jpg',
    alt: 'AURORA V12 engine cover opening studio video',
    duration: 'Loop',
  },
  {
    id: 'vid-aero',
    type: 'video',
    category: 'Video',
    title: 'Chapter 04 — Active Rear Wing Deployment',
    caption:
      'Continuous wind-tunnel studio sequence showcasing the active forged-carbon swan-neck rear wing deployment.',
    src: '/videos/aurora-aero.mp4',
    poster: '/images/aurora-aero.jpg',
    alt: 'AURORA active rear wing deployment studio video',
    duration: 'Loop',
  },
  {
    id: 'vid-driving',
    type: 'video',
    category: 'Video',
    title: 'Chapter 05 — Alpine Twilight Run',
    caption:
      'Low-angle rolling study along a damp alpine mountain pass at twilight.',
    src: '/videos/aurora-driving.mp4',
    poster: '/images/aurora-studio.jpg',
    alt: 'AURORA driving on alpine mountain road at twilight video',
    duration: 'Loop',
  },
  {
    id: 'vid-3d-exterior',
    type: 'video',
    category: 'Exterior',
    title: CINEMATIC_CLIPS.exterior.title,
    caption: CINEMATIC_CLIPS.exterior.caption,
    src: CINEMATIC_CLIPS.exterior.src,
    poster: CINEMATIC_CLIPS.exterior.poster,
    alt: CINEMATIC_CLIPS.exterior.alt,
    duration: 'Loop',
  },
  {
    id: 'vid-3d-interior',
    type: 'video',
    category: 'Interior',
    title: CINEMATIC_CLIPS.interior.title,
    caption: CINEMATIC_CLIPS.interior.caption,
    src: CINEMATIC_CLIPS.interior.src,
    poster: CINEMATIC_CLIPS.interior.poster,
    alt: CINEMATIC_CLIPS.interior.alt,
    duration: 'Loop',
  },
  {
    id: 'vid-3d-details',
    type: 'video',
    category: 'Details',
    title: CINEMATIC_CLIPS.details.title,
    caption: CINEMATIC_CLIPS.details.caption,
    src: CINEMATIC_CLIPS.details.src,
    poster: CINEMATIC_CLIPS.details.poster,
    alt: CINEMATIC_CLIPS.details.alt,
    duration: 'Loop',
  },
  {
    id: 'gal-1',
    type: 'image',
    category: 'Environments',
    title: 'Obsidian Atelier — Front Elevation',
    caption:
      'Champagne-gold and exposed carbon-fiber bodywork emerging from shadow under a razor-sharp linear overhead softbox.',
    src: '/images/aurora-studio.jpg',
    alt: 'Photorealistic front-elevation studio photograph of AURORA V12-E with glowing LED blade headlights',
  },
];
