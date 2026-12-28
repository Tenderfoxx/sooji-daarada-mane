import { FormEvent, useState } from 'react';
import { Check } from 'lucide-react';
import { BRAND_CONTACT, COLLECTIONS, CollectionSlug } from '../data/catalog';
import { PolicyDoc } from '../data/editorial';

interface FooterProps {
  hasBagBar?: boolean;
  onSelectCollection: (slug: CollectionSlug) => void;
  onOpenPolicy: (id: PolicyDoc['id'] | 'track') => void;
  onOpenTrade: () => void;
  onOpenCookies?: () => void;
}

export function Footer({
  hasBagBar = false,
  onSelectCollection,
  onOpenPolicy,
  onOpenTrade,
  onOpenCookies,
}: FooterProps) {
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
        <div className="max-w-[1440px] mx-auto pl-5 pr-5 sm:pl-8 sm:pr-14 lg:pl-8 lg:pr-16 py-9 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-6">
            <h3 className="font-editorial text-2xl sm:text-3xl text-[#141413]">
              New Drops, First
            </h3>
            <p className="mt-2 text-sm text-[#54524E] max-w-lg font-light">
              Get a quiet note whenever new handmade Lambani and Kasuti silk pieces arrive.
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
                  className="flex-1 px-4 py-3.5 bg-white border border-[#CCCCCC] text-[16px] sm:text-sm text-[#111111] placeholder:text-sm focus:outline-none focus:border-[#111111]"
                />
                <button
                  type="submit"
                  className="tactile-btn px-7 py-3.5 bg-[#111111] text-white text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#333333] cursor-pointer whitespace-nowrap"
                >
                  Sign Up
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Architectural 4-Column Luxury Retail Directory */}
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 py-11 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 text-sm">
        {/* Brand Identity */}
        <div className="lg:col-span-4 space-y-4">
          <div className="flex items-center gap-3">
            <img
              src={BRAND_CONTACT.logoUrl}
              alt="Sooji Daarada Mane crest"
              className="h-11 w-auto object-contain shrink-0"
            />
            <p className="font-editorial text-lg sm:text-xl tracking-[0.14em] uppercase text-[#000000]">
              {BRAND_CONTACT.brandName}
            </p>
          </div>
          <p className="text-[#555555] leading-relaxed max-w-sm font-light">
            Handmade Lambani &amp; Kasuti sarees directly from women artisans in Sandur, Karnataka.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5 pt-1">
            <a
              href={BRAND_CONTACT.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="nap-link text-[#111111] whitespace-nowrap"
            >
              Instagram ({BRAND_CONTACT.instagramHandle})
            </a>
            <a
              href={BRAND_CONTACT.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="nap-link text-[#111111] whitespace-nowrap"
            >
              Facebook
            </a>
          </div>
        </div>

        {/* Collections */}
        <div className="lg:col-span-3">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#111111] mb-4">
            Collections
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

        {/* Help */}
        <div className="lg:col-span-2">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#111111] mb-4">
            Help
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
            {onOpenCookies && (
              <li>
                <button
                  type="button"
                  onClick={onOpenCookies}
                  className="hover:text-[#000000] hover:underline underline-offset-4 cursor-pointer"
                >
                  Cookie Preferences
                </button>
              </li>
            )}
          </ul>
        </div>

        {/* Contact */}
        <div className="lg:col-span-3">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#111111] mb-4">
            Visit Us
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

      {/* Grounded, Stiff Seamless Cream Bottom Ending */}
      <div
        className="border-t border-[#DFDCD5] bg-[#F1EFE9]"
        style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
      >
        <div
          className={`max-w-[1440px] mx-auto pl-5 pr-5 sm:pl-8 sm:pr-44 lg:pl-8 lg:pr-48 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#54524E] ${
            hasBagBar ? 'pb-36 sm:pb-24 lg:pb-6' : 'pb-16 sm:pb-6'
          }`}
        >
          <p className="font-medium text-[#141413]">
            © {new Date().getFullYear()} {BRAND_CONTACT.brandName} · Sandur, Karnataka
          </p>
          <p className="uppercase tracking-[0.14em] text-[11px] text-[#6E6B66]">
            Handmade in Karnataka · GI 134
          </p>
        </div>
      </div>
    </footer>
  );
}
