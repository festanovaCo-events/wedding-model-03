import { WEDDING_INFO } from '../shared/constants/identity/wedding.constant';
import { formatModelTime } from '../shared/utils/wedding-datetime';

const ceremony = WEDDING_INFO.events.ceremony;
const party = WEDDING_INFO.events.party;

export type Model03TimelineIcon = 'rings' | 'camera' | 'dinner' | 'music' | 'sparkle';

export interface Model03TimelineItem {
  time: string;
  label: string;
  icon: Model03TimelineIcon;
}

export const MODEL_03_INFO = {
  hero: {
    kicker: "We're getting married",
    title: WEDDING_INFO.couple.fullName,
    brideName: WEDDING_INFO.couple.wifeName,
    groomName: WEDDING_INFO.couple.husbandName,
    date: WEDDING_INFO.dates.dottedDate,
    weekday: WEDDING_INFO.dates.weekday,
    monogram: WEDDING_INFO.couple.monogram,
    musicHint: 'Please play music during your visit',
    photoAlt: `${WEDDING_INFO.couple.wifeName} y ${WEDDING_INFO.couple.husbandName}`,
  },

  images: {
    hero: WEDDING_INFO.assets.heroImage,
    footer: WEDDING_INFO.assets.footerImage,
    leaf: WEDDING_INFO.assets.leaf,
    wreath: WEDDING_INFO.assets.wreath,
    flourish: 'assets/images/flourish.png',
    qr: WEDDING_INFO.assets.qrContribute,
  },

  music: {
    title: WEDDING_INFO.music.title,
    artist: WEDDING_INFO.music.artist,
  },

  bigDay: {
    title: 'The Big Day',
    ceremony: {
      title: ceremony.title,
      time: ceremony.time,
      place: ceremony.place,
      address: ceremony.address,
      mapsUrl: ceremony.mapsUrl,
      cta: 'View Location',
    },
    reception: {
      title: party.title,
      time: party.time,
      place: party.place,
      address: party.address,
      mapsUrl: party.mapsUrl,
      cta: 'View Location',
    },
  },

  timeline: {
    title: 'Timeline',
    items: [
      { time: formatModelTime(ceremony.startsAt), label: 'Ceremony', icon: 'rings' },
      { time: '5:00 PM', label: 'Photos & Cocktails', icon: 'camera' },
      { time: formatModelTime(party.startsAt), label: 'Dinner', icon: 'dinner' },
      { time: '7:30 PM', label: 'Dancing & Party', icon: 'music' },
      { time: '11:00 PM', label: 'Sparkler Send-off', icon: 'sparkle' },
    ] as const satisfies readonly Model03TimelineItem[],
  },

  dressCode: WEDDING_INFO.sections.dressCode,
  gifts: WEDDING_INFO.sections.gifts,
  guestInfo: WEDDING_INFO.sections.guestInfo,
  quote: WEDDING_INFO.quote.text,
  instagram: WEDDING_INFO.sections.instagram,

  rsvp: {
    title: 'RSVP',
    text: 'Kindly confirm your attendance by',
    deadline: WEDDING_INFO.confirmation.deadlineBanner,
    buttonText: "Yes, I'll be there!",
    responded: {
      confirmed: {
        kicker: 'GRACIAS',
        title: 'Ya confirmaste tu asistencia',
        text: 'Estamos emocionados de celebrar contigo este día especial.',
        guestsLabel: 'Invitados confirmados',
      },
      declined: {
        kicker: 'RESPUESTA RECIBIDA',
        title: 'Has confirmado que no asistirás',
        text: 'Lamentamos que no puedas acompañarnos. ¡Esperamos verte en otra ocasión especial!',
      },
      error: {
        kicker: 'AVISO',
        title: 'Algo salió mal',
        text: 'No pudimos cargar tu información de invitación en este momento.',
        hint: 'Intenta recargar la página o contacta al organizador del evento.',
      },
    },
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
    names: WEDDING_INFO.couple.fullName,
    photoAlt: `${WEDDING_INFO.couple.wifeName} y ${WEDDING_INFO.couple.husbandName}`,
  },
};
