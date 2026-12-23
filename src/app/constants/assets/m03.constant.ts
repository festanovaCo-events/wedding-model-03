import { WEDDING_INFO } from '../../shared/constants/identity/wedding.constant';

export const MODEL_03_ASSETS = {
  images: {
    hero: WEDDING_INFO.assets.heroImage,
    footer: WEDDING_INFO.assets.footerImage,
    leaf: WEDDING_INFO.assets.leaf,
    wreath: WEDDING_INFO.assets.wreath,
    flourish: 'assets/images/flourish.png',
    qr: WEDDING_INFO.assets.qrContribute,
  },
} as const;
