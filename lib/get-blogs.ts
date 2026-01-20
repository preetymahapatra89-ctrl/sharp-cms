import { notFound } from 'next/navigation';
import { BlogPosts } from '@/types/BlogPosts';
import { API_ENDPOINTS } from '../constants/api';

const STRAPI_URL = process.env.STRAPI_URL;
const STRAPI_API_TOKEN = process.env.STRAPI_API_TOKEN;

interface StrapiResponse<T> {
  data: T[];
  meta: {
    pagination: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
}

export async function getBlogPosts(page = 1, pageSize = 5, search = '') {
  try {
    const query = new URLSearchParams({
      'pagination[page]': page.toString(),
      'pagination[pageSize]': pageSize.toString(),
      sort: 'publishedAt:desc',
    });

    if (search) {
      query.append('filters[title][$containsi]', search);
    }

    const res = await fetch(`${STRAPI_URL}${API_ENDPOINTS.BLOGS}?${query.toString()}`, {
      cache: 'no-store',
      headers: {
        Authorization: `Bearer ${STRAPI_API_TOKEN}`,
      },
    });

    // API failure → 404 page
    if (!res.ok) {
      throw new Error('Strapi fetch blogs API error');
    }

    const data: StrapiResponse<BlogPosts> = await res.json();

    // No data → 404 page
    if (!data?.data || data.data.length === 0) {
      notFound();
    }

    return {
      blogs: data.data,
      pagination: data.meta.pagination,
    };
  } catch {
    throw new Error('Failed to fetch blog posts');
  }
}
