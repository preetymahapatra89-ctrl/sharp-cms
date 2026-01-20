import { API_ENDPOINTS } from '../constants/api';
import { notFound } from 'next/navigation';

const STRAPI_URL = process.env.STRAPI_URL;

export async function getMember(documentId: string) {
  try {
    const res = await fetch(`${STRAPI_URL}${API_ENDPOINTS.MEMBERS}/${documentId}?populate=*`, {
      cache: 'no-store', // or revalidate: 60
    });

    if (!res.ok) {
      throw new Error('Strapi fetch member details API error.');
    }
    const json = await res.json();
    // No data → 404 page
    if (!json?.data || json.data.length === 0) {
      notFound();
    }
    return json.data;
  } catch {
    throw new Error('Failed to fetch member details.');
  }
}
