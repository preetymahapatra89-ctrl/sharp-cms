const STRAPI_URL = process.env.STRAPI_URL;

export async function getSiteSettings(preview = false) {
  try {
    const url = preview
      ? `${STRAPI_URL}/api/site-settings-singular?populate=*&publicationState=preview`
      : `${STRAPI_URL}/api/site-settings-singular?populate=*`;

    const res = await fetch(url, {
      cache: preview ? 'no-store' : 'force-cache',
    });
    console.log(res);
    if (!res.ok) {
      throw new Error('Failed to fetch site settings');
    }
    return res.json();
  } catch (err) {
    console.log(err);
  }
}
