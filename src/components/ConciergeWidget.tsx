import { useState } from 'react';
import { MessageCircle, PackageSearch, Sparkles, Video, X } from 'lucide-react';
import { BRAND_CONTACT } from '../data/catalog';

interface ConciergeWidgetProps {
  hidden?: boolean;
  liftForBagBar?: boolean;
  onOpenTrack: () => void;
  onOpenTrade: () => void;
}

export function ConciergeWidget({
  hidden = false,
  liftForBagBar = false,
  onOpenTrack,
  onOpenTrade,
}: ConciergeWidgetProps) {
  const [open, setOpen] = useState(false);

  if (hidden) return null;

  const waLink = (topic: string) =>
    `https://wa.me/${BRAND_CONTACT.phoneRaw}?text=${encodeURIComponent(topic)}`;

  return (
    <div
      className={`fixed right-4 lg:right-0 lg:bottom-10 z-30 flex flex-col lg:flex-row items-end gap-2 transition-all duration-300 ${
        liftForBagBar ? 'bottom-[88px]' : 'bottom-4'
      }`}
    >
      {open && (
        <div className="lg:mr-2 w-[calc(100vw-2rem)] max-w-[310px] bg-white text-[#111111] border border-[#111111] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.35)] overflow-hidden animate-modal-reveal">
          <div className="px-5 py-4 bg-[#111111] text-white flex items-center justify-between">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/70">
                Sandur Concierge
              </p>
              <p className="font-editorial text-lg mt-0.5">Speak with Nirmala</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close concierge"
              className="w-8 h-8 flex items-center justify-center text-white/80 hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-3.5 space-y-1.5 text-xs">
            <a
              href={waLink(
                'Namaste Nirmala ji, I would like a live WhatsApp video preview of your Lambani & Kasuti sarees.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="tactile-btn flex items-center gap-3 p-3 border border-[#EFEFEF] hover:border-[#111111]"
            >
              <Video className="w-4 h-4 text-[#111111] shrink-0" strokeWidth={1.6} />
              <div>
                <p className="font-semibold text-[#111111]">Live Video Preview</p>
                <p className="text-xs text-[#666666]">See fabric &amp; embroidery live</p>
              </div>
            </a>

            <button
              type="button"
              onClick={() => {
                setOpen(false);
                onOpenTrade();
              }}
              className="tactile-btn w-full text-left flex items-center gap-3 p-3 border border-[#EFEFEF] hover:border-[#111111] cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-[#111111] shrink-0" strokeWidth={1.6} />
              <div>
                <p className="font-semibold text-[#111111]">Bridal &amp; Bulk Orders</p>
                <p className="text-xs text-[#666666]">Trousseau &amp; boutique enquiries</p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => {
                setOpen(false);
                onOpenTrack();
              }}
              className="tactile-btn w-full text-left flex items-center gap-3 p-3 border border-[#EFEFEF] hover:border-[#111111] cursor-pointer"
            >
              <PackageSearch className="w-4 h-4 text-[#111111] shrink-0" strokeWidth={1.6} />
              <div>
                <p className="font-semibold text-[#111111]">Track Order</p>
                <p className="text-xs text-[#666666]">India &amp; international tracking</p>
              </div>
            </button>

            <a
              href={waLink('Namaste Sooji Daarada Mane, I have a question about your collection.')}
              target="_blank"
              rel="noopener noreferrer"
              className="tactile-btn mt-1 w-full py-3 bg-[#111111] text-white text-xs font-semibold uppercase tracking-[0.14em] inline-flex items-center justify-center gap-2 hover:bg-[#333333]"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              WhatsApp {BRAND_CONTACT.phoneDisplay}
            </a>
          </div>
        </div>
      )}

      {/* Mobile: Compact, Non-Obstructive Floating Icon Button */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? 'Close concierge' : 'Open concierge'}
        className="tactile-btn lg:hidden w-11 h-11 bg-[#141413]/92 text-[#F8F7F4] border border-white/15 shadow-lg flex items-center justify-center hover:bg-[#333230] cursor-pointer"
      >
        {open ? (
          <X className="w-4 h-4" strokeWidth={1.8} />
        ) : (
          <MessageCircle className="w-4 h-4" strokeWidth={1.8} />
        )}
      </button>

      {/* Desktop: Sleek Right-Edge Vertical Tab */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Open Concierge"
        style={{ writingMode: 'vertical-rl' }}
        className="tactile-btn hidden lg:inline-flex bg-[#111111] text-white px-2.5 py-4 border border-r-0 border-white/15 shadow-lg items-center gap-2 hover:bg-[#333333] cursor-pointer"
      >
        <MessageCircle className="w-3.5 h-3.5 rotate-90" strokeWidth={1.7} />
        <span className="text-[9px] font-semibold uppercase tracking-[0.22em]">Concierge</span>
      </button>
    </div>
  );
}
