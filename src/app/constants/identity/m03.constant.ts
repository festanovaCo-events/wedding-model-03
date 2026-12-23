import { WEDDING_INFO } from '../../shared/constants/identity/wedding.constant';
import { formatModelTime } from '../../shared/utils/wedding-datetime';

const ceremony = WEDDING_INFO.events.ceremony;
const party = WEDDING_INFO.events.party;

export const MODEL_03_IDENTITY = {
  hero: {
    title: WEDDING_INFO.couple.fullName,
    brideName: WEDDING_INFO.couple.wifeName,
    groomName: WEDDING_INFO.couple.husbandName,
    date: WEDDING_INFO.dates.dottedDate,
    weekday: WEDDING_INFO.dates.weekday,
    monogram: WEDDING_INFO.couple.monogram,
    photoAlt: `${WEDDING_INFO.couple.wifeName} y ${WEDDING_INFO.couple.husbandName}`,
  },

  music: {
    title: WEDDING_INFO.music.title,
    artist: WEDDING_INFO.music.artist,
  },

  bigDay: {
    ceremony: {
      time: ceremony.time,
      place: ceremony.place,
      address: ceremony.address,
      mapsUrl: ceremony.mapsUrl,
    },
    reception: {
      time: party.time,
      place: party.place,
      address: party.address,
      mapsUrl: party.mapsUrl,
    },
  },

  timeline: [
    { time: formatModelTime(ceremony.startsAt), icon: 'rings' },
    { time: '5:00 PM', icon: 'camera' },
    { time: formatModelTime(party.startsAt), icon: 'dinner' },
    { time: '7:30 PM', icon: 'music' },
    { time: '11:00 PM', icon: 'sparkle' },
  ],

  deadline: WEDDING_INFO.confirmation.deadlineBanner,

  instagram: {
    hashtag: WEDDING_INFO.sections.instagram.hashtag,
    url: WEDDING_INFO.sections.instagram.url,
  },

  closing: {
    names: WEDDING_INFO.couple.fullName,
    photoAlt: `${WEDDING_INFO.couple.wifeName} y ${WEDDING_INFO.couple.husbandName}`,
  },
} as const;
