import type { AgeStageId, Lang, ParentScript } from '../types/parenting';
import { AGE_STAGE_LABELS, UI_COPY, t } from '../data/uiCopy';

export function formatScriptQuote(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';

  // If string is already cleanly wrapped in a single outer pair of quotes and has no other internal quotes
  const unwrapped = trimmed.replace(/^[“"]|[”"]$/g, '').trim();
  const hasInternalQuotes = /["“”]/.test(unwrapped);
  const startsWithNarrativePrefix =
    /^(snapping|menengking|yelling|menjerit|saying|berkata|whispering|berbisik|to your spouse|kepada pasangan|sighing|mengeluh|staring|memandang)\b[,:\s]/i.test(
      unwrapped
    ) || /^[A-Za-zÀ-ÿ\s]{2,28}:\s+["“]/.test(unwrapped);

  if (hasInternalQuotes || startsWithNarrativePrefix) {
    // Strip outer wrapping quotes only if they wrap the entire mixed narrative string
    if (
      (trimmed.startsWith('“') && trimmed.endsWith('”')) ||
      (trimmed.startsWith('"') && trimmed.endsWith('"'))
    ) {
      return unwrapped;
    }
    return trimmed;
  }

  return `“${unwrapped}”`;
}

export function ScriptPair({
  script,
  lang,
  showAgeLabel = false,
}: {
  script: ParentScript;
  lang: Lang;
  showAgeLabel?: boolean;
}) {
  const ageText =
    showAgeLabel && script.ageStages && script.ageStages.length > 0
      ? script.ageStages.map((s: AgeStageId) => t(AGE_STAGE_LABELS[s], lang)).join(' · ')
      : null;

  return (
    <div className="rounded-lg bg-[var(--bg-recess)] p-5">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="text-base font-semibold text-[var(--ink-primary)]">
          {t(script.situation, lang)}
        </p>
        {ageText && (
          <span className="text-[13px] font-medium text-[var(--ink-muted)] tabular-nums">
            {ageText}
          </span>
        )}
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="min-w-0 border-l-2 border-[var(--border-strong)] pl-3.5">
          <p className="text-xs font-semibold text-[var(--ink-muted)]">
            {t(UI_COPY.dossier.insteadOf, lang)}
          </p>
          <p className="mt-1 text-sm leading-relaxed text-[var(--ink-secondary)]">
            {formatScriptQuote(t(script.insteadOf, lang))}
          </p>
        </div>

        <div className="min-w-0 border-l-2 border-[var(--accent-primary)] pl-3.5">
          <p className="text-xs font-semibold text-[var(--accent-primary)]">
            {t(UI_COPY.dossier.trySaying, lang)}
          </p>
          <p className="mt-1 text-sm font-medium leading-relaxed text-[var(--ink-primary)]">
            {formatScriptQuote(t(script.trySaying, lang))}
          </p>
        </div>
      </div>

      <p className="mt-4 border-t border-[var(--border-hairline)] pt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
        <span className="font-semibold text-[var(--ink-primary)]">
          {t(UI_COPY.dossier.whyItWorks, lang)}:{' '}
        </span>
        {t(script.whyItWorks, lang)}
      </p>
    </div>
  );
}
