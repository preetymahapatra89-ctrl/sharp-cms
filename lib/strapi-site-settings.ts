import { API_ENDPOINTS } from '../constants/api';

const STRAPI_URL = process.env.STRAPI_URL;

export async function getSiteSettings(preview = false) {
  try {
    const url = preview
      ? `${STRAPI_URL}${API_ENDPOINTS.SITE_SETTINGS}?populate=*&publicationState=preview`
      : `${STRAPI_URL}${API_ENDPOINTS.SITE_SETTINGS}?populate=*`;

    const res = await fetch(url, {
      cache: preview ? 'no-store' : 'force-cache',
    });
    if (!res.ok) {
      throw new Error('Strapi fetch site settings API error.');
    }
    return res.json();
  } catch {
    throw new Error('Failed to fetch site settings.');
  }
}
