import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { JOURNAL_ARTICLES, JournalArticle } from '../data/editorial';
import { SafeImage } from './SafeImage';

interface JournalSectionProps {
  onModalStateChange?: (isOpen: boolean) => void;
}

export function JournalSection({ onModalStateChange }: JournalSectionProps) {
  const [activeArticle, setActiveArticle] = useState<JournalArticle | null>(null);

  useEffect(() => {
    onModalStateChange?.(Boolean(activeArticle));
  }, [activeArticle, onModalStateChange]);

  useEffect(() => {
    if (!activeArticle) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveArticle(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeArticle]);

  return (
    <>
      <section id="journal" className="py-12 sm:py-16 lg:py-20 bg-[#F8F7F4] border-b border-[#E6E3DD]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-10">
          <div className="pb-6 sm:pb-7 border-b border-[#E0DDD6]">
            <h2 className="font-editorial text-[1.9rem] sm:text-[2.75rem] text-[#141413] leading-tight">
              Journal
            </h2>
          </div>

          {/* Horizontal Swipe Carousel on Mobile + 3-Col Grid on Desktop */}
          <div className="mt-7 sm:mt-8 flex overflow-x-auto no-scrollbar snap-x snap-mandatory gap-4 -mx-4 px-4 pb-1 md:grid md:grid-cols-3 md:gap-7 lg:gap-8 md:mx-0 md:px-0 md:overflow-visible">
            {JOURNAL_ARTICLES.map((article) => (
              <article
                key={article.id}
                className="group w-[82vw] max-w-[315px] shrink-0 snap-start md:w-auto md:max-w-none flex flex-col bg-[#FCFBFA] border border-[#E5E2DC]"
              >
                <button
                  type="button"
                  onClick={() => setActiveArticle(article)}
                  className="block w-full aspect-[16/10.5] bg-[#EFECE5] overflow-hidden text-left cursor-pointer"
                >
                  <SafeImage
                    src={article.image}
                    fallbackSrc={article.fallbackImage}
                    alt={article.title}
                    objectPosition="center center"
                    className="editorial-img-zoom w-full h-full object-cover contrast-[1.06] saturate-[1.07]"
                  />
                </button>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <button
                      type="button"
                      onClick={() => setActiveArticle(article)}
                      className="block text-left font-editorial text-xl sm:text-[1.42rem] leading-[1.28] text-[#141413] group-hover:underline underline-offset-4 cursor-pointer"
                    >
                      {article.title}
                    </button>
                    <p className="mt-3 text-sm text-[#54524E] leading-[1.75] font-light line-clamp-3">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="pt-5">
                    <button
                      type="button"
                      onClick={() => setActiveArticle(article)}
                      className="nap-link text-[#141413] cursor-pointer"
                    >
                      Read Story
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Clean Story Reader Modal */}
      {activeArticle && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center p-0 sm:p-8 animate-backdrop-fade"
          role="dialog"
          aria-modal="true"
          aria-label={activeArticle.title}
        >
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-xs"
            onClick={() => setActiveArticle(null)}
          />
          <article
            data-lenis-prevent
            className="relative z-10 w-full h-full sm:h-auto max-w-3xl sm:max-h-[88vh] overflow-y-auto overscroll-contain bg-[#FCFBFA] text-[#141413] sm:border border-[#E5E2DC] shadow-2xl animate-modal-reveal"
          >
            <button
              type="button"
              onClick={() => setActiveArticle(null)}
              aria-label="Close story"
              className="tactile-btn sticky top-4 float-right mr-4 mt-4 z-20 w-9 h-9 bg-[#141413] text-white flex items-center justify-center hover:bg-[#333230] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="aspect-[16/9] w-full overflow-hidden bg-[#EFECE5]">
              <SafeImage
                src={activeArticle.image}
                fallbackSrc={activeArticle.fallbackImage}
                alt={activeArticle.title}
                className="w-full h-full object-cover contrast-[1.06] saturate-[1.06]"
              />
            </div>

            <div className="p-7 sm:p-11">
              <h3 className="font-editorial text-3xl sm:text-4xl leading-tight text-[#141413]">
                {activeArticle.title}
              </h3>

              <div className="mt-7 space-y-6 text-sm sm:text-[15px] leading-[1.9] text-[#3E3C39] font-light">
                {activeArticle.sections.map((sec, idx) => (
                  <div key={idx}>
                    {sec.heading && (
                      <h4 className="font-editorial text-xl text-[#141413] mb-2 font-normal">
                        {sec.heading}
                      </h4>
                    )}
                    <p>{sec.body}</p>
                  </div>
                ))}
              </div>

              <div className="mt-10 pt-5 border-t border-[#E6E3DD] flex items-center justify-end">
                <button
                  type="button"
                  onClick={() => setActiveArticle(null)}
                  className="tactile-btn px-6 py-2.5 bg-[#141413] text-[#F8F7F4] text-xs font-semibold uppercase tracking-[0.16em] cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </article>
        </div>
      )}
    </>
  );
}
