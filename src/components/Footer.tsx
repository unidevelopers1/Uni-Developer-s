import { Phone, Mail, Clock, MessageSquare } from 'lucide-react';
import { AGENCY_CONTACT, PageRoute } from '../data/careData';
import { FacebookIcon, InstagramIcon } from './SocialIcons';

interface FooterProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
  onOpenConsultation: (service?: string) => void;
}

export function Footer({ onNavigate, onOpenConsultation }: FooterProps) {
  return (
    <footer className="bg-[#1B2A4A] text-white border-t border-[#4CAF50]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          <div className="md:col-span-5 space-y-4">
            <h2 className="font-serif text-2xl font-semibold text-white">
              {AGENCY_CONTACT.brandName}
            </h2>
            <p className="text-[#A5D6A7] text-base font-medium">
              {AGENCY_CONTACT.tagline}
            </p>
            <p className="text-sm text-white/80 leading-relaxed max-w-md">
              Dedicated to helping older adults live safely, comfortably, and with dignity in the
              homes they love—supported by caregivers chosen for warmth and reliability.
            </p>

            {/* Social Media Links */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href={AGENCY_CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Care Like Family on Instagram"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white/10 hover:bg-[#2E7D32] text-white text-sm font-medium transition-colors"
              >
                <InstagramIcon className="w-4 h-4 text-[#A5D6A7]" />
                <span>Instagram</span>
              </a>
              <a
                href={AGENCY_CONTACT.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Care Like Family on Facebook"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white/10 hover:bg-[#2E7D32] text-white text-sm font-medium transition-colors"
              >
                <FacebookIcon className="w-4 h-4 text-[#A5D6A7]" />
                <span>Facebook</span>
              </a>
            </div>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-sm font-semibold text-[#A5D6A7]">Navigation</h3>
            <ul className="space-y-2.5 text-sm text-white/85">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="hover:text-[#A5D6A7] transition-colors cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="hover:text-[#A5D6A7] transition-colors cursor-pointer"
                >
                  Our Services
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home', 'why-choose-us')}
                  className="hover:text-[#A5D6A7] transition-colors cursor-pointer"
                >
                  Why Choose Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenConsultation('Free In-Home Care Assessment')}
                  className="hover:text-[#A5D6A7] transition-colors cursor-pointer"
                >
                  Book Consultation
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h3 className="text-sm font-semibold text-[#A5D6A7]">Speak With Our Care Team</h3>
            <div className="space-y-3 text-sm text-white/85">
              <a
                href={AGENCY_CONTACT.phoneHref}
                className="flex items-center gap-3 hover:text-[#A5D6A7] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#4CAF50] shrink-0" aria-hidden="true" />
                <span className="tabular-nums font-medium">{AGENCY_CONTACT.phoneDisplay}</span>
              </a>
              <a
                href={AGENCY_CONTACT.emailHref}
                className="flex items-center gap-3 hover:text-[#A5D6A7] transition-colors break-all"
              >
                <Mail className="w-4 h-4 text-[#4CAF50] shrink-0" aria-hidden="true" />
                <span>{AGENCY_CONTACT.email}</span>
              </a>
              <button
                type="button"
                onClick={() => onOpenConsultation('Request a Callback')}
                className="flex items-center gap-3 hover:text-[#A5D6A7] transition-colors cursor-pointer text-left"
              >
                <MessageSquare className="w-4 h-4 text-[#4CAF50] shrink-0" aria-hidden="true" />
                <span>Request a Free Consultation</span>
              </button>
              <div className="flex items-center gap-3 text-white/75">
                <Clock className="w-4 h-4 text-[#4CAF50] shrink-0" aria-hidden="true" />
                <span>{AGENCY_CONTACT.hours}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/70">
          <p>© {new Date().getFullYear()} {AGENCY_CONTACT.brandName}. All rights reserved.</p>
          <p>Personalized Senior Home Care · Licensed, Bonded &amp; Insured Caregivers</p>
        </div>
      </div>
    </footer>
  );
}
