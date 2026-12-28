import { useEffect, useState } from 'react';
import { Check, ChevronDown, ChevronUp, Heart, MessageCircle, X } from 'lucide-react';
import { BRAND_CONTACT, Product, formatINR } from '../data/catalog';
import { SafeImage } from './SafeImage';

interface ProductModalProps {
  product: Product | null;
  isSaved: boolean;
  onClose: () => void;
  onAddToBag: (product: Product) => void;
  onToggleWishlist: (product: Product) => void;
}

export function ProductModal({
  product,
  isSaved,
  onClose,
  onAddToBag,
  onToggleWishlist,
}: ProductModalProps) {
  const [selectedImage, setSelectedImage] = useState<string>(product?.image ?? '');
  const [justAdded, setJustAdded] = useState(false);
  const [openAccordion, setOpenAccordion] = useState<'notes' | 'details' | 'care'>('notes');

  useEffect(() => {
    if (product) {
      setSelectedImage(product.image);
      setJustAdded(false);
      setOpenAccordion('notes');
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [product, onClose]);

  if (!product) return null;

  const images = [product.image, ...(product.secondaryImage ? [product.secondaryImage] : [])];

  const whatsappUrl = `https://wa.me/${BRAND_CONTACT.phoneRaw}?text=${encodeURIComponent(
    `Namaste Nirmala ji, I would like a live photo/video preview of "${product.name}" (${formatINR(
      product.price
    )}) from Sooji Daarada Mane.`
  )}`;

  const handleAdd = () => {
    onAddToBag(product);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1700);
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-0 sm:p-6 animate-backdrop-fade"
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
    >
      <div className="absolute inset-0 bg-black/60 backdrop-blur-xs" onClick={onClose} />

      <div className="relative z-10 w-full h-full sm:h-auto max-w-5xl sm:max-h-[92vh] flex flex-col bg-white text-[#111111] sm:border border-[#E5E5E5] shadow-2xl overflow-hidden animate-modal-reveal">
        {/* Mobile Sticky Top Header Bar — Zero Navbar Bleed */}
        <div className="sm:hidden shrink-0 px-4 h-13 bg-[#FCFBFA] border-b border-[#E6E3DD] flex items-center justify-between gap-3">
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#54524E] truncate">
            {product.collectionLabel}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close product view"
            className="tactile-btn w-10 h-10 -mr-2 flex items-center justify-center text-[#141413] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Desktop Floating Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product view"
          className="tactile-btn hidden sm:flex absolute top-4 right-4 z-20 w-9 h-9 bg-white border border-[#E5E5E5] text-[#111111] items-center justify-center hover:bg-[#111111] hover:text-white cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Scrollable Content Region (data-lenis-prevent ensures native touch & wheel scrolling) */}
        <div data-lenis-prevent className="flex-1 overflow-y-auto overscroll-contain">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left 6 Cols — Sharp Gallery Images */}
            <div className="lg:col-span-6 bg-[#F7F7F7] p-3.5 sm:p-6 flex flex-col sm:flex-row gap-3">
              {images.length > 1 && (
                <div className="flex sm:flex-col gap-2 order-2 sm:order-1">
                  {images.map((img, idx) => (
                    <button
                      key={img}
                      type="button"
                      onClick={() => setSelectedImage(img)}
                      className={`w-14 h-16 sm:w-16 sm:h-20 overflow-hidden border cursor-pointer shrink-0 ${
                        (selectedImage || product.image) === img
                          ? 'border-[#111111]'
                          : 'border-transparent opacity-65 hover:opacity-100'
                      }`}
                    >
                      <SafeImage
                        src={img}
                        fallbackSrc={product.fallbackImage}
                        alt={`${product.name} view ${idx + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}

              <div className="flex-1 aspect-[4/4.1] max-h-[44vh] sm:max-h-none sm:aspect-[3/4] bg-[#EFEFEF] overflow-hidden order-1 sm:order-2">
                <SafeImage
                  src={selectedImage || product.image}
                  fallbackSrc={product.fallbackImage}
                  alt={product.name}
                  objectPosition={product.objectPosition}
                  loading="eager"
                  className="w-full h-full object-cover brightness-[1.02] contrast-[1.05] saturate-[1.07]"
                />
              </div>
            </div>

            {/* Right 6 Cols — Clean PDP Column */}
            <div className="lg:col-span-6 p-5 sm:p-9 pb-8 flex flex-col justify-between">
              <div>
                <h3 className="font-editorial text-2xl sm:text-3xl text-[#141413] leading-snug sm:pr-8">
                  {product.name}
                </h3>

                {/* Direct-from-Sandur Pricing */}
                <div className="mt-3 sm:mt-4 pb-4 sm:pb-5 border-b border-[#E5E5E5]">
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <span className="text-xl font-medium text-[#111111]">
                      {formatINR(product.price)}
                    </span>
                    <span className="text-xs text-[#6E6B66]">
                      Direct from Sandur · Taxes included
                    </span>
                  </div>

                  <p className="mt-2 text-xs text-[#54524E]">
                    {product.stockLeft === 1 ? (
                      <span className="font-serif-display italic text-sm text-[#141413]">
                        One of One · Ships insured within 24 hours
                      </span>
                    ) : (
                      <span>
                        In stock in Sandur ({product.stockLeft} available) · Ships in 24 hours
                      </span>
                    )}
                  </p>
                </div>

                {/* Desktop & Tablet Action Stack (Mobile uses always-visible sticky footer below) */}
                <div className="hidden sm:block mt-5 space-y-2.5">
                  <button
                    type="button"
                    onClick={handleAdd}
                    className={`tactile-btn w-full py-4 text-xs font-semibold uppercase tracking-[0.18em] flex items-center justify-center gap-2 cursor-pointer ${
                      justAdded
                        ? 'bg-[#1D5B3A] text-white'
                        : 'bg-[#111111] text-white hover:bg-[#333333]'
                    }`}
                  >
                    {justAdded ? (
                      <>
                        <Check className="w-4 h-4" />
                        Added to Bag
                      </>
                    ) : (
                      <span>Add to Bag · {formatINR(product.price)}</span>
                    )}
                  </button>

                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => onToggleWishlist(product)}
                      className="tactile-btn py-3.5 border border-[#CCCCCC] hover:border-[#111111] text-xs font-semibold uppercase tracking-[0.14em] text-[#111111] inline-flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Heart className="w-3.5 h-3.5" fill={isSaved ? '#111111' : 'none'} />
                      {isSaved ? 'Saved' : 'Save Piece'}
                    </button>

                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="tactile-btn py-3.5 border border-[#CCCCCC] hover:border-[#111111] text-xs font-semibold uppercase tracking-[0.14em] text-[#111111] inline-flex items-center justify-center gap-2"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      WhatsApp Video
                    </a>
                  </div>
                </div>

                {/* Mobile Inline WhatsApp Preview Link */}
                <div className="sm:hidden mt-4">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tactile-btn w-full py-3 border border-[#CCCCCC] text-xs font-semibold uppercase tracking-[0.14em] text-[#111111] inline-flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Request Live WhatsApp Video
                  </a>
                </div>

                {/* Specification Accordions */}
                <div className="mt-5 sm:mt-7 divide-y divide-[#E5E5E5] border-t border-b border-[#E5E5E5] text-xs sm:text-sm">
                  <div>
                    <button
                      type="button"
                      onClick={() => setOpenAccordion('notes')}
                      className="w-full py-3.5 flex items-center justify-between text-xs font-bold uppercase tracking-[0.14em] text-[#111111] cursor-pointer"
                    >
                      <span>About This Piece</span>
                      {openAccordion === 'notes' ? (
                        <ChevronUp className="w-4 h-4" />
                      ) : (
                        <ChevronDown className="w-4 h-4" />
                      )}
                    </button>
                    {openAccordion === 'notes' && (
                      <div className="pb-4 space-y-2.5 text-[#444444] leading-relaxed">
                        <p>{product.description}</p>
                        <p className="italic text-[#111111]">“{product.storyNote}”</p>
                      </div>
                    )}
                  </div>

                  <div>
                    <button
                      type="button"
                      onClick={() => setOpenAccordion('details')}
                      className="w-full py-3.5 flex items-center justify-between text-xs font-bold uppercase tracking-[0.14em] text-[#111111] cursor-pointer"
                    >
                      <span>Fabric &amp; Sizing</span>
                      {openAccordion === 'details' ? (
                        <ChevronUp className="w-4 h-4" />
                      ) : (
                        <ChevronDown className="w-4 h-4" />
                      )}
                    </button>
                    {openAccordion === 'details' && (
                      <ul className="pb-4 space-y-1.5 text-[#444444]">
                        <li>
                          <strong className="text-[#111111]">Fabric:</strong> {product.fabric}
                        </li>
                        <li>
                          <strong className="text-[#111111]">Craft Time:</strong> {product.artisanHours}
                        </li>
                        <li>
                          <strong className="text-[#111111]">Origin:</strong> {product.origin}
                        </li>
                        <li>
                          <strong className="text-[#111111]">Includes:</strong> {product.blouseIncluded}
                        </li>
                        <li>
                          <strong className="text-[#111111]">Dimensions:</strong> {product.dimensions}
                        </li>
                      </ul>
                    )}
                  </div>

                  <div>
                    <button
                      type="button"
                      onClick={() => setOpenAccordion('care')}
                      className="w-full py-3.5 flex items-center justify-between text-xs font-bold uppercase tracking-[0.14em] text-[#111111] cursor-pointer"
                    >
                      <span>Care &amp; Returns</span>
                      {openAccordion === 'care' ? (
                        <ChevronUp className="w-4 h-4" />
                      ) : (
                        <ChevronDown className="w-4 h-4" />
                      )}
                    </button>
                    {openAccordion === 'care' && (
                      <ul className="pb-4 space-y-1.5 text-[#444444]">
                        {product.careInstructions.map((line) => (
                          <li key={line}>• {line}</li>
                        ))}
                        <li className="text-[#B21E24]">
                          • Hand-embroidered pieces are non-returnable; live WhatsApp video
                          inspection is offered before dispatch.
                        </li>
                      </ul>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Always-Visible Sticky Bottom Action Bar (One-Thumb Add to Bag + Save) */}
        <div className="sm:hidden shrink-0 px-4 py-3 bg-[#FCFBFA] border-t border-[#E6E3DD] flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => onToggleWishlist(product)}
            aria-label={isSaved ? 'Remove from saved' : 'Save piece'}
            className="tactile-btn w-12 h-12 shrink-0 border border-[#C8C4BC] bg-white flex items-center justify-center text-[#141413] cursor-pointer"
          >
            <Heart className="w-5 h-5" strokeWidth={1.6} fill={isSaved ? '#141413' : 'none'} />
          </button>

          <button
            type="button"
            onClick={handleAdd}
            className={`tactile-btn flex-1 h-12 text-xs font-semibold uppercase tracking-[0.16em] flex items-center justify-center gap-2 cursor-pointer ${
              justAdded ? 'bg-[#1D5B3A] text-white' : 'bg-[#141413] text-[#F8F7F4]'
            }`}
          >
            {justAdded ? (
              <>
                <Check className="w-4 h-4" />
                Added to Bag
              </>
            ) : (
              <span>Add to Bag · {formatINR(product.price)}</span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
