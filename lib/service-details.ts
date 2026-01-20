import { API_ENDPOINTS } from '../constants/api';
import { notFound } from 'next/navigation';
const STRAPI_URL = process.env.STRAPI_URL;

export async function getService(slug: string) {
  try {
    const res = await fetch(
      `${STRAPI_URL}${API_ENDPOINTS.SERVICES}?filters[slug][$eq]=${slug}&populate=*`,
      {
        cache: 'no-store', // or revalidate: 60
      }
    );

    if (!res.ok) {
      throw new Error('Strapi fetch service details API error.');
    }
    const json = await res.json();
    // No data → 404 page
    if (!json?.data || json.data.length === 0) {
      notFound();
    }
    return json.data[0];
  } catch {
    throw new Error('Failed to fetch service details.');
  }
}
