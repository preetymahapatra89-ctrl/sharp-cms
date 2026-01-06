const STRAPI_URL = process.env.STRAPI_URL;

export async function getService(slug: string) {
  try {
    const res = await fetch(
      `${STRAPI_URL}/api/services-plural?filters[slug][$eq]=${slug}&populate=*`,
      {
        cache: 'no-store', // or revalidate: 60
      }
    );

    if (!res.ok) {
      return null;
    }
    const json = await res.json();
    return json.data?.[0] || null;
  } catch (err) {
    console.log(err);
  }
}
