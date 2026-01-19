import { getSiteSettings } from '../lib/strapi-site-settings';
import ThemeToggle from './ThemeToggle';

export default async function Footer() {
  const settings = await getSiteSettings();
  return (
    <footer
      className="fixed bottom-0 left-0 w-full bg-gray-800 text-white text-center px-4 py-2"
      aria-label="Site footer"
    >
      {settings.data.footer_text}

      <div className="float-end">
        <ThemeToggle />
      </div>
    </footer>
  );
}
