const STRAPI_URL = process.env.STRAPI_URL;
const STRAPI_API_TOKEN = process.env.STRAPI_API_TOKEN;
import { Service } from '@/types/Service';
import { API_ENDPOINTS } from '../constants/api';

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
      throw new Error('Failed to fetch services');
    }
    const json: StrapiResponse<Service> = await res.json();
    return json.data;
  } catch (err) {
    console.log(err);
    return [];
  }

  /* const data = await res.json();
  return data.data; */
}
