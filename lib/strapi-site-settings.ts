import { API_ENDPOINTS } from '../constants/api';

const STRAPI_URL = process.env.STRAPI_URL;
const STRAPI_API_TOKEN = process.env.STRAPI_API_TOKEN;

export async function getSiteSettings(preview = false) {
  try {
    const url = preview
      ? `${STRAPI_URL}${API_ENDPOINTS.SITE_SETTINGS}?populate=*&publicationState=preview`
      : `${STRAPI_URL}${API_ENDPOINTS.SITE_SETTINGS}?populate=*`;

    const res = await fetch(url, {
      cache: preview ? 'no-store' : 'force-cache',
      headers: {
        Authorization: `Bearer ${STRAPI_API_TOKEN}`,
      },
    });
    if (!res.ok) {
      throw new Error('Strapi fetch site settings API error.');
    }
    return res.json();
  } catch {
    //console.log('sddsghgd');
    throw new Error('Failed to fetch site settings.');
  }
}
