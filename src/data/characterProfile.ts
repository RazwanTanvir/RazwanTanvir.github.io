export type HairStylePreset = 'short-textured' | 'side-part' | 'wavy-medium' | 'curly-crop';
export type GlassesPreset = 'round' | 'rectangular' | 'none';
export type FacialHairPreset = 'none' | 'light-stubble' | 'trimmed-beard';
export type StudioPetType = 'cat' | 'dog';

export interface CharacterAppearance {
  skinTone: string;
  skinShadow: string;
  hairStyle: HairStylePreset;
  hairColor: string;
  glasses: GlassesPreset;
  glassesColor: string;
  facialHair: FacialHairPreset;
  defaultHoodieColor: string;
  defaultHoodieShade: string;
  pantsColor: string;
  shoeColor: string;
  headphonesColor: string;
  headphonesAccent: string;
  petType: StudioPetType;
}

/**
 * Modular faceless likeness anchors.
 * Tweak any single property here to adjust hairstyle, glasses, beard, skin tone, hoodie, or pet!
 */
export const DEFAULT_CHARACTER_APPEARANCE: CharacterAppearance = {
  skinTone: '#C9936E',
  skinShadow: '#A97350',
  hairStyle: 'short-textured',
  hairColor: '#251F1E',
  glasses: 'round',
  glassesColor: '#2B2523',
  facialHair: 'trimmed-beard',
  defaultHoodieColor: '#6E8B6B', // Botanical Sage hoodie harmonizing with cream/walnut/terracotta/teal
  defaultHoodieShade: '#536E50',
  pantsColor: '#36302E',
  shoeColor: '#C86D51',
  headphonesColor: '#2E2A28',
  headphonesAccent: '#C86D51',
  petType: 'cat',
};

export type WardrobeOutfitId =
  | 'default'
  | 'python-pyspark'
  | 'sql-data-qa'
  | 'ts-react'
  | 'java-spring';

export type WardrobeHatId = 'none' | 'ms-cs-baylor';

export interface WardrobeOutfitStyle {
  id: WardrobeOutfitId;
  label: string;
  primaryColor: string;
  shadeColor: string;
  trimColor: string;
  style: 'hoodie' | 'chore-coat' | 'jacket' | 'overshirt';
}

export const WARDROBE_OUTFITS: Record<WardrobeOutfitId, WardrobeOutfitStyle> = {
  default: {
    id: 'default',
    label: 'Studio Sage Hoodie',
    primaryColor: DEFAULT_CHARACTER_APPEARANCE.defaultHoodieColor,
    shadeColor: DEFAULT_CHARACTER_APPEARANCE.defaultHoodieShade,
    trimColor: '#F6EFE6',
    style: 'hoodie',
  },
  'python-pyspark': {
    id: 'python-pyspark',
    label: 'Python & PySpark Coat',
    primaryColor: '#1F7A7A',
    shadeColor: '#155858',
    trimColor: '#F4B860',
    style: 'chore-coat',
  },
  'sql-data-qa': {
    id: 'sql-data-qa',
    label: 'SQL & Data Terracotta Jacket',
    primaryColor: '#C86D51',
    shadeColor: '#A14E36',
    trimColor: '#F6EFE6',
    style: 'jacket',
  },
  'ts-react': {
    id: 'ts-react',
    label: 'TypeScript & React Hoodie',
    primaryColor: '#5B7C59',
    shadeColor: '#435F41',
    trimColor: '#D7EDED',
    style: 'hoodie',
  },
  'java-spring': {
    id: 'java-spring',
    label: 'Java & Spring Overshirt',
    primaryColor: '#B57E59',
    shadeColor: '#8C5A3C',
    trimColor: '#FBF7F1',
    style: 'overshirt',
  },
};

export function isWardrobeOutfitId(id: string): id is Exclude<WardrobeOutfitId, 'default'> {
  return id === 'python-pyspark' || id === 'sql-data-qa' || id === 'ts-react' || id === 'java-spring';
}

export function isWardrobeHatId(id: string): id is Exclude<WardrobeHatId, 'none'> {
  return id === 'ms-cs-baylor';
}
