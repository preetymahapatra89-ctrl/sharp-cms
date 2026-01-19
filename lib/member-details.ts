import { API_ENDPOINTS } from '../constants/api';
const STRAPI_URL = process.env.STRAPI_URL;

export async function getMember(documentId: string) {
  try {
    const res = await fetch(`${STRAPI_URL}${API_ENDPOINTS.MEMBERS}/${documentId}?populate=*`, {
      cache: 'no-store', // or revalidate: 60
    });

    if (!res.ok) {
      return null;
    }
    const json = await res.json();
    return json.data || null;
  } catch (err) {
    console.log(err);
  }
}
