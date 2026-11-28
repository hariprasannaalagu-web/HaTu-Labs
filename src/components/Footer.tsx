import React from 'react';
import { Link } from '../lib/router';
import { BRAND } from '../data/siteContent';
import { BrandMark } from './BrandMark';
import { LinkedInIcon } from './LinkedInIcon';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#171717] text-white border-t border-[#262626]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-block">
              <BrandMark variant="light" />
            </Link>
            <p className="text-sm text-[#A3A3A3] max-w-sm leading-relaxed">
              {BRAND.tagline} Independent SaaS product and technology company building focused operational software and predictable go-to-market systems.
            </p>
            <div className="pt-2 text-xs text-[#A3A3A3] space-y-1">
              <div>Madurai, Tamil Nadu, India</div>
              <div>Hyderabad, Telangana, India</div>
            </div>
            <div className="pt-1">
              <a
                href={BRAND.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="HaTu Labs on LinkedIn"
                className="inline-flex items-center gap-2 px-3 py-2 text-xs font-medium text-[#E5E5E5] bg-[#202020] border border-[#303030] hover:border-[#F26A21] hover:text-white rounded-md transition-colors"
              >
                <LinkedInIcon className="w-3.5 h-3.5 text-[#F26A21]" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold tracking-wider text-[#A3A3A3] uppercase">
              Products
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  to="/products/food-waste-tracker"
                  className="text-[#E5E5E5] hover:text-[#F26A21] transition-colors"
                >
                  Food Waste Tracker
                </Link>
              </li>
              <li>
                <Link
                  to="/products/stitch-manager"
                  className="text-[#E5E5E5] hover:text-[#F26A21] transition-colors"
                >
                  Stitch Manager
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold tracking-wider text-[#A3A3A3] uppercase">
              Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  to="/services/gtm-as-a-service"
                  className="text-[#E5E5E5] hover:text-[#F26A21] transition-colors"
                >
                  GTM as a Service
                </Link>
              </li>
              <li>
                <Link
                  to="/industries"
                  className="text-[#E5E5E5] hover:text-[#F26A21] transition-colors"
                >
                  Industries We Serve
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold tracking-wider text-[#A3A3A3] uppercase">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  to="/about"
                  className="text-[#E5E5E5] hover:text-[#F26A21] transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/#scenarios"
                  className="text-[#E5E5E5] hover:text-[#F26A21] transition-colors"
                >
                  Workflow Scenarios
                </Link>
              </li>
              <li>
                <Link
                  to="/#faq"
                  className="text-[#E5E5E5] hover:text-[#F26A21] transition-colors"
                >
                  FAQ
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-[#E5E5E5] hover:text-[#F26A21] transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold tracking-wider text-[#A3A3A3] uppercase">
              Direct Contact
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={BRAND.emailHref}
                  className="text-[#E5E5E5] hover:text-[#F26A21] transition-colors break-all"
                >
                  {BRAND.email}
                </a>
              </li>
              <li>
                <a
                  href={BRAND.phoneHref}
                  className="text-[#E5E5E5] hover:text-[#F26A21] transition-colors tabular-nums"
                >
                  {BRAND.phone}
                </a>
              </li>
              <li>
                <a
                  href={BRAND.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#E5E5E5] hover:text-[#F26A21] transition-colors"
                >
                  <LinkedInIcon className="w-3.5 h-3.5 shrink-0" />
                  <span>LinkedIn</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#262626] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#8C8C8C]">
          <div>
            © {year} HaTu Labs. All rights reserved.
          </div>
          <div>
            Independent SaaS Products & GTM Systems · Madurai & Hyderabad, India
          </div>
        </div>
      </div>
    </footer>
  );
}
