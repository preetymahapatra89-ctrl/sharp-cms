const STRAPI_URL = process.env.STRAPI_URL;
const STRAPI_API_TOKEN = process.env.STRAPI_API_TOKEN;
import { API_ENDPOINTS } from '../constants/api';

interface StrapiResponse<T> {
  data: T[];
}
export async function getBlogPosts(page = 1, pageSize = 5, search = '') {
  const query = new URLSearchParams({
    'pagination[page]': page.toString(),
    'pagination[pageSize]': pageSize.toString(),
    sort: 'publishedAt:desc',
  });

  if (search) {
    query.append('filters[title][$containsi]', search);
  }

  const res = await fetch(`${process.env.STRAPI_URL}${API_ENDPOINTS.BLOGS}?${query.toString()}`, {
    cache: 'no-store',
  });

  const data = await res.json();

  return {
    blogs: data.data,
    pagination: data.meta.pagination,
  };
}
