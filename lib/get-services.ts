const STRAPI_URL = process.env.STRAPI_URL;
const STRAPI_API_TOKEN = process.env.STRAPI_API_TOKEN;
import { Service } from '@/types/Service';
import { API_ENDPOINTS } from '../constants/api';
import { notFound } from 'next/navigation';

interface StrapiResponse<T> {
  data: T[];
}

export async function getServices(): Promise<Service[]> {
  try {
    const res = await fetch(`${STRAPI_URL}${API_ENDPOINTS.SERVICES}?populate=*`, {
      headers: {
        Authorization: `Bearer ${STRAPI_API_TOKEN}`,
      },
      cache: 'no-store', // or revalidate: 60
    });

    if (!res.ok) {
      throw new Error('Starpi API failed to fetch services.');
    }
    const json: StrapiResponse<Service> = await res.json();

    // No data → 404 page
    if (!json?.data || json.data.length === 0) {
      notFound();
    }
    return json.data;
  } catch {
    throw new Error('Failed to fetch services.');
  }
}
