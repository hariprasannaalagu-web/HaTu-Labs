import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Menu, X, ArrowRight } from 'lucide-react';
import { Link, useRouter } from '../lib/router';
import { PRODUCT_NAV_ITEMS, SERVICE_NAV_ITEMS } from '../data/siteContent';
import { BrandMark } from './BrandMark';

export function Navbar() {
  const { pathname } = useRouter();
  const [openDropdown, setOpenDropdown] = useState<'products' | 'services' | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<'products' | 'services' | null>('products');
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setOpenDropdown(null);
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    function handleOutsideClick(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    }
    function handleEscape(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setMobileMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const isProductsActive = pathname.startsWith('/products');
  const isServicesActive = pathname.startsWith('/services');

  const navLinkClass = (active: boolean) =>
    `relative py-1.5 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
      active
        ? 'text-[#171717]'
        : 'text-[#525252] hover:text-[#171717]'
    }`;

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#E5E5E0]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        <Link
          to="/"
          aria-label="HaTu Labs Home"
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F26A21] rounded-md"
        >
          <BrandMark />
        </Link>

        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7"
        >
          <Link to="/" className={navLinkClass(pathname === '/')}>
            Home
          </Link>

          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('products')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              aria-expanded={openDropdown === 'products'}
              aria-haspopup="true"
              onClick={() =>
                setOpenDropdown(openDropdown === 'products' ? null : 'products')
              }
              className={`inline-flex items-center gap-1 cursor-pointer ${navLinkClass(
                isProductsActive
              )}`}
            >
              <span>Products</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  openDropdown === 'products' ? 'rotate-180' : ''
                }`}
              />
            </button>

            {openDropdown === 'products' && (
              <div className="absolute left-0 top-full pt-2 w-80 z-50">
                <div className="bg-white border border-[#E5E5E0] rounded-lg shadow-lg p-2">
                  <div className="px-3 py-1.5 text-xs font-medium text-[#737373]">
                    HaTu Labs Software Products
                  </div>
                  <div className="divide-y divide-[#F0F0EC]">
                    {PRODUCT_NAV_ITEMS.map((item) => {
                      const active = pathname === item.path;
                      return (
                        <Link
                          key={item.path}
                          to={item.path}
                          onClick={() => setOpenDropdown(null)}
                          className={`group flex items-start justify-between gap-3 px-3 py-2.5 rounded-md transition-colors ${
                            active
                              ? 'bg-[#F7F7F5] text-[#171717]'
                              : 'hover:bg-[#F7F7F5] text-[#171717]'
                          }`}
                        >
                          <div>
                            <div className="text-sm font-semibold text-[#171717] group-hover:text-[#F26A21] transition-colors">
                              {item.name}
                            </div>
                            <div className="text-xs text-[#666666] mt-0.5">
                              {item.subtitle}
                            </div>
                          </div>
                          <ArrowRight className="w-4 h-4 text-[#A3A3A3] group-hover:text-[#F26A21] mt-0.5 shrink-0 transition-colors" />
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>

          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('services')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              aria-expanded={openDropdown === 'services'}
              aria-haspopup="true"
              onClick={() =>
                setOpenDropdown(openDropdown === 'services' ? null : 'services')
              }
              className={`inline-flex items-center gap-1 cursor-pointer ${navLinkClass(
                isServicesActive
              )}`}
            >
              <span>Services</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  openDropdown === 'services' ? 'rotate-180' : ''
                }`}
              />
            </button>

            {openDropdown === 'services' && (
              <div className="absolute left-0 top-full pt-2 w-80 z-50">
                <div className="bg-white border border-[#E5E5E0] rounded-lg shadow-lg p-2">
                  <div className="px-3 py-1.5 text-xs font-medium text-[#737373]">
                    Growth & Revenue Systems
                  </div>
                  {SERVICE_NAV_ITEMS.map((item) => {
                    const active = pathname === item.path;
                    return (
                      <Link
                        key={item.path}
                        to={item.path}
                        onClick={() => setOpenDropdown(null)}
                        className={`group flex items-start justify-between gap-3 px-3 py-2.5 rounded-md transition-colors ${
                          active
                            ? 'bg-[#F7F7F5] text-[#171717]'
                            : 'hover:bg-[#F7F7F5] text-[#171717]'
                        }`}
                      >
                        <div>
                          <div className="text-sm font-semibold text-[#171717] group-hover:text-[#F26A21] transition-colors">
                            {item.name}
                          </div>
                          <div className="text-xs text-[#666666] mt-0.5">
                            {item.subtitle}
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-[#A3A3A3] group-hover:text-[#F26A21] mt-0.5 shrink-0 transition-colors" />
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <Link
            to="/industries"
            className={navLinkClass(pathname === '/industries')}
          >
            Industries
          </Link>

          <Link to="/about" className={navLinkClass(pathname === '/about')}>
            About Us
          </Link>

          <Link to="/contact" className={navLinkClass(pathname === '/contact')}>
            Contact
          </Link>
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/contact"
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-[#F26A21] hover:bg-[#DC5812] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#171717]"
          >
            Talk to Our Team
          </Link>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border border-[#E5E5E0] text-[#171717] hover:bg-[#F7F7F5] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-[#E5E5E0] max-h-[calc(100vh-4rem)] overflow-y-auto">
          <nav
            aria-label="Mobile Navigation"
            className="px-4 py-4 space-y-1 divide-y divide-[#F0F0EC]"
          >
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className={`block py-3 text-base font-medium ${
                pathname === '/' ? 'text-[#F26A21]' : 'text-[#171717]'
              }`}
            >
              Home
            </Link>

            <div className="py-1">
              <button
                type="button"
                aria-expanded={mobileExpanded === 'products'}
                onClick={() =>
                  setMobileExpanded(mobileExpanded === 'products' ? null : 'products')
                }
                className="w-full flex items-center justify-between py-2.5 text-base font-medium text-[#171717] cursor-pointer"
              >
                <span>Products</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-150 ${
                    mobileExpanded === 'products' ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {mobileExpanded === 'products' && (
                <div className="pl-3 pb-2 space-y-1">
                  {PRODUCT_NAV_ITEMS.map((item) => (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={() => setMobileMenuOpen(false)}
                      className="block py-2 px-3 rounded-md hover:bg-[#F7F7F5]"
                    >
                      <div className="text-sm font-semibold text-[#171717]">
                        {item.name}
                      </div>
                      <div className="text-xs text-[#666666]">{item.subtitle}</div>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <div className="py-1">
              <button
                type="button"
                aria-expanded={mobileExpanded === 'services'}
                onClick={() =>
                  setMobileExpanded(mobileExpanded === 'services' ? null : 'services')
                }
                className="w-full flex items-center justify-between py-2.5 text-base font-medium text-[#171717] cursor-pointer"
              >
                <span>Services</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-150 ${
                    mobileExpanded === 'services' ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {mobileExpanded === 'services' && (
                <div className="pl-3 pb-2 space-y-1">
                  {SERVICE_NAV_ITEMS.map((item) => (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={() => setMobileMenuOpen(false)}
                      className="block py-2 px-3 rounded-md hover:bg-[#F7F7F5]"
                    >
                      <div className="text-sm font-semibold text-[#171717]">
                        {item.name}
                      </div>
                      <div className="text-xs text-[#666666]">{item.subtitle}</div>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              to="/industries"
              onClick={() => setMobileMenuOpen(false)}
              className={`block py-3 text-base font-medium ${
                pathname === '/industries' ? 'text-[#F26A21]' : 'text-[#171717]'
              }`}
            >
              Industries
            </Link>

            <Link
              to="/about"
              onClick={() => setMobileMenuOpen(false)}
              className={`block py-3 text-base font-medium ${
                pathname === '/about' ? 'text-[#F26A21]' : 'text-[#171717]'
              }`}
            >
              About Us
            </Link>

            <Link
              to="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className={`block py-3 text-base font-medium ${
                pathname === '/contact' ? 'text-[#F26A21]' : 'text-[#171717]'
              }`}
            >
              Contact
            </Link>

            <div className="pt-4 border-none">
              <Link
                to="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full inline-flex items-center justify-center px-4 py-3 text-sm font-medium text-white bg-[#F26A21] hover:bg-[#DC5812] rounded-md transition-colors"
              >
                Talk to Our Team
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
