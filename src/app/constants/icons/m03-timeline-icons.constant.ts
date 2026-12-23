import {
  Camera01Icon,
  MusicNote01Icon,
  Restaurant01Icon,
  SparklesIcon,
  WeddingIcon,
} from '@hugeicons/core-free-icons';

export const MODEL_03_TIMELINE_ICON_KEYS = [
  'rings',
  'camera',
  'dinner',
  'music',
  'sparkle',
] as const;

export type Model03TimelineIcon = (typeof MODEL_03_TIMELINE_ICON_KEYS)[number];

export const MODEL_03_TIMELINE_ICONS: Record<Model03TimelineIcon, typeof WeddingIcon> = {
  rings: WeddingIcon,
  camera: Camera01Icon,
  dinner: Restaurant01Icon,
  music: MusicNote01Icon,
  sparkle: SparklesIcon,
};
