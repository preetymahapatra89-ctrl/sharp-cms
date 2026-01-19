import Image from 'next/image';
import { getSiteSettings } from '../lib/strapi-site-settings';
import NavMenu from './NavMenu';
const STRAPI_URL = process.env.STRAPI_URL;

export default async function Header() {
  const settings = await getSiteSettings();

  return (
    <header
      className="sticky top-0 z-50
                 flex flex-col md:flex-row
                 md:items-center md:justify-between
                 gap-3
                 px-4 md:px-12 py-3
                 bg-yellow-400 border-b-4 border-blue-700 shadow-md"
      aria-label="Site header"
    >
      {/* LEFT */}
      <div className="flex items-center justify-between w-full md:w-auto">
        <div className="flex items-center gap-x-3">
          <Image
            src={`${STRAPI_URL}${settings.data.Logo.formats.thumbnail.url}`}
            alt="Website Logo"
            width={96}
            height={96}
            className="w-14 h-14 md:w-24 md:h-24 object-contain"
            unoptimized
          />

          <div className="flex flex-col">
            <h1 className="text-base md:text-2xl font-extrabold text-blue-700 leading-tight">
              {settings.data.company_name}
            </h1>
            <p className="text-xs md:text-sm text-blue-900 opacity-80">
              {settings.data.company_tagline}
            </p>
          </div>
        </div>

        {/* MOBILE MENU BUTTON */}
        <div className="flex items-center gap-3">
          <NavMenu aria-label="Open navigation menu" />
        </div>
      </div>

      {/* DESKTOP NAV */}
      <nav className="hidden md:block" aria-label="Primary navigation">
        <ul className="flex items-center gap-6">
          {['/', '/about', '/services', '/blog', '/contact'].map((path, i) => (
            <li
              key={path}
              aria-label={`Go to ${['Home', 'About', 'Services', 'Blog', 'Contact'][i]} page`}
            >
              <a href={path} className="font-semibold text-blue-800 hover:text-blue-600 transition">
                {['Home', 'About', 'Services', 'Blog', 'Contact'][i]}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
