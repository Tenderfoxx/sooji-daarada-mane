import { FormEvent, useEffect, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { BRAND_CONTACT, PRODUCTS, Product, formatINR } from '../data/catalog';
import { SafeImage } from './SafeImage';

export interface BagItem {
  product: Product;
  quantity: number;
}

interface BagDrawerProps {
  open: boolean;
  items: BagItem[];
  onClose: () => void;
  onUpdateQty: (productId: string, delta: number) => void;
  onRemove: (productId: string) => void;
  onAddToBag: (product: Product) => void;
  onClearBag: () => void;
}

const FREE_SHIPPING_THRESHOLD = 5000;

export function BagDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemove,
  onAddToBag,
  onClearBag,
}: BagDrawerProps) {
  const [step, setStep] = useState<'bag' | 'checkout' | 'confirmed'>('bag');
  const [giftNote, setGiftNote] = useState('');
  const [patronName, setPatronName] = useState('');
  const [patronPhone, setPatronPhone] = useState('');
  const [patronCity, setPatronCity] = useState('');
  const [orderRef, setOrderRef] = useState('');

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const subtotal = items.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const totalValuation = items.reduce(
    (acc, item) => acc + item.product.boutiqueValuation * item.quantity,
    0
  );
  const totalDirectSavings = Math.max(0, totalValuation - subtotal);
  const shippingFree = subtotal >= FREE_SHIPPING_THRESHOLD || subtotal === 0;
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progressPct = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));

  // Going Going Gone / The Outnet style Complete-the-Look cross-sell add-ons under ₹1,500
  const inBagIds = new Set(items.map((i) => i.product.id));
  const addOnSuggestions = PRODUCTS.filter(
    (p) => p.price <= 1500 && !inBagIds.has(p.id)
  ).slice(0, 2);

  const buildWhatsAppSummary = (refCode?: string) => {
    const lines = items.map(
      (i) => `• ${i.product.name} × ${i.quantity} (${formatINR(i.product.price * i.quantity)})`
    );
    const body = [
      `Namaste Sooji Daarada Mane${refCode ? ` (Ref: ${refCode})` : ''},`,
      patronName ? `Patron: ${patronName} (${patronPhone || 'N/A'})` : '',
      patronCity ? `Destination: ${patronCity}` : '',
      '',
      'Selected Pieces:',
      ...lines,
      '',
      `Total: ${formatINR(subtotal)}`,
      giftNote ? `Note: ${giftNote}` : '',
      'Please confirm dispatch availability & payment link.',
    ]
      .filter(Boolean)
      .join('\n');
    return `https://wa.me/${BRAND_CONTACT.phoneRaw}?text=${encodeURIComponent(body)}`;
  };

  const handleConfirmReservation = (e: FormEvent) => {
    e.preventDefault();
    const generated = `SDM-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    setOrderRef(generated);
    setStep('confirmed');
  };

  const handleFinishAndReset = () => {
    onClearBag();
    setStep('bag');
    setGiftNote('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex justify-end animate-backdrop-fade"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
    >
      <div className="absolute inset-0 bg-black/55 backdrop-blur-xs" onClick={onClose} />

      <aside className="relative z-10 w-full max-w-md bg-white text-[#111111] h-full flex flex-col border-l border-[#E5E5E5] shadow-2xl animate-drawer-in">
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#E5E5E5] flex items-center justify-between">
          <div className="flex items-center gap-3">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => setStep('bag')}
                aria-label="Back to bag"
                className="p-1 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
            <div>
              <h2 className="font-editorial text-xl uppercase tracking-[0.12em]">
                {step === 'bag'
                  ? 'Shopping Bag'
                  : step === 'checkout'
                    ? 'Studio Checkout'
                    : 'Order Reserved'}
              </h2>
              <p className="text-[10px] uppercase tracking-[0.16em] text-[#767676] mt-0.5">
                {items.reduce((sum, i) => sum + i.quantity, 0)} Item(s)
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close bag"
            className="tactile-btn p-2 hover:bg-[#F5F5F5] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Complimentary Insured Shipping Tracker */}
        {step === 'bag' && items.length > 0 && (
          <div className="px-6 py-3 bg-[#F7F7F7] border-b border-[#E5E5E5]">
            <p className="text-[11px] text-[#333333]">
              {shippingFree ? (
                <span>
                  <strong className="text-[#111111]">Complimentary Insured Dispatch</strong>{' '}
                  unlocked across India.
                </span>
              ) : (
                <span>
                  Add <strong className="text-[#B21E24]">{formatINR(remainingForFreeShipping)}</strong>{' '}
                  for complimentary insured India shipping.
                </span>
              )}
            </p>
            <div className="mt-2 h-[2px] w-full bg-[#DDDDDD]">
              <div
                style={{ width: `${progressPct}%` }}
                className="h-full bg-[#111111] transition-all duration-300"
              />
            </div>
          </div>
        )}

        {/* Body */}
        <div data-lenis-prevent className="flex-1 overflow-y-auto overscroll-contain px-5 sm:px-6 py-5 pb-8">
          {step === 'confirmed' ? (
            <div className="py-10 text-center space-y-5">
              <CheckCircle2 className="w-10 h-10 mx-auto text-[#111111]" strokeWidth={1.4} />
              <div>
                <p className="eyebrow text-[#767676]">Sandur Studio Reservation</p>
                <h3 className="mt-2 font-editorial text-2xl">Thank You, {patronName || 'Patron'}</h3>
                <p className="mt-1 text-[11px] uppercase tracking-[0.16em] text-[#767676]">
                  Reference · {orderRef}
                </p>
              </div>
              <p className="text-xs text-[#555555] leading-relaxed">
                Your order ({formatINR(subtotal)}) has been logged for personal confirmation from
                our Sandur house. Confirm on WhatsApp for immediate video inspection and payment
                link.
              </p>

              <div className="pt-3 space-y-2.5">
                <a
                  href={buildWhatsAppSummary(orderRef)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tactile-btn w-full py-4 bg-[#111111] text-white text-[11px] font-semibold uppercase tracking-[0.18em] inline-flex items-center justify-center gap-2 hover:bg-[#333333]"
                >
                  <MessageCircle className="w-4 h-4" />
                  Confirm via WhatsApp
                </a>
                <button
                  type="button"
                  onClick={handleFinishAndReset}
                  className="tactile-btn w-full py-3.5 border border-[#CCCCCC] text-[11px] uppercase tracking-[0.16em] text-[#333333] cursor-pointer"
                >
                  Clear Bag &amp; Continue Shopping
                </button>
              </div>
            </div>
          ) : items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-14">
              <ShoppingBag className="w-8 h-8 text-[#999999] mb-4" strokeWidth={1.3} />
              <h3 className="font-editorial text-2xl text-[#111111]">Your Bag is Empty</h3>
              <p className="mt-2 text-xs text-[#666666] max-w-xs leading-relaxed">
                Explore one-of-one Sandur Lambani sarees, Kasuti silks, and hand-strung tribal
                potlis.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="tactile-btn mt-6 px-7 py-3.5 bg-[#111111] text-white text-[11px] font-semibold uppercase tracking-[0.18em] cursor-pointer"
              >
                Continue Shopping
              </button>
            </div>
          ) : step === 'checkout' ? (
            <form id="studio-checkout-form" onSubmit={handleConfirmReservation} className="space-y-4">
              <p className="text-xs text-[#666666] leading-relaxed">
                Reserve your selected pieces directly from our Sandur house. Our concierge confirms
                every 1-of-1 saree prior to dispatch.
              </p>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-[0.16em] text-[#333333] mb-1.5">
                  Full Name *
                </label>
                <input
                  required
                  type="text"
                  value={patronName}
                  onChange={(e) => setPatronName(e.target.value)}
                  placeholder="e.g. Ananya Deshpande"
                  className="w-full px-3.5 py-3 border border-[#CCCCCC] text-[16px] sm:text-xs focus:outline-none focus:border-[#111111]"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-[0.16em] text-[#333333] mb-1.5">
                  WhatsApp / Mobile Number *
                </label>
                <input
                  required
                  type="tel"
                  value={patronPhone}
                  onChange={(e) => setPatronPhone(e.target.value)}
                  placeholder="+91 98XXX XXXXX"
                  className="w-full px-3.5 py-3 border border-[#CCCCCC] text-[16px] sm:text-xs focus:outline-none focus:border-[#111111]"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-[0.16em] text-[#333333] mb-1.5">
                  Delivery City &amp; Pincode *
                </label>
                <input
                  required
                  type="text"
                  value={patronCity}
                  onChange={(e) => setPatronCity(e.target.value)}
                  placeholder="Bengaluru, Karnataka 560001"
                  className="w-full px-3.5 py-3 border border-[#CCCCCC] text-[16px] sm:text-xs focus:outline-none focus:border-[#111111]"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-[0.16em] text-[#333333] mb-1.5">
                  Styling / Gift Note
                </label>
                <textarea
                  rows={2}
                  value={giftNote}
                  onChange={(e) => setGiftNote(e.target.value)}
                  placeholder="Optional fall/pico request or gift note..."
                  className="w-full px-3.5 py-2.5 border border-[#CCCCCC] text-xs focus:outline-none focus:border-[#111111] resize-none"
                />
              </div>

              <div className="p-4 bg-[#F7F7F7] border border-[#E5E5E5] space-y-2 text-xs">
                {items.map((item) => (
                  <div key={item.product.id} className="flex justify-between gap-2">
                    <span className="text-[#444444] truncate">
                      {item.product.name} × {item.quantity}
                    </span>
                    <span className="font-semibold shrink-0">
                      {formatINR(item.product.price * item.quantity)}
                    </span>
                  </div>
                ))}
                <div className="pt-2 border-t border-[#E0E0E0] flex justify-between font-semibold">
                  <span>Order Total</span>
                  <span>{formatINR(subtotal)}</span>
                </div>
              </div>
            </form>
          ) : (
            <div className="space-y-6">
              {items.map(({ product, quantity }) => (
                <div key={product.id} className="flex gap-4 pb-5 border-b border-[#EFEFEF]">
                  <div className="w-20 h-26 bg-[#F5F5F5] shrink-0 overflow-hidden">
                    <SafeImage
                      src={product.image}
                      fallbackSrc={product.fallbackImage}
                      alt={product.name}
                      objectPosition={product.objectPosition}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#111111]">
                        {product.craftTechnique}
                      </p>
                      <h4 className="text-xs text-[#333333] leading-snug mt-0.5 line-clamp-2">
                        {product.name}
                      </h4>
                      <p className="text-xs font-semibold text-[#111111] mt-1">
                        {formatINR(product.price)}
                      </p>
                    </div>

                    <div className="flex items-center justify-between mt-3">
                      <div className="inline-flex items-center border border-[#CCCCCC]">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(product.id, -1)}
                          aria-label="Decrease quantity"
                          className="p-1.5 hover:bg-[#F5F5F5] cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-medium w-6 text-center">{quantity}</span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(product.id, 1)}
                          aria-label="Increase quantity"
                          className="p-1.5 hover:bg-[#F5F5F5] cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => onRemove(product.id)}
                        aria-label="Remove item"
                        className="text-[#767676] hover:text-[#111111] p-1 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              {/* Going Going Gone / The Outnet Style Under-₹1,500 Complete-the-Look Add-Ons */}
              {addOnSuggestions.length > 0 && (
                <div className="pt-2">
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#111111] mb-3">
                    Complete The Look · Under ₹1,500
                  </p>
                  <div className="space-y-2.5">
                    {addOnSuggestions.map((addon) => (
                      <div
                        key={addon.id}
                        className="flex items-center gap-3 p-2.5 bg-[#F7F7F7] border border-[#E5E5E5]"
                      >
                        <div className="w-12 h-14 bg-[#EFEFEF] shrink-0 overflow-hidden">
                          <SafeImage
                            src={addon.image}
                            fallbackSrc={addon.fallbackImage}
                            alt={addon.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-medium text-[#111111] leading-snug line-clamp-2">
                            {addon.name}
                          </p>
                          <p className="text-xs font-semibold text-[#B21E24] mt-0.5">
                            {formatINR(addon.price)}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onAddToBag(addon)}
                          className="tactile-btn px-3 py-1.5 bg-[#111111] text-white text-[10px] font-semibold uppercase tracking-[0.14em] hover:bg-[#333333] cursor-pointer shrink-0"
                        >
                          + Add
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && step !== 'confirmed' && (
          <div className="p-6 border-t border-[#E5E5E5] bg-[#FAFAFA] space-y-3">
            {totalDirectSavings > 0 && (
              <div className="flex items-center justify-between text-[11px] text-[#B21E24]">
                <span className="uppercase tracking-[0.12em] font-semibold">
                  Sandur Direct Savings
                </span>
                <span className="font-semibold">−{formatINR(totalDirectSavings)}</span>
              </div>
            )}
            <div className="flex items-baseline justify-between">
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#111111]">
                Subtotal
              </span>
              <span className="text-lg font-semibold text-[#111111]">{formatINR(subtotal)}</span>
            </div>

            {step === 'bag' ? (
              <>
                <button
                  type="button"
                  onClick={() => setStep('checkout')}
                  className="tactile-btn w-full py-4 bg-[#111111] text-white text-[11px] font-semibold uppercase tracking-[0.2em] hover:bg-[#333333] cursor-pointer"
                >
                  Proceed to Checkout
                </button>
                <a
                  href={buildWhatsAppSummary()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tactile-btn w-full py-3.5 border border-[#111111] text-[#111111] text-[11px] font-semibold uppercase tracking-[0.18em] inline-flex items-center justify-center gap-2 hover:bg-[#F3F3F3]"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  Express WhatsApp Order
                </a>
              </>
            ) : (
              <button
                type="submit"
                form="studio-checkout-form"
                className="tactile-btn w-full py-4 bg-[#111111] text-white text-[11px] font-semibold uppercase tracking-[0.2em] hover:bg-[#B21E24] cursor-pointer"
              >
                Reserve Order · {formatINR(subtotal)}
              </button>
            )}
          </div>
        )}
      </aside>
    </div>
  );
}
