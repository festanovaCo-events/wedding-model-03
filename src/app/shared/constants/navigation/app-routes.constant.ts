import { MODEL_IDENTITY } from '../identity/model-identity.constant';

const expiredSegment = 'expired';

export const APP_ROUTES = {
  home: '/',
  expired: `/${expiredSegment}`,
} as const;

export const APP_ROUTE_PATHS = {
  expired: expiredSegment,
} as const;

export const INVITATION_PREVIEW_PATH = MODEL_IDENTITY.baseHref.replace(/\/$/, '');

export const PREVIEW_QUERY_PARAM = 'preview';
export const PREVIEW_QUERY_VALUE = '1';
export const TOKEN_QUERY_PARAM = 'token';
