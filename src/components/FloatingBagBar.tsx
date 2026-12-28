import { ArrowRight, Check, ShoppingBag } from 'lucide-react';
import { formatINR } from '../data/catalog';
import { BagItem } from './BagDrawer';
import { SafeImage } from './SafeImage';

interface FloatingBagBarProps {
  items: BagItem[];
  hidden?: boolean;
  justAddedNote?: string | null;
  onOpenBag: () => void;
}

const FREE_SHIPPING_THRESHOLD = 5000;

export function FloatingBagBar({
  items,
  hidden = false,
  justAddedNote,
  onOpenBag,
}: FloatingBagBarProps) {
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  if (hidden || totalCount === 0) return null;

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const previewItems = items.slice(-2).reverse();
  const freeShipping = subtotal >= FREE_SHIPPING_THRESHOLD;
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  return (
    <div
      className="fixed inset-x-3.5 bottom-3.5 sm:inset-x-auto sm:left-1/2 sm:-translate-x-1/2 sm:bottom-5 sm:w-full sm:max-w-[440px] z-40 animate-modal-reveal"
      style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
    >
      <button
        type="button"
        onClick={onOpenBag}
        aria-label={`Open shopping bag with ${totalCount} ${totalCount === 1 ? 'piece' : 'pieces'}, total ${formatINR(subtotal)}`}
        className="tactile-btn group w-full bg-[#141413]/96 backdrop-blur-xl text-[#F8F7F4] border border-white/14 shadow-[0_22px_50px_-14px_rgba(20,20,19,0.58)] px-3.5 py-2.5 sm:px-4 sm:py-3 flex items-center justify-between gap-3 text-left cursor-pointer"
      >
        {/* Left: Stacked Piece Thumbnails + Crisp Editorial Total */}
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex items-center shrink-0">
            {previewItems.map((entry, idx) => (
              <div
                key={entry.product.id}
                className={`w-9 h-11 bg-[#262421] border border-white/20 overflow-hidden shrink-0 ${
                  idx > 0 ? '-ml-3 shadow-md' : ''
                }`}
              >
                <SafeImage
                  src={entry.product.image}
                  fallbackSrc={entry.product.fallbackImage}
                  alt={entry.product.name}
                  objectPosition={entry.product.objectPosition}
                  loading="eager"
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="font-editorial text-[14px] sm:text-base tracking-[0.01em] text-[#F8F7F4] whitespace-nowrap">
                {totalCount} {totalCount === 1 ? 'Piece' : 'Pieces'} · {formatINR(subtotal)}
              </span>
            </div>

            {justAddedNote ? (
              <p className="mt-0.5 text-[11px] text-[#E6DFD1] inline-flex items-center gap-1 truncate max-w-full">
                <Check className="w-3 h-3 shrink-0" strokeWidth={2.2} />
                <span className="truncate">{justAddedNote}</span>
              </p>
            ) : (
              <p className="mt-0.5 text-[11px] text-white/68 truncate">
                {freeShipping
                  ? 'Free insured shipping'
                  : `Add ${formatINR(remaining)} for free shipping`}
              </p>
            )}
          </div>
        </div>

        {/* Right: Sculpted Cream View Bag Trigger */}
        <span className="shrink-0 inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-2.5 bg-[#F8F7F4] text-[#141413] text-[11px] font-semibold uppercase tracking-[0.12em] sm:tracking-[0.14em] group-hover:bg-white transition-colors">
          <ShoppingBag className="hidden sm:block w-3.5 h-3.5" strokeWidth={1.7} />
          <span>View Bag</span>
          <ArrowRight
            className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5"
            strokeWidth={1.8}
          />
        </span>
      </button>
    </div>
  );
}
