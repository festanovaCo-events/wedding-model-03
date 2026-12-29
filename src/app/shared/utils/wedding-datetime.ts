const TIME_ZONE = 'America/Bogota';

interface ZonedParts {
  year: number;
  month: number;
  day: number;
  monthName: string;
}

function readZonedParts(iso: string): ZonedParts {
  const date = new Date(iso);
  const values = new Map(
    new Intl.DateTimeFormat('es-CO', {
      timeZone: TIME_ZONE,
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
      .formatToParts(date)
      .map((part) => [part.type, part.value]),
  );

  return {
    year: Number(values.get('year')),
    month: Number(
      new Intl.DateTimeFormat('en-US', { timeZone: TIME_ZONE, month: 'numeric' }).format(date),
    ),
    day: Number(values.get('day')),
    monthName: values.get('month') ?? '',
  };
}

export function toGoogleCalendarStamp(iso: string): string {
  return new Date(iso).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
}

export function formatLongDate(iso: string): string {
  const parts = readZonedParts(iso);
  return `${parts.day} de ${parts.monthName} de ${parts.year}`;
}

export function formatBannerDate(iso: string): string {
  return paddedCalendarDate(iso, '.');
}

export function formatDottedDate(iso: string): string {
  return paddedCalendarDate(iso, ' . ');
}

export function formatModelTime(iso: string): string {
  return new Intl.DateTimeFormat('en-US', {
    timeZone: TIME_ZONE,
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(new Date(iso));
}

export function weddingEventCalendarUrl(input: {
  eventTitle: string;
  wifeName: string;
  husbandName: string;
  startsAt: string;
  endsAt: string;
  location: string;
  details: string;
}): string {
  return buildGoogleCalendarUrl({
    title: `Boda de ${input.wifeName} y ${input.husbandName} (${input.eventTitle})`,
    startsAt: input.startsAt,
    endsAt: input.endsAt,
    location: input.location,
    details: input.details,
  });
}

export function buildGoogleCalendarUrl(input: {
  title: string;
  startsAt: string;
  endsAt: string;
  location: string;
  details: string;
}): string {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: input.title,
    dates: `${toGoogleCalendarStamp(input.startsAt)}/${toGoogleCalendarStamp(input.endsAt)}`,
    details: input.details,
    location: input.location,
    sf: 'true',
    output: 'xml',
  });

  return `https://calendar.google.com/calendar/render?${params.toString().replace('%2F', '/')}`;
}

export function instagramExploreUrl(hashtag: string): string {
  const tag = hashtag.startsWith('#') ? hashtag.slice(1) : hashtag;
  return `https://www.instagram.com/explore/tags/${encodeURIComponent(tag)}/`;
}

function paddedCalendarDate(iso: string, separator: string): string {
  const parts = readZonedParts(iso);
  const day = String(parts.day).padStart(2, '0');
  const month = String(parts.month).padStart(2, '0');
  return `${day}${separator}${month}${separator}${parts.year}`;
}
