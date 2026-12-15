import { useState } from 'react';
import { Mail, Menu, Phone, X } from 'lucide-react';
import { AGENCY_CONTACT, PageRoute } from '../data/careData';
import { FacebookIcon, InstagramIcon } from './SocialIcons';

interface NavbarProps {
  activePage: PageRoute;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
  onOpenConsultation: (service?: string) => void;
}

export function Navbar({ activePage, onNavigate, onOpenConsultation }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (page: PageRoute, sectionId?: string) => {
    setMobileMenuOpen(false);
    onNavigate(page, sectionId);
  };

  return (
    <>
      {/* Non-sticky top contact bar for email, phone, and social links */}
      <div className="bg-[#1B2A4A] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-[13px]">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <a
              href={AGENCY_CONTACT.emailHref}
              className="inline-flex items-center gap-1.5 text-white/90 hover:text-[#A5D6A7] transition-colors whitespace-nowrap"
            >
              <Mail className="w-3.5 h-3.5 text-[#4CAF50] shrink-0" aria-hidden="true" />
              <span>{AGENCY_CONTACT.email}</span>
            </a>
            <a
              href={AGENCY_CONTACT.phoneHref}
              className="inline-flex items-center gap-1.5 text-white/90 hover:text-[#A5D6A7] transition-colors tabular-nums whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5 text-[#4CAF50] shrink-0" aria-hidden="true" />
              <span>{AGENCY_CONTACT.phoneDisplay}</span>
            </a>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={AGENCY_CONTACT.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Care Like Family on Instagram"
              className="inline-flex items-center gap-1.5 text-white/90 hover:text-[#A5D6A7] transition-colors whitespace-nowrap"
            >
              <InstagramIcon className="w-4 h-4 text-[#4CAF50]" />
              <span className="hidden sm:inline">Instagram</span>
            </a>
            <a
              href={AGENCY_CONTACT.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Care Like Family on Facebook"
              className="inline-flex items-center gap-1.5 text-white/90 hover:text-[#A5D6A7] transition-colors whitespace-nowrap"
            >
              <FacebookIcon className="w-4 h-4 text-[#4CAF50]" />
              <span className="hidden sm:inline">Facebook</span>
            </a>
          </div>
        </div>
      </div>

      {/* Sticky 3-zone Top Navigation Bar */}
      <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-[#1B2A4A]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4 lg:gap-8">
          {/* Zone 1: Single-line brand wordmark */}
          <button
            type="button"
            onClick={() => handleLinkClick('home')}
            className="font-serif text-xl sm:text-2xl font-semibold tracking-tight text-[#1B2A4A] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2E7D32] rounded-sm"
          >
            {AGENCY_CONTACT.brandName}
          </button>

          {/* Zone 2: Clean single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 lg:gap-9 text-[15px] font-medium text-[#1B2A4A]/80"
          >
            <button
              type="button"
              onClick={() => handleLinkClick('home')}
              className={`relative py-1.5 whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2E7D32] ${
                activePage === 'home'
                  ? 'text-[#1B2A4A] font-semibold'
                  : 'hover:text-[#1E4E79]'
              }`}
            >
              Home
              {activePage === 'home' && (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-[#2E7D32] rounded-full"
                />
              )}
            </button>

            <button
              type="button"
              onClick={() => handleLinkClick('services')}
              className={`relative py-1.5 whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2E7D32] ${
                activePage === 'services'
                  ? 'text-[#1B2A4A] font-semibold'
                  : 'hover:text-[#1E4E79]'
              }`}
            >
              Our Services
              {activePage === 'services' && (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-[#2E7D32] rounded-full"
                />
              )}
            </button>

            <button
              type="button"
              onClick={() => handleLinkClick('home', 'why-choose-us')}
              className="py-1.5 whitespace-nowrap shrink-0 hover:text-[#1E4E79] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2E7D32]"
            >
              Why Choose Us
            </button>

            <button
              type="button"
              onClick={() => handleLinkClick('home', 'family-promise')}
              className="py-1.5 whitespace-nowrap shrink-0 hover:text-[#1E4E79] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2E7D32]"
            >
              Our Promise
            </button>
          </nav>

          {/* Zone 3: Single primary action CTA */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onOpenConsultation('Free In-Home Care Assessment')}
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#1E4E79] hover:bg-[#1B2A4A] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer shadow-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E7D32]"
            >
              Book Consultation
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#1B2A4A] hover:bg-[#F1F8F2] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#2E7D32]"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile navigation drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-[#1B2A4A]/10 px-4 py-4 space-y-2 shadow-lg">
            <button
              type="button"
              onClick={() => handleLinkClick('home')}
              className={`w-full text-left px-3 py-3 rounded-lg text-base font-medium transition-colors ${
                activePage === 'home'
                  ? 'bg-[#E8F5E9] text-[#1B2A4A] font-semibold'
                  : 'text-[#1B2A4A]/80 hover:bg-[#F1F8F2]'
              }`}
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('services')}
              className={`w-full text-left px-3 py-3 rounded-lg text-base font-medium transition-colors ${
                activePage === 'services'
                  ? 'bg-[#E8F5E9] text-[#1B2A4A] font-semibold'
                  : 'text-[#1B2A4A]/80 hover:bg-[#F1F8F2]'
              }`}
            >
              Our Services
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('home', 'why-choose-us')}
              className="w-full text-left px-3 py-3 rounded-lg text-base font-medium text-[#1B2A4A]/80 hover:bg-[#F1F8F2] transition-colors"
            >
              Why Choose Us
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('home', 'family-promise')}
              className="w-full text-left px-3 py-3 rounded-lg text-base font-medium text-[#1B2A4A]/80 hover:bg-[#F1F8F2] transition-colors"
            >
              Our Promise
            </button>

            <div className="pt-2 border-t border-[#1B2A4A]/10 space-y-2">
              <a
                href={AGENCY_CONTACT.emailHref}
                className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-[#1E4E79] hover:text-[#2E7D32]"
              >
                <Mail className="w-4 h-4 text-[#2E7D32] shrink-0" aria-hidden="true" />
                <span>{AGENCY_CONTACT.email}</span>
              </a>
              <div className="flex items-center gap-4 px-3 py-1">
                <a
                  href={AGENCY_CONTACT.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 py-2 text-sm font-medium text-[#1B2A4A] hover:text-[#2E7D32]"
                >
                  <InstagramIcon className="w-4 h-4 text-[#2E7D32]" />
                  <span>Instagram</span>
                </a>
                <a
                  href={AGENCY_CONTACT.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 py-2 text-sm font-medium text-[#1B2A4A] hover:text-[#2E7D32]"
                >
                  <FacebookIcon className="w-4 h-4 text-[#2E7D32]" />
                  <span>Facebook</span>
                </a>
              </div>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenConsultation('Free In-Home Care Assessment');
                }}
                className="w-full py-3 px-5 rounded-lg bg-[#1E4E79] text-white text-base font-semibold hover:bg-[#1B2A4A] transition-colors"
              >
                Book Consultation
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
