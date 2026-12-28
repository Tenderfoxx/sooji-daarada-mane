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
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 animate-backdrop-fade"
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
    >
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-xs"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-5xl max-h-[92vh] overflow-y-auto bg-white text-[#111111] border border-[#E5E5E5] shadow-2xl animate-modal-reveal">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product view"
          className="tactile-btn absolute top-4 right-4 z-20 w-9 h-9 bg-white border border-[#E5E5E5] text-[#111111] flex items-center justify-center hover:bg-[#111111] hover:text-white cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left 6 Cols — Sharp Gallery Images */}
          <div className="lg:col-span-6 bg-[#F7F7F7] p-4 sm:p-6 flex flex-col sm:flex-row gap-3">
            {images.length > 1 && (
              <div className="flex sm:flex-col gap-2 order-2 sm:order-1">
                {images.map((img, idx) => (
                  <button
                    key={img}
                    type="button"
                    onClick={() => setSelectedImage(img)}
                    className={`w-16 h-20 overflow-hidden border cursor-pointer shrink-0 ${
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

            <div className="flex-1 aspect-[3/4] bg-[#EFEFEF] overflow-hidden order-1 sm:order-2">
              <SafeImage
                src={selectedImage || product.image}
                fallbackSrc={product.fallbackImage}
                alt={product.name}
                objectPosition={product.objectPosition}
                loading="eager"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Right 6 Cols — Net-a-Porter Style PDP Column */}
          <div className="lg:col-span-6 p-6 sm:p-9 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em]">
                <span className="text-[#111111]">{product.craftTechnique}</span>
                <span className="text-[#CCCCCC]">·</span>
                <span className="text-[#767676]">{product.collectionLabel}</span>
              </div>

              <h3 className="mt-2 font-editorial text-2xl sm:text-3xl text-[#000000] leading-snug pr-8">
                {product.name}
              </h3>

              {/* Serene Direct-from-Sandur Pricing */}
              <div className="mt-4 pb-5 border-b border-[#E5E5E5]">
                <div className="flex items-baseline gap-3">
                  <span className="text-xl font-medium text-[#111111]">
                    {formatINR(product.price)}
                  </span>
                  <span className="text-xs text-[#767676]">
                    Direct from Sandur · Inclusive of taxes
                  </span>
                </div>

                <p className="mt-2 text-[11px] text-[#555555]">
                  {product.stockLeft === 1 ? (
                    <span className="font-serif-display italic text-sm text-[#111111]">
                      One of One · Singular hand-stitched edition ready for 24h insured dispatch
                    </span>
                  ) : (
                    <span>
                      Available from our Sandur house ({product.stockLeft} crafted) · 24h insured dispatch
                    </span>
                  )}
                </p>
              </div>

              {/* Primary Stark Action Stack */}
              <div className="mt-5 space-y-2.5">
                <button
                  type="button"
                  onClick={handleAdd}
                  className={`tactile-btn w-full py-4 text-[11px] font-semibold uppercase tracking-[0.2em] flex items-center justify-center gap-2 cursor-pointer ${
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
                    className="tactile-btn py-3.5 border border-[#CCCCCC] hover:border-[#111111] text-[10px] font-semibold uppercase tracking-[0.16em] text-[#111111] inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Heart className="w-3.5 h-3.5" fill={isSaved ? '#111111' : 'none'} />
                    {isSaved ? 'Saved' : 'Add to Wishlist'}
                  </button>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tactile-btn py-3.5 border border-[#CCCCCC] hover:border-[#111111] text-[10px] font-semibold uppercase tracking-[0.16em] text-[#111111] inline-flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    Live Video Preview
                  </a>
                </div>
              </div>

              {/* Net-a-Porter Style Collapsible Specification Accordions */}
              <div className="mt-7 divide-y divide-[#E5E5E5] border-t border-b border-[#E5E5E5] text-xs">
                <div>
                  <button
                    type="button"
                    onClick={() => setOpenAccordion('notes')}
                    className="w-full py-3.5 flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.16em] text-[#111111] cursor-pointer"
                  >
                    <span>Editor&apos;s Notes</span>
                    {openAccordion === 'notes' ? (
                      <ChevronUp className="w-3.5 h-3.5" />
                    ) : (
                      <ChevronDown className="w-3.5 h-3.5" />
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
                    className="w-full py-3.5 flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.16em] text-[#111111] cursor-pointer"
                  >
                    <span>Size, Weave &amp; Provenance</span>
                    {openAccordion === 'details' ? (
                      <ChevronUp className="w-3.5 h-3.5" />
                    ) : (
                      <ChevronDown className="w-3.5 h-3.5" />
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
                    className="w-full py-3.5 flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.16em] text-[#111111] cursor-pointer"
                  >
                    <span>Care &amp; Artisan Policy</span>
                    {openAccordion === 'care' ? (
                      <ChevronUp className="w-3.5 h-3.5" />
                    ) : (
                      <ChevronDown className="w-3.5 h-3.5" />
                    )}
                  </button>
                  {openAccordion === 'care' && (
                    <ul className="pb-4 space-y-1.5 text-[#444444]">
                      {product.careInstructions.map((line) => (
                        <li key={line}>• {line}</li>
                      ))}
                      <li className="text-[#B21E24]">
                        • Hand-embroidered pieces are non-returnable; live WhatsApp inspection is
                        offered prior to dispatch.
                      </li>
                    </ul>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
