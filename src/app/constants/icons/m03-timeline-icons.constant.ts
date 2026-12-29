import Camera01Icon from '@hugeicons/core-free-icons/Camera01Icon';
import MusicNote01Icon from '@hugeicons/core-free-icons/MusicNote01Icon';
import Restaurant01Icon from '@hugeicons/core-free-icons/Restaurant01Icon';
import SparklesIcon from '@hugeicons/core-free-icons/SparklesIcon';
import WeddingIcon from '@hugeicons/core-free-icons/WeddingIcon';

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
