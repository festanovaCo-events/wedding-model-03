import { WEDDING_INFO } from '../../shared/constants/identity/wedding.constant';

const ceremony = WEDDING_INFO.events.ceremony;
const party = WEDDING_INFO.events.party;

export const MODEL_03_INFO = {
  hero: {
    kicker: "We're getting married",
    musicHint: 'Please play music during your visit',
  },

  bigDay: {
    title: 'The Big Day',
    ceremony: {
      title: ceremony.title,
      cta: 'View Location',
    },
    reception: {
      title: party.title,
      cta: 'View Location',
    },
  },

  timeline: {
    title: 'Timeline',
    rings: 'Ceremony',
    camera: 'Photos & Cocktails',
    dinner: 'Dinner',
    music: 'Dancing & Party',
    sparkle: 'Sparkler Send-off',
  },

  dressCode: WEDDING_INFO.sections.dressCode,
  gifts: WEDDING_INFO.sections.gifts,
  guestInfo: WEDDING_INFO.sections.guestInfo,
  quote: WEDDING_INFO.quote.text,
  instagram: {
    title: WEDDING_INFO.sections.instagram.title,
    description: WEDDING_INFO.sections.instagram.description,
    buttonText: WEDDING_INFO.sections.instagram.buttonText,
  },

  rsvp: {
    title: 'RSVP',
    text: 'Kindly confirm your attendance by',
    buttonText: "Yes, I'll be there!",
  },

  confirmationGuide: {
    title: 'No olvides confirmar tu asistencia',
    text: 'Tu confirmación nos ayuda a organizar todo. Solo te tomará un momento.',
    confirmButton: 'Confirmar asistencia',
    laterButton: 'Más tarde',
  },

  closing: {
    thankYou: 'Thank you!',
    signature: 'With love,',
  },
} as const;
