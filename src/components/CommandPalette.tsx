import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import type {
  AgeStageGuide,
  BookEntry,
  ConvergenceLaw,
  CrisisPlaybook,
  Lang,
  NeurobiologyThinker,
  SexEdStageGuide,
  SingleParentTrack,
} from '../types/parenting';
import { UI_COPY, t } from '../data/uiCopy';
import {
  MALAYSIA_PATHWAY,
  SPECIAL_NEEDS_CONDITIONS,
  SPECIAL_NEEDS_OVERVIEW,
} from '../data/specialNeeds';
import type { SpecialNeedsSubpage } from '../data/specialNeeds/types';
import {
  FLAGSHIP_INFOGRAPHICS,
  MICRO_HABITS,
  type QuickGuideTab,
} from '../data/microHabits';
import {
  ALL_KITCHEN_RECIPES,
  COOKING_GUIDE_PILLARS,
  type KitchenTab,
} from '../data/kitchen';
import type { AgeStageId } from '../types/parenting';

type SearchResult =
  | { kind: 'book'; id: string; title: string; subtitle: string; bookNumber: number }
  | { kind: 'playbook'; id: string; title: string; subtitle: string; playbookId: string }
  | { kind: 'singleparent'; id: string; title: string; subtitle: string; trackId: SingleParentTrack['id'] }
  | { kind: 'stage'; id: string; title: string; subtitle: string; stageId: AgeStageGuide['id'] }
  | { kind: 'law'; id: string; title: string; subtitle: string }
  | { kind: 'neurobiology'; id: string; title: string; subtitle: string }
  | { kind: 'sexed'; id: string; title: string; subtitle: string }
  | { kind: 'special-needs'; id: string; title: string; subtitle: string; subpage: SpecialNeedsSubpage }
  | { kind: 'quick-guide'; id: string; title: string; subtitle: string; tab: QuickGuideTab; habitId?: string }
  | { kind: 'kitchen'; id: string; title: string; subtitle: string; tab: KitchenTab; stage?: AgeStageId; recipeId?: string };

export function CommandPalette({
  open,
  onClose,
  lang,
  books,
  playbooks,
  stages,
  laws,
  thinkers,
  sexEdStages,
  singleParentTracks,
  onSelectBook,
  onSelectPlaybook,
  onSelectSingleParentTrack,
  onSelectStage,
  onSelectConvergence,
  onSelectNeurobiology,
  onSelectSpecialNeeds,
  onSelectQuickGuide,
  onSelectKitchen,
}: {
  open: boolean;
  onClose: () => void;
  lang: Lang;
  books: BookEntry[];
  playbooks: CrisisPlaybook[];
  stages: AgeStageGuide[];
  laws: ConvergenceLaw[];
  thinkers: NeurobiologyThinker[];
  sexEdStages: SexEdStageGuide[];
  singleParentTracks: SingleParentTrack[];
  onSelectBook: (bookNumber: number) => void;
  onSelectPlaybook: (playbookId: string) => void;
  onSelectSingleParentTrack: (trackId: SingleParentTrack['id']) => void;
  onSelectStage: (stageId: AgeStageGuide['id']) => void;
  onSelectConvergence: () => void;
  onSelectNeurobiology: () => void;
  onSelectSpecialNeeds: (subpage: SpecialNeedsSubpage) => void;
  onSelectQuickGuide: (tab: QuickGuideTab, habitId?: string) => void;
  onSelectKitchen: (tab: KitchenTab, stage?: AgeStageId, recipeId?: string) => void;
}) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    setActiveIndex(0);
    const id = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 20);
    return () => window.clearTimeout(id);
  }, [open]);

  const results = useMemo<SearchResult[]>(() => {
    const q = query.trim().toLowerCase();
    const out: SearchResult[] = [];

    for (const pb of playbooks) {
      const hay = [
        pb.title.en,
        pb.title.bm,
        pb.triggerMoment.en,
        pb.triggerMoment.bm,
        pb.urgencyNote.en,
        pb.urgencyNote.bm,
        pb.step2BeneathBehavior.en,
        pb.step2BeneathBehavior.bm,
        pb.islamicPerspective.summary.en,
        pb.islamicPerspective.summary.bm,
      ]
        .join(' ')
        .toLowerCase();
      if (!q || hay.includes(q)) {
        out.push({
          kind: 'playbook',
          id: `pb-${pb.id}`,
          title: t(pb.title, lang),
          subtitle: t(pb.triggerMoment, lang),
          playbookId: pb.id,
        });
      }
      if (!q && out.length >= 4) break;
    }

    for (const track of singleParentTracks) {
      const hay = [
        track.title.en,
        track.title.bm,
        track.subtitle.en,
        track.subtitle.bm,
        track.realityCheck.en,
        track.realityCheck.bm,
        'ibu tunggal ayah tunggal single mother single father parentification father-hunger',
      ]
        .join(' ')
        .toLowerCase();
      if (q && hay.includes(q)) {
        out.push({
          kind: 'singleparent',
          id: `sp-${track.id}`,
          title: t(track.title, lang),
          subtitle: t(track.subtitle, lang),
          trackId: track.id,
        });
      }
    }

    for (const book of books) {
      const hay = [
        String(book.number),
        book.title,
        book.malayTitle ?? '',
        book.authors.join(' '),
        book.oneLineEssence.en,
        book.oneLineEssence.bm,
        book.topics.join(' '),
        ...book.signatureFrameworks.map((f) => f.name),
      ]
        .join(' ')
        .toLowerCase();

      if (!q || hay.includes(q)) {
        out.push({
          kind: 'book',
          id: `book-${book.number}`,
          title: `#${book.number} ${book.title}`,
          subtitle: `${book.authors.join(', ')} (${book.year})`,
          bookNumber: book.number,
        });
      }
      if (!q && out.length >= 10) break;
    }

    for (const thinker of thinkers) {
      const hay = [
        thinker.name,
        thinker.landmarkWork,
        thinker.field.en,
        thinker.field.bm,
        thinker.coreDiscovery.en,
        thinker.coreDiscovery.bm,
        'love',
        'emotion',
        'conflict',
        'dopamine',
        'pornography',
      ]
        .join(' ')
        .toLowerCase();
      if (q && hay.includes(q)) {
        out.push({
          kind: 'neurobiology',
          id: `thinker-${thinker.id}`,
          title: `${thinker.name} (${thinker.landmarkWork})`,
          subtitle: t(thinker.coreDiscovery, lang),
        });
      }
    }

    for (const sexEd of sexEdStages) {
      const hay = [
        sexEd.title.en,
        sexEd.title.bm,
        sexEd.coreTheme.en,
        sexEd.coreTheme.bm,
        sexEd.whatToTeach.map((w) => `${w.en} ${w.bm}`).join(' '),
        sexEd.digitalAndSocialGuardrails.map((g) => `${g.en} ${g.bm}`).join(' '),
        'sexual education sex ed modesty pornography sextortion love marriage',
      ]
        .join(' ')
        .toLowerCase();
      if (q && hay.includes(q)) {
        out.push({
          kind: 'sexed',
          id: `sexed-${sexEd.id}`,
          title: `${t(sexEd.title, lang)} (${t(sexEd.ageRange, lang)})`,
          subtitle: t(sexEd.coreTheme, lang),
        });
      }
    }

    for (const stage of stages) {
      const hay = `${stage.title.en} ${stage.title.bm} ${stage.ageRange.en} ${stage.headline.en} ${stage.headline.bm}`.toLowerCase();
      if (!q || hay.includes(q)) {
        out.push({
          kind: 'stage',
          id: `stage-${stage.id}`,
          title: `${t(stage.title, lang)} (${t(stage.ageRange, lang)})`,
          subtitle: t(stage.headline, lang),
          stageId: stage.id,
        });
      }
    }

    for (const law of laws) {
      const hay = `${law.title.en} ${law.title.bm} ${law.principle.en} ${law.principle.bm}`.toLowerCase();
      if (!q || hay.includes(q)) {
        out.push({
          kind: 'law',
          id: `law-${law.id}`,
          title: t(law.title, lang),
          subtitle: t(law.principle, lang),
        });
      }
    }

    if (q) {
      const specialNeedsKeywords =
        'special needs neurodiversity anak istimewa oku ok stigma adhd autisme autism asd rsd time blindness disleksia dyslexia dyscalculia dysgraphia speech delay lewat bercakap gagap apraxia sensori spd interoception vestibular gdd down syndrome sindrom down kad oku jkm ppki ppi permata kurnia emk 3pk nasom';

      const overviewHay = [
        SPECIAL_NEEDS_OVERVIEW.heroTitle.en,
        SPECIAL_NEEDS_OVERVIEW.heroTitle.bm,
        SPECIAL_NEEDS_OVERVIEW.heroLead.en,
        SPECIAL_NEEDS_OVERVIEW.heroLead.bm,
        ...SPECIAL_NEEDS_OVERVIEW.observationSignals.map(
          (s) => `${s.prompt.en} ${s.prompt.bm}`
        ),
        specialNeedsKeywords,
      ]
        .join(' ')
        .toLowerCase();
      if (overviewHay.includes(q)) {
        out.push({
          kind: 'special-needs',
          id: 'sn-overview',
          title: t(UI_COPY.specialNeeds.title, lang),
          subtitle: t(SPECIAL_NEEDS_OVERVIEW.heroLead, lang),
          subpage: 'overview',
        });
      }

      const conditionKeywords: Record<string, string> = {
        adhd: 'adhd rsd time blindness executive function hyperactive fokus impuls anak istimewa oku ok',
        autism: 'autisme autism asd spectrum spektrum meltdown stimming anak istimewa oku ok',
        'dyslexia-learning':
          'disleksia dyslexia dyscalculia dysgraphia membaca ejaan menulis learning anak istimewa oku ok',
        'speech-delay':
          'speech delay lewat bercakap gagap apraxia bahasa pertuturan anak istimewa oku ok',
        'sensory-spd':
          'sensori spd interoception vestibular proprioception sensory processing anak istimewa oku ok',
        'gdd-down-syndrome':
          'gdd down syndrome sindrom down global developmental delay anak istimewa oku ok',
      };

      for (const cond of SPECIAL_NEEDS_CONDITIONS) {
        const hay = [
          cond.title.en,
          cond.title.bm,
          cond.subtitle.en,
          cond.subtitle.bm,
          cond.oneLineCompass.en,
          cond.oneLineCompass.bm,
          cond.whatItIs.en,
          cond.whatItIs.bm,
          ...cond.earlySignsByAge.flatMap((g) =>
            g.signs.map((s) => `${s.en} ${s.bm}`)
          ),
          conditionKeywords[cond.id] ?? '',
        ]
          .join(' ')
          .toLowerCase();
        if (hay.includes(q)) {
          out.push({
            kind: 'special-needs',
            id: `sn-${cond.id}`,
            title: t(cond.title, lang),
            subtitle: t(cond.oneLineCompass, lang),
            subpage: cond.id,
          });
        }
      }

      const pathwayHay = [
        MALAYSIA_PATHWAY.title.en,
        MALAYSIA_PATHWAY.title.bm,
        MALAYSIA_PATHWAY.subtitle.en,
        MALAYSIA_PATHWAY.subtitle.bm,
        MALAYSIA_PATHWAY.intro.en,
        MALAYSIA_PATHWAY.intro.bm,
        ...MALAYSIA_PATHWAY.steps.map(
          (st) => `${st.agency} ${st.title.en} ${st.title.bm}`
        ),
        ...MALAYSIA_PATHWAY.supportOrganizations.map(
          (org) => `${org.name} ${org.focus.en} ${org.focus.bm}`
        ),
        'kad oku jkm ppki ppi permata kurnia emk 3pk nasom stigma ok oku anak istimewa malaysia',
      ]
        .join(' ')
        .toLowerCase();
      if (pathwayHay.includes(q)) {
        out.push({
          kind: 'special-needs',
          id: 'sn-malaysia-pathway',
          title: t(MALAYSIA_PATHWAY.title, lang),
          subtitle: t(MALAYSIA_PATHWAY.subtitle, lang),
          subpage: 'malaysia-pathway',
        });
      }

      const quickGuideKeywords =
        'karenah leceh tips bisik 9 minit rutin poster infografik whisper roughhouse repair impatience usefulness quick guide micro habit';

      for (const habit of MICRO_HABITS) {
        const hay = [
          habit.id,
          habit.title.en,
          habit.title.bm,
          habit.posterHeadline.en,
          habit.posterHeadline.bm,
          habit.whyItFeelsSmall.en,
          habit.whyItFeelsSmall.bm,
          habit.hiddenBigImpact.en,
          habit.hiddenBigImpact.bm,
          habit.script.insteadOf.en,
          habit.script.insteadOf.bm,
          habit.script.trySaying.en,
          habit.script.trySaying.bm,
          ...habit.karenahTags.flatMap((tag) => [tag.en, tag.bm]),
          quickGuideKeywords,
        ]
          .join(' ')
          .toLowerCase();
        if (hay.includes(q)) {
          out.push({
            kind: 'quick-guide',
            id: `qg-habit-${habit.id}`,
            title: t(habit.title, lang),
            subtitle: t(habit.hiddenBigImpact, lang),
            tab: 'all',
            habitId: habit.id,
          });
        }
      }

      for (const poster of FLAGSHIP_INFOGRAPHICS) {
        const hay = [
          poster.id,
          poster.title.en,
          poster.title.bm,
          poster.subtitle.en,
          poster.subtitle.bm,
          ...poster.keyTakeaways.flatMap((pt) => [pt.en, pt.bm]),
          'poster infografik infographic cetak print share kongsi',
          quickGuideKeywords,
        ]
          .join(' ')
          .toLowerCase();
        if (hay.includes(q)) {
          out.push({
            kind: 'quick-guide',
            id: `qg-poster-${poster.id}`,
            title: t(poster.title, lang),
            subtitle: t(poster.subtitle, lang),
            tab: 'posters',
          });
        }
      }

      const kitchenKeywords =
        'resepi recipe masak cooking dapur kitchen makanan food bekal lunchbox air fryer rice cooker picky eater cerewet';

      for (const recipe of ALL_KITCHEN_RECIPES) {
        const hay = [
          recipe.id,
          recipe.title.en,
          recipe.title.bm,
          recipe.subtitle.en,
          recipe.subtitle.bm,
          recipe.nutritionHighlight.en,
          recipe.nutritionHighlight.bm,
          ...recipe.ingredients.flatMap((i) => [i.item.en, i.item.bm]),
          ...recipe.tags,
          kitchenKeywords,
        ]
          .join(' ')
          .toLowerCase();
        if (hay.includes(q)) {
          out.push({
            kind: 'kitchen',
            id: `kitchen-recipe-${recipe.id}`,
            title: t(recipe.title, lang),
            subtitle: t(recipe.subtitle, lang),
            tab: 'recipes',
            stage: recipe.stage,
            recipeId: recipe.id,
          });
        }
      }

      for (const pillar of COOKING_GUIDE_PILLARS) {
        const hay = [
          pillar.title.en,
          pillar.title.bm,
          pillar.subtitle.en,
          pillar.subtitle.bm,
          pillar.summary.en,
          pillar.summary.bm,
          kitchenKeywords,
        ]
          .join(' ')
          .toLowerCase();
        if (hay.includes(q)) {
          out.push({
            kind: 'kitchen',
            id: `kitchen-guide-${pillar.id}`,
            title: t(pillar.title, lang),
            subtitle: t(pillar.subtitle, lang),
            tab: 'guide',
          });
        }
      }
    }

    return out.slice(0, 18);
  }, [
    books,
    laws,
    lang,
    playbooks,
    query,
    sexEdStages,
    singleParentTracks,
    stages,
    thinkers,
  ]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const activateResult = (item: SearchResult) => {
    onClose();
    if (item.kind === 'book') onSelectBook(item.bookNumber);
    else if (item.kind === 'playbook') onSelectPlaybook(item.playbookId);
    else if (item.kind === 'singleparent') onSelectSingleParentTrack(item.trackId);
    else if (item.kind === 'stage') onSelectStage(item.stageId);
    else if (item.kind === 'neurobiology' || item.kind === 'sexed') onSelectNeurobiology();
    else if (item.kind === 'special-needs') onSelectSpecialNeeds(item.subpage);
    else if (item.kind === 'quick-guide') onSelectQuickGuide(item.tab, item.habitId);
    else if (item.kind === 'kitchen') onSelectKitchen(item.tab, item.stage, item.recipeId);
    else onSelectConvergence();
  };

  if (!open) return null;

  const groupLabel = (kind: SearchResult['kind']) => {
    switch (kind) {
      case 'book':
        return t(UI_COPY.commandPalette.booksGroup, lang);
      case 'playbook':
        return t(UI_COPY.commandPalette.playbooksGroup, lang);
      case 'singleparent':
        return t(UI_COPY.commandPalette.singleParentGroup, lang);
      case 'stage':
        return t(UI_COPY.commandPalette.stagesGroup, lang);
      case 'neurobiology':
        return t(UI_COPY.commandPalette.neurobiologyGroup, lang);
      case 'sexed':
        return t(UI_COPY.commandPalette.sexEdGroup, lang);
      case 'special-needs':
        return t(UI_COPY.commandPalette.specialNeedsGroup, lang);
      case 'quick-guide':
        return t(UI_COPY.commandPalette.quickGuideGroup, lang);
      case 'kitchen':
        return t(UI_COPY.commandPalette.kitchenGroup, lang);
      case 'law':
        return t(UI_COPY.commandPalette.lawsGroup, lang);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[var(--ink-primary)]/40 px-4 pt-16 sm:pt-24"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={t(UI_COPY.controls.searchShortcut, lang)}
        className="w-full max-w-2xl overflow-hidden rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-lg"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={(e) => {
          if (e.key === 'Escape') {
            e.preventDefault();
            onClose();
          } else if (e.key === 'ArrowDown') {
            e.preventDefault();
            setActiveIndex((prev) => (results.length ? (prev + 1) % results.length : 0));
          } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            setActiveIndex((prev) =>
              results.length ? (prev - 1 + results.length) % results.length : 0
            );
          } else if (e.key === 'Enter' && results[activeIndex]) {
            e.preventDefault();
            activateResult(results[activeIndex]);
          }
        }}
      >
        <div className="flex items-center gap-3 border-b border-[var(--border-hairline)] px-4 py-3">
          <Search className="h-4 w-4 shrink-0 text-[var(--ink-muted)]" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t(UI_COPY.commandPalette.placeholder, lang)}
            className="w-full bg-transparent text-base text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label={t(UI_COPY.controls.closeSearch, lang)}
            className="rounded p-1 text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto divide-y divide-[var(--border-hairline)]">
          {results.length === 0 ? (
            <p className="px-4 py-8 text-center text-sm text-[var(--ink-secondary)]">
              {t(UI_COPY.commandPalette.empty, lang)}
            </p>
          ) : (
            results.map((item, idx) => {
              const selected = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => activateResult(item)}
                  className={`flex w-full items-center justify-between gap-4 px-4 py-3 text-left ${
                    selected
                      ? 'bg-[var(--accent-soft)]'
                      : 'hover:bg-[var(--bg-recess)]'
                  }`}
                >
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[var(--accent-primary)]">
                      {groupLabel(item.kind)}
                    </p>
                    <p className="truncate font-display text-base font-semibold text-[var(--ink-primary)]">
                      {item.title}
                    </p>
                    <p className="truncate text-sm text-[var(--ink-secondary)]">
                      {item.subtitle}
                    </p>
                  </div>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-[var(--ink-muted)]"
                    aria-hidden="true"
                  />
                </button>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[var(--border-hairline)] bg-[var(--bg-recess)] px-4 py-2 text-xs text-[var(--ink-muted)]">
          <span>{t(UI_COPY.commandPalette.closeHint, lang)}</span>
          <span className="tabular-nums">{results.length}</span>
        </div>
      </div>
    </div>
  );
}
