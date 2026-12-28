import { useEffect, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { JOURNAL_ARTICLES, JournalArticle } from '../data/editorial';
import { SafeImage } from './SafeImage';

interface JournalSectionProps {
  onModalStateChange?: (isOpen: boolean) => void;
}

// Distinct Horizontal Editorial Index List — Zero Structural Repetition With Product Grids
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
      <section id="journal" className="py-24 sm:py-32 bg-[#F8F7F4] border-b border-[#E6E3DD]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-10 border-b border-[#E0DDD6]">
            <h2 className="font-editorial text-3xl sm:text-5xl text-[#141413]">
              The Sandur Journal
            </h2>
            <p className="max-w-md text-xs sm:text-sm text-[#54524E] leading-relaxed font-light">
              Field monographs on GI 134 stitches, Ilkal pit-looms, and heirloom textile care.
            </p>
          </div>

          {/* Architectural Full-Width Horizontal Essay Index */}
          <div className="divide-y divide-[#E4E1DA]">
            {JOURNAL_ARTICLES.map((article) => (
              <article
                key={article.id}
                onClick={() => setActiveArticle(article)}
                className="group py-9 sm:py-11 grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-10 items-center cursor-pointer transition-colors hover:bg-[#F1EFE9]/60 px-2 -mx-2"
              >
                <div className="md:col-span-2 flex md:flex-col justify-between gap-1 text-[10px] uppercase tracking-[0.2em] text-[#787570]">
                  <span className="font-editorial text-lg text-[#141413] tracking-normal">
                    {article.date}
                  </span>
                  <span>{article.readTime}</span>
                </div>

                <div className="md:col-span-6">
                  <h3 className="font-editorial text-2xl sm:text-[1.85rem] leading-[1.2] text-[#141413] group-hover:underline underline-offset-4">
                    {article.title}
                  </h3>
                  <p className="mt-3 text-xs sm:text-sm text-[#54524E] leading-[1.8] font-light max-w-xl">
                    {article.excerpt}
                  </p>
                </div>

                <div className="md:col-span-3">
                  <div className="aspect-[16/10] bg-[#1C1A18] overflow-hidden">
                    <SafeImage
                      src={article.image}
                      fallbackSrc={article.fallbackImage}
                      alt={article.title}
                      objectPosition="center center"
                      className="editorial-img-zoom w-full h-full object-cover contrast-[1.08] saturate-[1.1]"
                    />
                  </div>
                </div>

                <div className="md:col-span-1 hidden md:flex justify-end">
                  <span className="w-10 h-10 border border-[#D4D0C8] flex items-center justify-center text-[#141413] group-hover:bg-[#141413] group-hover:text-[#F8F7F4] group-hover:border-[#141413] transition-colors">
                    <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial Essay Reader Modal */}
      {activeArticle && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 animate-backdrop-fade"
          role="dialog"
          aria-modal="true"
          aria-label={activeArticle.title}
        >
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-xs"
            onClick={() => setActiveArticle(null)}
          />
          <article className="relative z-10 w-full max-w-3xl max-h-[88vh] overflow-y-auto bg-[#FCFBFA] text-[#141413] border border-[#E5E2DC] shadow-2xl animate-modal-reveal">
            <button
              type="button"
              onClick={() => setActiveArticle(null)}
              aria-label="Close monograph"
              className="tactile-btn sticky top-4 float-right mr-4 mt-4 z-20 w-9 h-9 bg-[#141413] text-white flex items-center justify-center hover:bg-[#333230] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="aspect-[16/9] w-full overflow-hidden bg-[#1C1A18]">
              <SafeImage
                src={activeArticle.image}
                fallbackSrc={activeArticle.fallbackImage}
                alt={activeArticle.title}
                className="w-full h-full object-cover contrast-[1.06] saturate-[1.08]"
              />
            </div>

            <div className="p-7 sm:p-11">
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#787570]">
                {activeArticle.category} · {activeArticle.readTime}
              </p>
              <h3 className="mt-2.5 font-editorial text-3xl sm:text-4xl leading-tight text-[#141413]">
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

              <div className="mt-10 pt-5 border-t border-[#E6E3DD] flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#787570]">
                  Sooji Daarada Mane · Sandur Archive
                </span>
                <button
                  type="button"
                  onClick={() => setActiveArticle(null)}
                  className="tactile-btn px-6 py-2.5 bg-[#141413] text-[#F8F7F4] text-[11px] font-semibold uppercase tracking-[0.16em] cursor-pointer"
                >
                  Close Essay
                </button>
              </div>
            </div>
          </article>
        </div>
      )}
    </>
  );
}
