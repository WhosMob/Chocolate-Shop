import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function Footer() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language?.split('-')[0] || 'en';

  return (
    <footer className="bg-cocoa-800 dark:bg-cocoa-950 text-cream-200 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link to={`/${lang}`} className="flex items-center gap-2.5 mb-4 min-h-[44px]">
              <span className="text-2xl">🍫</span>
              <span className="font-display text-xl font-semibold text-cream-50 tracking-wide">
                Maison
              </span>
            </Link>
            <p className="text-cocoa-300 text-sm leading-relaxed max-w-xs">
              {t('footer.description')}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-sm font-semibold text-cream-50 uppercase tracking-wider mb-4">
              {t('footer.quickLinks')}
            </h3>
            <ul className="space-y-1">
              {[
                { to: `/${lang}`, label: t('nav.home') },
                { to: `/${lang}/products`, label: t('nav.shop') },
                { to: `/${lang}/cart`, label: t('nav.cart') },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-cocoa-300 text-sm hover:text-cream-50 transition-colors inline-flex items-center py-2 min-h-[44px]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="font-display text-sm font-semibold text-cream-50 uppercase tracking-wider mb-4">
              {t('footer.categories')}
            </h3>
            <ul className="space-y-1">
              {[t('footer.darkChocolate'), t('footer.milkChocolate'), t('footer.whiteChocolate')].map(
                (cat) => (
                  <li key={cat}>
                    <Link
                      to={`/${lang}/products`}
                      className="text-cocoa-300 text-sm hover:text-cream-50 transition-colors inline-flex items-center py-2 min-h-[44px]"
                    >
                      {cat}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display text-sm font-semibold text-cream-50 uppercase tracking-wider mb-4">
              {t('footer.contact')}
            </h3>
            <ul className="space-y-3 text-cocoa-300 text-sm">
              <li>
                <a href="mailto:" className="hover:text-cream-50 transition-colors py-2 inline-block min-h-[44px]">
                  contact email
                </a>
              </li>
              <li>
                <a href="tel:+98" className="hover:text-cream-50 transition-colors py-2 inline-block min-h-[44px]">
                  +98 0000
                </a>
              </li>
              <li className="py-2">
                123 
                <br />
                Address
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-cocoa-700 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-cocoa-400 text-xs">
            &copy; {new Date().getFullYear()} hehe {t('footer.rights')}
          </p>
          <div className="flex items-center gap-2 sm:gap-6">
            <a href="#" className="text-cocoa-400 text-xs hover:text-cream-50 transition-colors py-2 min-h-[44px] inline-flex items-center">
              {t('footer.privacy')}
            </a>
            <a href="#" className="text-cocoa-400 text-xs hover:text-cream-50 transition-colors py-2 min-h-[44px] inline-flex items-center">
              {t('footer.terms')}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
