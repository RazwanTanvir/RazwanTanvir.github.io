export type ZoneId = 'desk' | 'shelves' | 'wardrobe' | 'wall' | 'contact';
export type CameraFocusId = 'full' | ZoneId;

export interface CameraPreset {
  id: CameraFocusId;
  label: string;
  shortLabel: string;
  shortcut: string;
  description: string;
  /**
   * Edge-safe CSS transform values applied to the 1600x900 StudioCanvas.
   * For any scale s > 1 from center origin, |translate| <= (1 - 1/s) * 50 guarantees
   * zero void/background exposure at all four room edges.
   */
  scale: number;
  translateXPercent: number;
  translateYPercent: number;
  /** Normalized horizontal scroll ratio [0..1] for mobile panoramic snap-pan */
  mobileScrollRatio: number;
}

export const ZONE_ORDER: readonly ZoneId[] = ['desk', 'shelves', 'wardrobe', 'wall', 'contact'];

export const CAMERA_PRESETS: Record<CameraFocusId, CameraPreset> = {
  full: {
    id: 'full',
    label: 'Full Studio',
    shortLabel: 'Studio',
    shortcut: 'Esc',
    description: 'Overview of the entire cozy home studio workspace.',
    scale: 1,
    translateXPercent: 0,
    translateYPercent: 0,
    mobileScrollRatio: 0.45,
  },
  desk: {
    id: 'desk',
    label: 'The Desk',
    shortLabel: 'Desk',
    shortcut: '1',
    description: 'About Razwan, 43" curved ultrawide monitor, architect lamp, and résumé.',
    scale: 1.48,
    translateXPercent: 0,
    translateYPercent: -10,
    mobileScrollRatio: 0.46,
  },
  shelves: {
    id: 'shelves',
    label: 'Project Shelves',
    shortLabel: 'Shelves',
    shortcut: '2',
    description: 'Floating walnut shelves holding curated software & data projects.',
    scale: 1.65,
    translateXPercent: 19.2,
    translateYPercent: 4,
    mobileScrollRatio: 0.04,
  },
  wardrobe: {
    id: 'wardrobe',
    label: 'Skill Wardrobe',
    shortLabel: 'Wardrobe',
    shortcut: '3',
    description: 'Swing-open mid-century wardrobe showcasing skills, tools & credentials.',
    scale: 1.65,
    translateXPercent: -19.2,
    translateYPercent: 1,
    mobileScrollRatio: 0.88,
  },
  wall: {
    id: 'wall',
    label: 'Achievement Wall',
    shortLabel: 'Wall',
    shortcut: '4',
    description: 'Gold-framed awards, publications, trophy ledge & milestone corkboard.',
    scale: 1.62,
    translateXPercent: -4,
    translateYPercent: 16.5,
    mobileScrollRatio: 0.56,
  },
  contact: {
    id: 'contact',
    label: 'Contact & Mailbox',
    shortLabel: 'Contact',
    shortcut: '5',
    description: 'Desk phone, studio wall mailbox, social links, and quick message.',
    scale: 1.62,
    translateXPercent: -18.8,
    translateYPercent: -4,
    mobileScrollRatio: 0.96,
  },
};
