import { getSiteSettings } from '../lib/strapi-site-settings';

export default async function Footer() {
  const settings = await getSiteSettings();
  return (
    <footer className="fixed bottom-0 left-0 w-full bg-gray-800 text-white text-center p-4">
      {settings.data.footer_text}
    </footer>
  );
}
