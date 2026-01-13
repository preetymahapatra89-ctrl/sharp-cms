const STRAPI_URL = process.env.STRAPI_URL;
const STRAPI_API_TOKEN = process.env.STRAPI_API_TOKEN;
import { BlogPosts } from '@/types/BlogPosts';

interface StrapiResponse<T> {
  data: T[];
}

export async function getBlogPosts(): Promise<BlogPosts[]> {
  try {
    const res = await fetch(`${STRAPI_URL}/api/blog-posts-plural?populate=*`, {
      headers: {
        Authorization: `Bearer ${STRAPI_API_TOKEN}`,
      },
      cache: 'no-store', // or revalidate: 60
    });

    if (!res.ok) {
      throw new Error('Failed to fetch blog-posts');
    }
    const json: StrapiResponse<BlogPosts> = await res.json();
    return json.data;
  } catch (err) {
    console.log(err);
    return [];
  }
}
