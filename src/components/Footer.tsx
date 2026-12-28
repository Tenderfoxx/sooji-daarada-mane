import { FormEvent, useState } from 'react';
import { Check } from 'lucide-react';
import { BRAND_CONTACT, COLLECTIONS, CollectionSlug } from '../data/catalog';
import { PolicyDoc } from '../data/editorial';

interface FooterProps {
  onSelectCollection: (slug: CollectionSlug) => void;
  onOpenPolicy: (id: PolicyDoc['id'] | 'track') => void;
  onOpenTrade: () => void;
}

export function Footer({ onSelectCollection, onOpenPolicy, onOpenTrade }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-[#F1EFE9] text-[#141413] border-t border-[#E6E3DD]">
      {/* Newsletter Sign-Up Strip */}
      <div className="bg-[#FCFBFA] border-b border-[#E6E3DD]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-12 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-6">
            <p className="eyebrow text-[#767676]">Early Access · One-of-One Drops</p>
            <h3 className="mt-1.5 font-editorial text-2xl sm:text-3xl text-[#000000]">
              Be First to View New Sandur Handlooms
            </h3>
            <p className="mt-1.5 text-xs text-[#666666] max-w-lg">
              Receive quiet preview notes whenever fresh GI 134 Lambani and Kasuti Kanjivaram
              editions leave our stitching frames.
            </p>
          </div>

          <div className="lg:col-span-6">
            {subscribed ? (
              <div className="p-4 bg-[#F7F7F7] border border-[#111111] flex items-center gap-2.5 text-xs font-medium text-[#111111]">
                <Check className="w-4 h-4 shrink-0" />
                <span>You are subscribed to Sooji Daarada Mane private release notes.</span>
              </div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="flex flex-col sm:flex-row gap-2.5 max-w-xl lg:ml-auto"
              >
                <label htmlFor="footer-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="footer-email"
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="flex-1 px-4 py-3.5 bg-white border border-[#CCCCCC] text-xs text-[#111111] focus:outline-none focus:border-[#111111]"
                />
                <button
                  type="submit"
                  className="tactile-btn px-7 py-3.5 bg-[#111111] text-white text-[11px] font-semibold uppercase tracking-[0.18em] hover:bg-[#333333] cursor-pointer whitespace-nowrap"
                >
                  Sign Up
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Architectural 4-Column Luxury Retail Directory */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 text-xs">
        {/* Brand Identity */}
        <div className="lg:col-span-4 space-y-4">
          <div>
            <p className="font-editorial text-xl tracking-[0.16em] uppercase text-[#000000]">
              {BRAND_CONTACT.brandName}
            </p>
            <p className="font-kannada text-xs text-[#666666] mt-1">{BRAND_CONTACT.kannadaName}</p>
          </div>
          <p className="text-[#555555] leading-relaxed max-w-sm">
            The House of Needle &amp; Thread in Sandur, Karnataka, connecting rural Banjara &amp;
            Kasuti women artisans directly with modern heirloom wardrobes worldwide.
          </p>
          <div className="flex items-center gap-4 pt-1">
            <a
              href={BRAND_CONTACT.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="nap-link text-[#111111]"
            >
              Instagram ({BRAND_CONTACT.instagramHandle})
            </a>
            <a
              href={BRAND_CONTACT.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="nap-link text-[#111111]"
            >
              Facebook
            </a>
          </div>
        </div>

        {/* Departments */}
        <div className="lg:col-span-3">
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#111111] mb-4">
            Departments
          </p>
          <ul className="space-y-2.5 text-[#555555]">
            {COLLECTIONS.map((col) => (
              <li key={col.slug}>
                <button
                  type="button"
                  onClick={() => onSelectCollection(col.slug)}
                  className="hover:text-[#000000] hover:underline underline-offset-4 cursor-pointer"
                >
                  {col.title}
                </button>
              </li>
            ))}
            <li>
              <button
                type="button"
                onClick={onOpenTrade}
                className="text-[#B21E24] font-semibold hover:underline underline-offset-4 cursor-pointer"
              >
                Wholesale &amp; Reseller Program
              </button>
            </li>
          </ul>
        </div>

        {/* Customer Care */}
        <div className="lg:col-span-2">
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#111111] mb-4">
            Client Services
          </p>
          <ul className="space-y-2.5 text-[#555555]">
            <li>
              <button
                type="button"
                onClick={() => onOpenPolicy('shipping')}
                className="hover:text-[#000000] hover:underline underline-offset-4 cursor-pointer"
              >
                Shipping &amp; Dispatch
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onOpenPolicy('authenticity')}
                className="hover:text-[#000000] hover:underline underline-offset-4 cursor-pointer"
              >
                Authenticity &amp; Returns
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onOpenPolicy('care')}
                className="hover:text-[#000000] hover:underline underline-offset-4 cursor-pointer"
              >
                Silk &amp; Handloom Care
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onOpenPolicy('track')}
                className="hover:text-[#000000] hover:underline underline-offset-4 cursor-pointer"
              >
                Track Your Order
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onOpenPolicy('privacy')}
                className="hover:text-[#000000] hover:underline underline-offset-4 cursor-pointer"
              >
                Privacy &amp; Terms
              </button>
            </li>
          </ul>
        </div>

        {/* Contact Sandur House */}
        <div className="lg:col-span-3">
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#111111] mb-4">
            Sandur Atelier
          </p>
          <div className="space-y-2.5 text-[#555555] leading-relaxed">
            <p>{BRAND_CONTACT.address}</p>
            <p>
              <a
                href={`tel:${BRAND_CONTACT.phoneRaw}`}
                className="text-[#111111] font-medium hover:underline underline-offset-4"
              >
                {BRAND_CONTACT.phoneDisplay}
              </a>
            </p>
            <p>
              <a
                href={`mailto:${BRAND_CONTACT.email}`}
                className="text-[#111111] hover:underline underline-offset-4"
              >
                {BRAND_CONTACT.email}
              </a>
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar — Generous right clearance so floating Concierge button never overlaps */}
      <div className="border-t border-[#E6E3DD] bg-[#F8F7F4]">
        <div className="max-w-[1440px] mx-auto pl-4 pr-4 sm:pl-8 sm:pr-44 lg:pl-8 lg:pr-48 py-5 pb-20 sm:pb-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-[#767676]">
          <p>© {new Date().getFullYear()} {BRAND_CONTACT.brandName}. Sandur, Karnataka.</p>
          <p className="uppercase tracking-[0.14em] text-[10px]">
            Direct Women Artisan Collective · GI 134 Handloom
          </p>
        </div>
      </div>
    </footer>
  );
}
