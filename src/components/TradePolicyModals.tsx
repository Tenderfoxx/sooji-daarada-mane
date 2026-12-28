import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, MessageCircle, X } from 'lucide-react';
import { BRAND_CONTACT } from '../data/catalog';
import { POLICIES, PolicyDoc } from '../data/editorial';

interface TradeModalProps {
  open: boolean;
  onClose: () => void;
}

export function TradeModal({ open, onClose }: TradeModalProps) {
  const [name, setName] = useState('');
  const [org, setOrg] = useState('');
  const [interest, setInterest] = useState('Boutique Stocking / Wholesale');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const whatsappInquiry = `https://wa.me/${BRAND_CONTACT.phoneRaw}?text=${encodeURIComponent(
    `Namaste Sooji Daarada Mane, I am ${name || 'a curator'}${
      org ? ` (${org})` : ''
    }. Inquiry type: ${interest}. ${message}`
  )}`;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-3 sm:p-6 animate-backdrop-fade"
      role="dialog"
      aria-modal="true"
      aria-label="Wholesale, Reseller & Bridal Commissions"
    >
      <div className="absolute inset-0 bg-black/60 backdrop-blur-xs" onClick={onClose} />
      <div
        data-lenis-prevent
        className="relative z-10 w-full max-w-xl max-h-[92vh] overflow-y-auto overscroll-contain bg-white text-[#111111] p-5 sm:p-9 border border-[#E5E5E5] shadow-2xl animate-modal-reveal"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="tactile-btn absolute top-5 right-5 w-9 h-9 border border-[#E5E5E5] flex items-center justify-center hover:bg-[#111111] hover:text-white cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {submitted ? (
          <div className="py-8 text-center space-y-5">
            <CheckCircle2 className="w-10 h-10 mx-auto text-[#111111]" strokeWidth={1.4} />
            <h3 className="font-editorial text-2xl">Atelier Inquiry Logged</h3>
            <p className="text-xs text-[#555555] max-w-md mx-auto leading-relaxed">
              Thank you, {name}. Our Sandur house responds personally to boutique stockists,
              resellers, and bridal trousseau inquiries within 24 hours.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
              <a
                href={whatsappInquiry}
                target="_blank"
                rel="noopener noreferrer"
                className="tactile-btn px-6 py-3.5 bg-[#111111] text-white text-[11px] font-semibold uppercase tracking-[0.16em] inline-flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                Connect on WhatsApp
              </a>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  onClose();
                }}
                className="tactile-btn px-6 py-3.5 border border-[#CCCCCC] text-[11px] uppercase tracking-[0.16em] cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        ) : (
          <>
            <p className="eyebrow text-[#767676]">Trade &amp; Private Appointments</p>
            <h3 className="mt-2 font-editorial text-3xl text-[#000000]">
              Wholesale, Reseller &amp; Bridal Commissions
            </h3>
            <p className="mt-2 text-xs text-[#555555] leading-relaxed">
              Stock ready-to-ship GI 134 Sandur Lambani and Kasuti sarees in your boutique, order
              our curator catalogue, or commission wedding potli favor sets.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-[0.16em] text-[#333333] mb-1.5">
                    Your Name *
                  </label>
                  <input
                    required
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    className="w-full px-3.5 py-3 border border-[#CCCCCC] text-xs focus:outline-none focus:border-[#111111]"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-[0.16em] text-[#333333] mb-1.5">
                    Boutique / City
                  </label>
                  <input
                    type="text"
                    value={org}
                    onChange={(e) => setOrg(e.target.value)}
                    placeholder="Store or City"
                    className="w-full px-3.5 py-3 border border-[#CCCCCC] text-xs focus:outline-none focus:border-[#111111]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-[0.16em] text-[#333333] mb-1.5">
                  Collaboration Model
                </label>
                <select
                  value={interest}
                  onChange={(e) => setInterest(e.target.value)}
                  className="w-full px-3.5 py-3 border border-[#CCCCCC] text-xs bg-white focus:outline-none focus:border-[#111111]"
                >
                  <option>Boutique Stocking / Wholesale</option>
                  <option>Curated Reseller Catalogue Program</option>
                  <option>Bridal Trousseau &amp; Private Styling</option>
                  <option>Wedding Favors (Potlis &amp; Jewelry Bulk)</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-[0.16em] text-[#333333] mb-1.5">
                  Requirements *
                </label>
                <textarea
                  required
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share preferred crafts, approximate quantity, and timeline..."
                  className="w-full px-3.5 py-3 border border-[#CCCCCC] text-xs focus:outline-none focus:border-[#111111] resize-none"
                />
              </div>

              <button
                type="submit"
                className="tactile-btn w-full py-4 bg-[#111111] text-white text-[11px] font-semibold uppercase tracking-[0.2em] hover:bg-[#333333] cursor-pointer"
              >
                Submit Inquiry
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

interface PolicyModalProps {
  policyId: PolicyDoc['id'] | 'track' | null;
  onClose: () => void;
}

export function PolicyModal({ policyId, onClose }: PolicyModalProps) {
  const [orderInput, setOrderInput] = useState('');
  const [trackSent, setTrackSent] = useState(false);

  useEffect(() => {
    setTrackSent(false);
    setOrderInput('');
  }, [policyId]);

  useEffect(() => {
    if (!policyId) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [policyId, onClose]);

  if (!policyId) return null;

  if (policyId === 'track') {
    const waTrackUrl = `https://wa.me/${BRAND_CONTACT.phoneRaw}?text=${encodeURIComponent(
      `Namaste Sooji Daarada Mane, please share the live courier tracking update for Order Reference: ${
        orderInput || 'my recent order'
      }.`
    )}`;

    return (
      <div
        className="fixed inset-0 z-[60] flex items-center justify-center p-3 sm:p-6 animate-backdrop-fade"
        role="dialog"
        aria-modal="true"
        aria-label="Track your order"
      >
        <div className="absolute inset-0 bg-black/60 backdrop-blur-xs" onClick={onClose} />
        <div
          data-lenis-prevent
          className="relative z-10 w-full max-w-lg max-h-[92vh] overflow-y-auto overscroll-contain bg-white text-[#111111] p-5 sm:p-9 border border-[#E5E5E5] shadow-2xl animate-modal-reveal"
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close tracking dialog"
            className="tactile-btn absolute top-5 right-5 w-9 h-9 border border-[#E5E5E5] flex items-center justify-center hover:bg-[#111111] hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>

          <p className="eyebrow text-[#767676]">Sandur Dispatch Desk</p>
          <h3 className="mt-2 font-editorial text-3xl text-[#000000]">Track Your Order</h3>
          <p className="mt-2 text-xs text-[#555555] leading-relaxed">
            Enter your Order ID (e.g. <code>SDM-2026-4812</code>) or mobile number to pull courier
            status for domestic or international dispatches.
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              setTrackSent(true);
            }}
            className="mt-6 space-y-3"
          >
            <input
              required
              type="text"
              value={orderInput}
              onChange={(e) => setOrderInput(e.target.value)}
              placeholder="Order Reference or Mobile Number"
              className="w-full px-3.5 py-3 border border-[#CCCCCC] text-xs focus:outline-none focus:border-[#111111]"
            />
            <button
              type="submit"
              className="tactile-btn w-full py-3.5 bg-[#111111] text-white text-[11px] font-semibold uppercase tracking-[0.18em] cursor-pointer"
            >
              Check Dispatch Status
            </button>
          </form>

          {trackSent && (
            <div className="mt-5 p-4 bg-[#F7F7F7] border border-[#E5E5E5] text-xs text-[#444444] space-y-3">
              <p>
                Dispatches leave Sandur within 24–48 hours via Blue Dart, DTDC, or DHL Express. Tap
                below for live AWB tracking on <strong className="text-[#111111]">{orderInput}</strong>:
              </p>
              <a
                href={waTrackUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="tactile-btn inline-flex items-center gap-2 px-5 py-2.5 bg-[#111111] text-white text-[10px] font-semibold uppercase tracking-[0.16em]"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                Get Live AWB on WhatsApp
              </a>
            </div>
          )}
        </div>
      </div>
    );
  }

  const doc = POLICIES[policyId];

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-3 sm:p-6 animate-backdrop-fade"
      role="dialog"
      aria-modal="true"
      aria-label={doc.title}
    >
      <div className="absolute inset-0 bg-black/60 backdrop-blur-xs" onClick={onClose} />
      <div
        data-lenis-prevent
        className="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto overscroll-contain bg-white text-[#111111] p-5 sm:p-10 border border-[#E5E5E5] shadow-2xl animate-modal-reveal"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close policy dialog"
          className="tactile-btn absolute top-5 right-5 w-9 h-9 border border-[#E5E5E5] flex items-center justify-center hover:bg-[#111111] hover:text-white cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <p className="eyebrow text-[#767676]">{doc.updated}</p>
        <h3 className="mt-2 font-editorial text-3xl text-[#000000]">{doc.title}</h3>
        <p className="mt-1 text-xs text-[#666666]">{doc.subtitle}</p>

        <div className="mt-7 space-y-6">
          {doc.points.map((pt) => (
            <div key={pt.heading} className="pb-5 border-b border-[#EFEFEF] last:border-b-0">
              <h4 className="font-editorial text-lg text-[#000000] mb-1.5">{pt.heading}</h4>
              <p className="text-xs sm:text-sm text-[#444444] leading-relaxed">{pt.content}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
