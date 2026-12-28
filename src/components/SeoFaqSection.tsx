import type { Lang } from '../types/parenting';
import { SEO_FAQ, pick } from '../data/seo';

/** Visible answer-first FAQ on the home page. The same Q&A is mirrored in
 *  FAQPage structured data, so answer engines quote content parents can see. */
export function SeoFaqSection({ lang }: { lang: Lang }) {
  return (
    <section
      aria-labelledby="seo-faq-heading"
      className="border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 py-10 sm:px-6"
    >
      <div className="mx-auto max-w-[860px]">
        <h2
          id="seo-faq-heading"
          className="font-display text-2xl font-semibold text-[var(--ink-primary)] sm:text-3xl"
        >
          {lang === 'bm' ? 'Soalan Lazim Ibu Bapa' : 'Parents’ Frequently Asked Questions'}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
          {lang === 'bm'
            ? 'Jawapan ringkas tentang Nurtura Atlas, panduan keibubapaan percuma dalam Bahasa Melayu dan English.'
            : 'Short answers about Nurtura Atlas, the free parenting guide in Bahasa Melayu and English.'}
        </p>
        <div className="mt-6 flex flex-col gap-3">
          {SEO_FAQ.map((item) => (
            <details
              key={item.question.en}
              className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-4 py-3"
            >
              <summary className="min-h-[44px] cursor-pointer py-1 font-semibold text-[var(--ink-primary)]">
                {pick(item.question, lang)}
              </summary>
              <p className="pb-2 pt-1 text-sm leading-relaxed text-[var(--ink-secondary)]">
                {pick(item.answer, lang)}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
