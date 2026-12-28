import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  Check,
  ChevronDown,
  ChevronUp,
  Clock,
  Copy,
  Download,
  RotateCcw,
  Search,
  Share2,
  ShieldAlert,
  Sparkles,
  Utensils,
} from 'lucide-react';
import type {
  AgeStageId,
  ChildProfile,
  FamilyProfile,
  Lang,
} from '../types/parenting';
import type { SpecialNeedsSubpage } from '../data/specialNeeds/types';
import {
  ALL_KITCHEN_RECIPES,
  CHOKING_CUT_GUIDE,
  CHOKING_CUT_VIDEOS,
  COOKING_GUIDE_PILLARS,
  INGREDIENT_SWAPS,
  INGREDIENT_SWAPS_VIDEOS,
  KITCHEN_STAGE_META,
  MEAL_PLAN_VIDEOS,
  MEALTIME_ADAB_VIDEOS,
  MEALTIME_DUAS,
  PANTRY_CATEGORIES,
  PANTRY_CHECKLIST_VIDEOS,
  PICKY_EATER_STRATEGIES,
  PICKY_EATER_VIDEOS,
  PLATE_PROPORTION_VIDEOS,
  PLATE_PROPORTIONS,
  SAFETY_RULES,
  SAFETY_RULES_VIDEOS,
  STORAGE_FRESHNESS_GUIDES,
  STORAGE_FRESHNESS_VIDEOS,
  WEEKEND_PREP_STEPS,
  WEEKEND_PREP_VIDEOS,
  WEEKLY_MEAL_PLAN_TEMPLATE,
  getRecipeById,
  type CookingGear,
  type KitchenRecipe,
  type KitchenTab,
  type MealType,
} from '../data/kitchen';
import { useLocalStorageState } from '../hooks/usePersistentState';
import {
  buildRecipeWhatsAppText,
  formatIngredientLine,
} from '../utils/kitchenFormat';
import { KitchenVideoBlock } from '../components/KitchenVideoBlock';
import { RecipePosterModal } from '../components/RecipePosterModal';

const GEAR_LABELS: Record<CookingGear, { bm: string; en: string }> = {
  stove: { bm: 'Dapur', en: 'Stove' },
  'air-fryer': { bm: 'Air Fryer', en: 'Air Fryer' },
  'rice-cooker': { bm: 'Periuk Nasi', en: 'Rice Cooker' },
  'one-pot': { bm: '1 Periuk/Kuali', en: '1-Pot' },
  'no-cook': { bm: 'Tanpa Masak', en: 'No-Cook' },
};

const MEAL_LABELS: Record<MealType, { bm: string; en: string }> = {
  breakfast: { bm: 'Sarapan', en: 'Breakfast' },
  main: { bm: 'Lauk Utama', en: 'Lunch / Dinner' },
  'snack-bekal': { bm: 'Snek / Bekal', en: 'Snack / Bekal' },
};

export function KitchenPage({
  lang,
  profile,
  activeChild,
  activeTab,
  selectedStage,
  selectedRecipeId,
  onTabChange,
  onStageChange,
  onSelectRecipe,
  onSaveRecipe,
  isRecipeSaved,
  onOpenPlaybook,
  onOpenSpecialNeeds,
  onBeforePlayVideo,
}: {
  lang: Lang;
  profile: FamilyProfile;
  activeChild: ChildProfile | null;
  activeTab: KitchenTab;
  selectedStage?: AgeStageId;
  selectedRecipeId?: string;
  onTabChange: (tab: KitchenTab) => void;
  onStageChange: (stage: AgeStageId) => void;
  onSelectRecipe: (recipeId?: string) => void;
  onSaveRecipe: (recipe: KitchenRecipe) => void;
  isRecipeSaved: (recipeId: string) => boolean;
  onOpenPlaybook: (playbookId: string) => void;
  onOpenSpecialNeeds: (subpage: SpecialNeedsSubpage) => void;
  onBeforePlayVideo?: () => void;
}) {
  const effectiveStage: AgeStageId = selectedStage ?? activeChild?.stage ?? 'toddler';

  // Recipe filters
  const [searchQuery, setSearchQuery] = useState('');
  const [mealFilter, setMealFilter] = useState<MealType | 'all'>('all');
  const [gearFilter, setGearFilter] = useState<CookingGear | 'all'>('all');
  const [quickOnly, setQuickOnly] = useState(false);

  // Expanded recipe state
  const [expandedRecipeIds, setExpandedRecipeIds] = useState<string[]>(() =>
    selectedRecipeId ? [selectedRecipeId] : []
  );
  const [servingScales, setServingScales] = useState<Record<string, number>>({});
  const [checkedIngredients, setCheckedIngredients] = useState<Record<string, boolean>>({});
  const [checkedSteps, setCheckedSteps] = useState<Record<string, boolean>>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [posterRecipe, setPosterRecipe] = useState<KitchenRecipe | null>(null);

  // Interactive pantry checklist (persisted)
  const [pantryChecked, setPantryChecked] = useLocalStorageState<Record<string, boolean>>(
    'nurtura-kitchen-pantry-v1',
    {}
  );
  const [copiedShopping, setCopiedShopping] = useState(false);

  // Kids-in-the-kitchen age selector
  const [selectedKidAgeIdx, setSelectedKidAgeIdx] = useState(0);

  // Sync deep-linked recipe expansion + scroll
  useEffect(() => {
    if (!selectedRecipeId) return;
    setExpandedRecipeIds((prev) =>
      prev.includes(selectedRecipeId) ? prev : [...prev, selectedRecipeId]
    );
    const timer = window.setTimeout(() => {
      document
        .getElementById(`recipe-${selectedRecipeId}`)
        ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 90);
    return () => window.clearTimeout(timer);
  }, [selectedRecipeId]);

  const stageMeta = useMemo(
    () => KITCHEN_STAGE_META.find((s) => s.stage === effectiveStage) ?? KITCHEN_STAGE_META[0],
    [effectiveStage]
  );

  const filteredRecipes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ALL_KITCHEN_RECIPES.filter((r) => {
      // When searching globally, search across all stages; otherwise filter by stage
      if (!q && r.stage !== effectiveStage) return false;
      if (mealFilter !== 'all' && r.mealType !== mealFilter) return false;
      if (gearFilter !== 'all' && !r.gear.includes(gearFilter)) return false;
      if (quickOnly && r.totalMinutes > 15) return false;
      if (!q) return true;
      const hay = [
        r.title.en,
        r.title.bm,
        r.subtitle.en,
        r.subtitle.bm,
        r.nutritionHighlight.en,
        r.nutritionHighlight.bm,
        r.makeItTastier.en,
        r.makeItTastier.bm,
        ...r.ingredients.flatMap((i) => [i.item.en, i.item.bm]),
        ...r.tags,
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [effectiveStage, gearFilter, mealFilter, quickOnly, searchQuery]);

  const toggleExpand = (recipeId: string) => {
    setExpandedRecipeIds((prev) => {
      const next = prev.includes(recipeId)
        ? prev.filter((id) => id !== recipeId)
        : [...prev, recipeId];
      if (!prev.includes(recipeId)) {
        onSelectRecipe(recipeId);
      }
      return next;
    });
  };

  const handleCopyRecipe = async (recipe: KitchenRecipe) => {
    const scale = servingScales[recipe.id] ?? 1;
    const text = buildRecipeWhatsAppText(recipe, scale, lang);
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(recipe.id);
      window.setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Ignore clipboard failure
    }
  };

  const handleCopyUncheckedPantry = async () => {
    const missing: string[] = [];
    for (const cat of PANTRY_CATEGORIES) {
      for (const item of cat.items) {
        if (!pantryChecked[item.id]) {
          missing.push(`- ${item.name[lang]}`);
        }
      }
    }
    const header =
      lang === 'bm'
        ? '*Senarai Belian Dapur Keluarga (Nurtura Atlas)*'
        : '*Family Kitchen Shopping List (Nurtura Atlas)*';
    const body =
      missing.length > 0
        ? missing.join('\n')
        : lang === 'bm'
          ? 'Semua barang asas sudah lengkap di rumah!'
          : 'All pantry essentials are stocked!';
    try {
      await navigator.clipboard.writeText(`${header}\n\n${body}`);
      setCopiedShopping(true);
      window.setTimeout(() => setCopiedShopping(false), 1800);
    } catch {
      // Ignore clipboard failure
    }
  };

  const tabs: { id: KitchenTab; label: string }[] = [
    {
      id: 'recipes',
      label:
        lang === 'bm'
          ? `Resepi (${ALL_KITCHEN_RECIPES.length})`
          : `Recipes (${ALL_KITCHEN_RECIPES.length})`,
    },
    {
      id: 'guide',
      label:
        lang === 'bm'
          ? `Tip Masak & Dapur (${COOKING_GUIDE_PILLARS.length})`
          : `Cooking & Kitchen Tips (${COOKING_GUIDE_PILLARS.length})`,
    },
    {
      id: 'pantry',
      label: lang === 'bm' ? 'Pantri, Simpan & Menu' : 'Pantry, Storage & Plan',
    },
    {
      id: 'safety',
      label: lang === 'bm' ? 'Keselamatan & Cerewet' : 'Safety & Picky Eaters',
    },
  ];

  const handleJumpToRecipe = (recipeId: string) => {
    const target = getRecipeById(recipeId);
    if (!target) return;
    setSearchQuery('');
    setMealFilter('all');
    setGearFilter('all');
    setQuickOnly(false);
    onStageChange(target.stage);
    onTabChange('recipes');
    onSelectRecipe(target.id);
    setExpandedRecipeIds((prev) =>
      prev.includes(target.id) ? prev : [...prev, target.id]
    );
  };

  const kidPillar = COOKING_GUIDE_PILLARS.find((p) => p.id === 'kids-in-kitchen');

  return (
    <div className="mx-auto max-w-[1240px] px-4 py-8 sm:px-6 sm:py-10">
      {/* Editorial Hero */}
      <header className="border-b border-[var(--border-hairline)] pb-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="min-w-0 max-w-2xl">
            <h1 className="font-display text-3xl font-semibold text-[var(--ink-primary)] sm:text-4xl lg:text-5xl">
              {lang === 'bm'
                ? 'Dapur Keluarga: Dari Bayi Hingga Dewasa'
                : 'Family Kitchen: Baby to Adulthood'}
            </h1>
            <p className="mt-3 text-base leading-relaxed text-[var(--ink-secondary)]">
              {lang === 'bm'
                ? '36 resepi sihat 100% halal, 8 panduan memasak & tip dapur meringankan beban ibu bapa, sistem simpan bahan & pelan menu 5 hari, serta pasangan video kreator Malaysia & Luar Negara bersebelahan (YouTube, Shorts & TikTok) di setiap bahagian.'
                : '36 nutritious 100% halal recipes, 8 parent-relief cooking & kitchen tip guides, smart storage & 5-day meal plans, plus side-by-side Malaysian & International creator videos (YouTube, Shorts & TikTok) in every section.'}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[var(--ink-muted)] tabular-nums">
              <span>
                {lang === 'bm' ? '36 resepi sihat 100% halal' : '36 halal healthy recipes'}
              </span>
              <span>
                {lang === 'bm' ? '8 panduan tip masak & dapur' : '8 cooking & kitchen guides'}
              </span>
              <span>
                {lang === 'bm' ? 'Video Malaysia & Luar Negara bersebelahan' : 'Malaysian & International videos side-by-side'}
              </span>
            </div>
          </div>

          <div className="w-full max-w-md shrink-0 overflow-hidden rounded-lg bg-[var(--bg-recess)] lg:max-w-[440px]">
            <img
              src="/media/kitchen/kitchen-hero.jpg"
              alt={
                lang === 'bm'
                  ? 'Keluarga menyediakan bahan masakan sihat bersama di dapur'
                  : 'Family preparing fresh halal ingredients together in the kitchen'
              }
              className="aspect-video w-full object-cover"
            />
          </div>
        </div>

        {/* 4 Core Tabs */}
        <div
          role="tablist"
          aria-label={lang === 'bm' ? 'Bahagian Dapur Keluarga' : 'Family Kitchen Sections'}
          className="mt-7 flex flex-wrap gap-2"
        >
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onTabChange(tab.id)}
                className={`min-h-[44px] rounded-md border px-4 py-2 text-sm font-medium ${
                  active
                    ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] font-semibold text-[var(--ink-primary)]'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </header>

      {/* TAB 1: RECIPES BY LIFE STAGE */}
      {activeTab === 'recipes' && (
        <section className="mt-8 space-y-6">
          {/* 6 Life Stage Selector */}
          <div
            role="tablist"
            aria-label={lang === 'bm' ? 'Pilih fasa usia' : 'Select life stage'}
            className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6"
          >
            {KITCHEN_STAGE_META.map((meta) => {
              const selected = !searchQuery.trim() && meta.stage === effectiveStage;
              return (
                <button
                  key={meta.stage}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => {
                    setSearchQuery('');
                    onStageChange(meta.stage);
                  }}
                  className={`min-h-[56px] rounded-md border px-3 py-2 text-left ${
                    selected
                      ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--ink-primary)]'
                      : 'border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  <span className="block text-[13px] font-semibold tabular-nums text-[var(--accent-primary)]">
                    {meta.ageRange[lang]}
                  </span>
                  <span className="block truncate text-sm font-medium text-[var(--ink-primary)]">
                    {meta.shortLabel[lang]}
                  </span>
                </button>
              );
            })}
          </div>

          {/* 0-6m Milk-Only Safety Banner */}
          {!searchQuery.trim() && effectiveStage === 'newborn' && (
            <div className="rounded-lg border-l-4 border-[var(--accent-primary)] bg-[var(--accent-soft)] p-4 sm:p-5">
              <div className="flex items-start gap-3">
                <ShieldAlert
                  className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-primary)]"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <h2 className="font-display text-lg font-semibold text-[var(--ink-primary)]">
                    {lang === 'bm'
                      ? 'Penting: Bayi 0-6 Bulan Susu Sahaja'
                      : 'Important: Exclusive Milk Only for 0-6 Months'}
                  </h2>
                  <p className="mt-1 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {lang === 'bm'
                      ? 'Menurut panduan WHO dan KKM, bayi bawah 6 bulan hanya memerlukan susu ibu atau susu formula. Resepi di bawah adalah untuk bayi 6-12 bulan yang sudah bersedia (duduk tegak dengan sokongan, hilang refleks jelir lidah, berminat dengan makanan). Tiada garam, gula, atau madu di bawah 1 tahun.'
                      : 'Per WHO and Malaysian Ministry of Health guidance, babies under 6 months need breastmilk or infant formula exclusively. The recipes below start at 6-12 months once readiness signs appear (steady head/trunk control, loss of tongue-thrust reflex, interest in food). Zero added salt, sugar, or honey under age 1.'}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Stage Header Banner + Stage Video Guide */}
          {!searchQuery.trim() && (
            <div className="space-y-5 rounded-lg bg-[var(--bg-recess)] p-5 sm:p-6">
              <div className="flex flex-col gap-5 md:flex-row md:items-center">
                <div className="w-full shrink-0 overflow-hidden rounded-md bg-[var(--bg-canvas)] md:w-64">
                  <img
                    src={stageMeta.artSrc}
                    alt={stageMeta.artAlt[lang]}
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-[13px] font-semibold text-[var(--accent-primary)] tabular-nums">
                    {stageMeta.ageRange[lang]}
                  </p>
                  <h2 className="mt-1 font-display text-2xl font-semibold text-[var(--ink-primary)]">
                    {stageMeta.headline[lang]}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                    {stageMeta.summary[lang]}
                  </p>
                  <p className="mt-2 text-sm font-medium text-[var(--pillar-islamic)]">
                    {stageMeta.textureNote[lang]}
                  </p>
                </div>
              </div>

              <KitchenVideoBlock
                videos={stageMeta.stageVideos}
                lang={lang}
                fallbackArtSrc={stageMeta.artSrc}
                onBeforePlay={onBeforePlayVideo}
                heading={{
                  en: `Stage video guide (Malaysia & International): ${stageMeta.label.en}`,
                  bm: `Panduan video fasa ${stageMeta.label.bm} (Malaysia & Luar Negara)`,
                }}
              />
            </div>
          )}

          {/* Practical Kitchen Filter Bar */}
          <div className="flex flex-col gap-3 border-b border-[var(--border-hairline)] pb-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative flex-1">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--ink-muted)]"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={
                    lang === 'bm'
                      ? 'Cari resepi atau bahan (cth: ayam, ikan bilis, oat, bekal)...'
                      : 'Search recipe or ingredient (e.g. chicken, oat, tofu, lunchbox)...'
                  }
                  aria-label={lang === 'bm' ? 'Cari resepi' : 'Search recipes'}
                  className="min-h-[44px] w-full rounded-md border border-[var(--border-hairline)] bg-[var(--bg-elevated)] pl-9 pr-3 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]"
                />
              </div>

              <button
                type="button"
                aria-pressed={quickOnly}
                onClick={() => setQuickOnly((v) => !v)}
                className={`inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 rounded-md border px-3.5 py-2 text-sm font-medium ${
                  quickOnly
                    ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] font-semibold text-[var(--ink-primary)]'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)]'
                }`}
              >
                <Clock className="h-4 w-4" aria-hidden="true" />
                <span>{lang === 'bm' ? '15 Minit & Ke Bawah' : '15 Min or Less'}</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {(['all', 'breakfast', 'main', 'snack-bekal'] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  aria-pressed={mealFilter === m}
                  onClick={() => setMealFilter(m)}
                  className={`min-h-[38px] rounded-md border px-3 py-1.5 text-[13px] font-medium ${
                    mealFilter === m
                      ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] font-semibold text-[var(--ink-primary)]'
                      : 'border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)]'
                  }`}
                >
                  {m === 'all'
                    ? lang === 'bm'
                      ? 'Semua Waktu'
                      : 'All Meals'
                    : MEAL_LABELS[m][lang]}
                </button>
              ))}
              <span aria-hidden="true" className="mx-1 hidden h-4 w-px bg-[var(--border-hairline)] sm:inline-block" />
              {(['all', 'one-pot', 'air-fryer', 'rice-cooker', 'stove', 'no-cook'] as const).map(
                (g) => (
                  <button
                    key={g}
                    type="button"
                    aria-pressed={gearFilter === g}
                    onClick={() => setGearFilter(g)}
                    className={`min-h-[38px] rounded-md border px-3 py-1.5 text-[13px] font-medium ${
                      gearFilter === g
                        ? 'border-[var(--pillar-science)] bg-[var(--bg-recess)] font-semibold text-[var(--ink-primary)]'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)]'
                    }`}
                  >
                    {g === 'all'
                      ? lang === 'bm'
                        ? 'Semua Alatan'
                        : 'All Gear'
                      : GEAR_LABELS[g][lang]}
                  </button>
                )
              )}
            </div>
          </div>

          {/* Recipe List */}
          {filteredRecipes.length === 0 ? (
            <div className="rounded-lg bg-[var(--bg-recess)] p-8 text-center">
              <p className="text-base text-[var(--ink-secondary)]">
                {lang === 'bm'
                  ? 'Tiada resepi sepadan dengan tapisan anda.'
                  : 'No recipes match your current filters.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setMealFilter('all');
                  setGearFilter('all');
                  setQuickOnly(false);
                }}
                className="mt-3 min-h-[40px] rounded-md bg-[var(--accent-primary)] px-4 py-2 text-sm font-semibold text-[var(--on-accent)]"
              >
                {lang === 'bm' ? 'Kosongkan tapisan' : 'Clear filters'}
              </button>
            </div>
          ) : (
            <div className="divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)]">
              {filteredRecipes.map((recipe) => {
                const expanded = expandedRecipeIds.includes(recipe.id);
                const scale = servingScales[recipe.id] ?? 1;
                const saved = isRecipeSaved(recipe.id);
                const totalYield = Math.max(1, Math.round(recipe.baseServings * scale));

                return (
                  <article
                    key={recipe.id}
                    id={`recipe-${recipe.id}`}
                    className="py-6"
                  >
                    <button
                      type="button"
                      onClick={() => toggleExpand(recipe.id)}
                      aria-expanded={expanded}
                      className="flex w-full items-start justify-between gap-4 text-left"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-[var(--ink-muted)] tabular-nums">
                          <span className="font-semibold text-[var(--accent-primary)]">
                            {MEAL_LABELS[recipe.mealType][lang]}
                          </span>
                          <span>{recipe.totalMinutes} {lang === 'bm' ? 'minit' : 'min'}</span>
                          <span>
                            {recipe.gear.map((g) => GEAR_LABELS[g][lang]).join(', ')}
                          </span>
                          <span className="text-[var(--pillar-islamic)]">
                            {lang === 'bm'
                              ? 'Video Malaysia & Luar Negara · YouTube · Shorts · TikTok'
                              : 'Malaysia & Global Videos · YouTube · Shorts · TikTok'}
                          </span>
                          {searchQuery.trim() && (
                            <span className="text-[var(--pillar-science)]">
                              {KITCHEN_STAGE_META.find((m) => m.stage === recipe.stage)?.shortLabel[lang]}
                            </span>
                          )}
                        </div>
                        <h3 className="mt-1.5 font-display text-2xl font-semibold leading-snug text-[var(--ink-primary)]">
                          {recipe.title[lang]}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                          {recipe.subtitle[lang]}
                        </p>
                      </div>
                      <span className="mt-1 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--ink-primary)]">
                        {expanded ? (
                          <ChevronUp className="h-5 w-5" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="h-5 w-5" aria-hidden="true" />
                        )}
                      </span>
                    </button>

                    {expanded && (
                      <div className="mt-5 space-y-6 rounded-lg bg-[var(--bg-recess)] p-4 sm:p-6">
                        {/* Top Toolbar: Serving Multiplier + Actions */}
                        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] pb-4">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-sm font-medium text-[var(--ink-secondary)]">
                              {lang === 'bm' ? 'Saiz hidangan:' : 'Scale servings:'}
                            </span>
                            {[1, 2, 4].map((mult) => (
                              <button
                                key={mult}
                                type="button"
                                aria-pressed={scale === mult}
                                onClick={() =>
                                  setServingScales((prev) => ({
                                    ...prev,
                                    [recipe.id]: mult,
                                  }))
                                }
                                className={`min-h-[38px] rounded-md border px-3 py-1 text-sm font-semibold tabular-nums ${
                                  scale === mult
                                    ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--ink-primary)]'
                                    : 'border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)]'
                                }`}
                              >
                                {mult}x
                              </button>
                            ))}
                            <span className="text-sm text-[var(--ink-muted)] tabular-nums">
                              ({totalYield} {recipe.servingUnit[lang]})
                            </span>
                          </div>

                          <div className="flex flex-wrap items-center gap-2">
                            <button
                              type="button"
                              onClick={() => onSaveRecipe(recipe)}
                              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3 py-1.5 text-sm font-medium text-[var(--ink-primary)] hover:border-[var(--border-strong)]"
                            >
                              <Bookmark
                                className={`h-4 w-4 ${saved ? 'fill-current text-[var(--accent-primary)]' : 'text-[var(--accent-primary)]'}`}
                                aria-hidden="true"
                              />
                              <span>
                                {saved
                                  ? lang === 'bm'
                                    ? 'Disimpan'
                                    : 'Saved'
                                  : lang === 'bm'
                                    ? 'Simpan'
                                    : 'Save'}
                              </span>
                            </button>
                            <button
                              type="button"
                              onClick={() => handleCopyRecipe(recipe)}
                              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3 py-1.5 text-sm font-medium text-[var(--ink-primary)] hover:border-[var(--border-strong)]"
                            >
                              {copiedId === recipe.id ? (
                                <Check className="h-4 w-4 text-[var(--pillar-islamic)]" aria-hidden="true" />
                              ) : (
                                <Copy className="h-4 w-4" aria-hidden="true" />
                              )}
                              <span>
                                {copiedId === recipe.id
                                  ? lang === 'bm'
                                    ? 'Disalin!'
                                    : 'Copied!'
                                  : lang === 'bm'
                                    ? 'Salin WhatsApp'
                                    : 'Copy Recipe'}
                              </span>
                            </button>
                            <button
                              type="button"
                              onClick={() => setPosterRecipe(recipe)}
                              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md bg-[var(--accent-primary)] px-3.5 py-1.5 text-sm font-semibold text-[var(--on-accent)] hover:opacity-90"
                            >
                              <Share2 className="h-4 w-4" aria-hidden="true" />
                              <span>{lang === 'bm' ? 'Kad Resepi' : 'Share Card'}</span>
                            </button>
                          </div>
                        </div>

                        {/* Safety alert for Baby / Toddler */}
                        {recipe.safetyNote && (
                          <div className="border-l-4 border-[var(--accent-primary)] pl-4 py-1">
                            <p className="text-sm font-semibold text-[var(--accent-primary)]">
                              {lang === 'bm' ? 'Nota Keselamatan' : 'Safety Note'}
                            </p>
                            <p className="mt-0.5 text-sm leading-relaxed text-[var(--ink-primary)]">
                              {recipe.safetyNote[lang]}
                            </p>
                          </div>
                        )}

                        {/* Two-column Ingredients + Method */}
                        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                          <div className="min-w-0 lg:col-span-5">
                            <div className="flex items-center justify-between gap-2">
                              <h4 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
                                {lang === 'bm' ? 'Bahan-bahan' : 'Ingredients'}
                              </h4>
                              <button
                                type="button"
                                onClick={() => {
                                  const next = { ...checkedIngredients };
                                  for (let i = 0; i < recipe.ingredients.length; i++) {
                                    delete next[`${recipe.id}-${i}`];
                                  }
                                  setCheckedIngredients(next);
                                }}
                                className="inline-flex items-center gap-1 text-[13px] font-medium text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
                              >
                                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>{lang === 'bm' ? 'Set semula' : 'Reset'}</span>
                              </button>
                            </div>
                            <ul className="mt-3 space-y-2.5">
                              {recipe.ingredients.map((ing, idx) => {
                                const key = `${recipe.id}-${idx}`;
                                const done = Boolean(checkedIngredients[key]);
                                return (
                                  <li key={key}>
                                    <label className="flex cursor-pointer items-start gap-2.5 text-sm leading-relaxed text-[var(--ink-primary)]">
                                      <input
                                        type="checkbox"
                                        checked={done}
                                        onChange={() =>
                                          setCheckedIngredients((prev) => ({
                                            ...prev,
                                            [key]: !prev[key],
                                          }))
                                        }
                                        className="mt-1 h-4 w-4 shrink-0 accent-[var(--accent-primary)]"
                                      />
                                      <span className={done ? 'line-through text-[var(--ink-muted)]' : ''}>
                                        {formatIngredientLine(ing, scale, lang)}
                                      </span>
                                    </label>
                                  </li>
                                );
                              })}
                            </ul>
                          </div>

                          <div className="min-w-0 lg:col-span-7">
                            <div className="flex items-center justify-between gap-2">
                              <h4 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
                                {lang === 'bm' ? 'Cara Memasak' : 'Method'}
                              </h4>
                              <button
                                type="button"
                                onClick={() => {
                                  const next = { ...checkedSteps };
                                  for (let i = 0; i < recipe.steps.length; i++) {
                                    delete next[`${recipe.id}-${i}`];
                                  }
                                  setCheckedSteps(next);
                                }}
                                className="inline-flex items-center gap-1 text-[13px] font-medium text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
                              >
                                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>{lang === 'bm' ? 'Set semula' : 'Reset'}</span>
                              </button>
                            </div>
                            <ol className="mt-3 space-y-3">
                              {recipe.steps.map((step, idx) => {
                                const key = `${recipe.id}-${idx}`;
                                const done = Boolean(checkedSteps[key]);
                                return (
                                  <li key={key}>
                                    <label className="flex cursor-pointer items-start gap-2.5 text-sm leading-relaxed text-[var(--ink-primary)] sm:text-base">
                                      <input
                                        type="checkbox"
                                        checked={done}
                                        onChange={() =>
                                          setCheckedSteps((prev) => ({
                                            ...prev,
                                            [key]: !prev[key],
                                          }))
                                        }
                                        className="mt-1.5 h-4 w-4 shrink-0 accent-[var(--accent-primary)]"
                                      />
                                      <span className={done ? 'line-through text-[var(--ink-muted)]' : ''}>
                                        <span className="font-semibold tabular-nums text-[var(--accent-primary)]">
                                          {idx + 1}.{' '}
                                        </span>
                                        {step[lang]}
                                      </span>
                                    </label>
                                  </li>
                                );
                              })}
                            </ol>
                          </div>
                        </div>

                        {/* Chef Secrets & Adaptation */}
                        <div className="grid grid-cols-1 gap-4 border-t border-[var(--border-hairline)] pt-5 sm:grid-cols-2">
                          <div className="min-w-0">
                            <p className="text-[13px] font-semibold text-[var(--accent-primary)]">
                              {lang === 'bm' ? 'Rahsia Lebih Sedap' : 'Make It Tastier'}
                            </p>
                            <p className="mt-1 text-sm leading-relaxed text-[var(--ink-secondary)]">
                              {recipe.makeItTastier[lang]}
                            </p>
                          </div>
                          <div className="min-w-0">
                            <p className="text-[13px] font-semibold text-[var(--pillar-science)]">
                              {lang === 'bm' ? 'Pintasan Pantas' : 'Quick Shortcut'}
                            </p>
                            <p className="mt-1 text-sm leading-relaxed text-[var(--ink-secondary)]">
                              {recipe.quickShortcut[lang]}
                            </p>
                          </div>
                          <div className="min-w-0">
                            <p className="text-[13px] font-semibold text-[var(--pillar-practice)]">
                              {lang === 'bm' ? 'Ganti Bahan Mudah' : 'Easy Ingredient Swap'}
                            </p>
                            <p className="mt-1 text-sm leading-relaxed text-[var(--ink-secondary)]">
                              {recipe.easySwap[lang]}
                            </p>
                          </div>
                          <div className="min-w-0">
                            <p className="text-[13px] font-semibold text-[var(--pillar-islamic)]">
                              {lang === 'bm'
                                ? 'Masak Sekali, Makan Sekeluarga'
                                : 'Cook Once, Feed Baby-to-Adult'}
                            </p>
                            <p className="mt-1 text-sm leading-relaxed text-[var(--ink-secondary)]">
                              {recipe.familyAdaptation[lang]}
                            </p>
                          </div>
                        </div>

                        {/* Nutrition & Optional Halalan Toyyiban / Sunnah */}
                        <div className="grid grid-cols-1 gap-4 border-t border-[var(--border-hairline)] pt-4 md:grid-cols-2">
                          <div className="min-w-0">
                            <p className="text-[13px] font-semibold text-[var(--ink-primary)]">
                              {lang === 'bm' ? 'Khasiat Utama (KKM / WHO)' : 'Nutrition Highlight (KKM / WHO)'}
                            </p>
                            <p className="mt-1 text-sm leading-relaxed text-[var(--ink-secondary)]">
                              {recipe.nutritionHighlight[lang]}
                            </p>
                          </div>
                          {profile.traditionLens !== 'universal' && recipe.halalSunnahNote && (
                            <div className="min-w-0">
                              <p className="text-[13px] font-semibold text-[var(--pillar-islamic)]">
                                {lang === 'bm'
                                  ? 'Nota Halalan Toyyiban & Sunnah'
                                  : 'Halalan Toyyiban & Sunnah Note'}
                              </p>
                              <p className="mt-1 text-sm leading-relaxed text-[var(--ink-secondary)]">
                                {recipe.halalSunnahNote[lang]}
                              </p>
                            </div>
                          )}
                        </div>

                        {/* Inline Verified YouTube (Malaysia + International) + Shorts + TikTok Clips */}
                        <KitchenVideoBlock
                          videos={recipe.videos}
                          lang={lang}
                          fallbackArtSrc={recipe.artSrc}
                          onBeforePlay={onBeforePlayVideo}
                          heading={{
                            en: 'Watch tutorials side-by-side (Malaysia & International)',
                            bm: 'Tonton video panduan bersebelahan (Malaysia & Luar Negara)',
                          }}
                        />
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* TAB 2: 8-PILLAR COOKING & KITCHEN TIPS GUIDE */}
      {activeTab === 'guide' && (
        <section className="mt-8 space-y-10">
          {/* Quick pillar navigation */}
          <nav
            aria-label={lang === 'bm' ? 'Lompat ke topik tip dapur' : 'Jump to cooking tip pillar'}
            className="flex flex-wrap gap-2 border-b border-[var(--border-hairline)] pb-5"
          >
            {COOKING_GUIDE_PILLARS.map((pillar) => (
              <a
                key={pillar.id}
                href={`#pillar-${pillar.id}`}
                className="inline-flex min-h-[38px] items-center rounded-md border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3 py-1.5 text-[13px] font-medium text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
              >
                {pillar.title[lang]}
              </a>
            ))}
          </nav>

          {COOKING_GUIDE_PILLARS.map((pillar) => (
            <div
              key={pillar.id}
              id={`pillar-${pillar.id}`}
              className="scroll-mt-24 border-b border-[var(--border-hairline)] pb-10 last:border-b-0"
            >
              <div className="flex flex-col gap-5 md:flex-row md:items-center">
                {(pillar.id === 'flavor-alchemy' || pillar.id === 'speed-gear') && (
                  <div className="w-full shrink-0 overflow-hidden rounded-lg bg-[var(--bg-recess)] md:w-72">
                    <img
                      src={pillar.artSrc}
                      alt={pillar.artAlt[lang]}
                      className="aspect-[4/3] w-full object-cover"
                    />
                  </div>
                )}
                <div className="min-w-0 max-w-3xl">
                  <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)] sm:text-3xl">
                    {pillar.title[lang]}
                  </h2>
                  <p className="mt-1 text-base font-medium text-[var(--accent-primary)]">
                    {pillar.subtitle[lang]}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                    {pillar.summary[lang]}
                  </p>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {pillar.tips.map((tip) => (
                  <div
                    key={tip.id}
                    className="min-w-0 rounded-lg bg-[var(--bg-elevated)] p-5 border-t-[3px] border-t-[var(--accent-primary)]"
                  >
                    <h3 className="font-display text-lg font-semibold text-[var(--ink-primary)]">
                      {tip.title[lang]}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      <span className="font-semibold text-[var(--ink-primary)]">
                        {lang === 'bm' ? 'Kenapa berkesan: ' : 'Why it works: '}
                      </span>
                      {tip.whyItWorks[lang]}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      <span className="font-semibold text-[var(--pillar-islamic)]">
                        {lang === 'bm' ? 'Cara buat: ' : 'How to do it: '}
                      </span>
                      {tip.howToDoIt[lang]}
                    </p>
                  </div>
                ))}
              </div>

              {/* Interactive Kids in the Kitchen age selector */}
              {pillar.id === 'kids-in-kitchen' && kidPillar?.kidTasks && (
                <div className="mt-6 rounded-lg bg-[var(--bg-recess)] p-5">
                  <div className="flex flex-wrap gap-2">
                    {kidPillar.kidTasks.map((kt, idx) => (
                      <button
                        key={kt.id}
                        type="button"
                        aria-pressed={selectedKidAgeIdx === idx}
                        onClick={() => setSelectedKidAgeIdx(idx)}
                        className={`min-h-[40px] rounded-md border px-3.5 py-1.5 text-sm font-medium ${
                          selectedKidAgeIdx === idx
                            ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] font-semibold text-[var(--ink-primary)]'
                            : 'border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)]'
                        }`}
                      >
                        {kt.ageGroup[lang]}
                      </button>
                    ))}
                  </div>
                  {kidPillar.kidTasks[selectedKidAgeIdx] && (
                    <div className="mt-4">
                      <p className="text-sm font-medium text-[var(--accent-primary)]">
                        {lang === 'bm' ? 'Tahap pantauan: ' : 'Supervision: '}
                        {kidPillar.kidTasks[selectedKidAgeIdx].supervision[lang]}
                      </p>
                      <ul className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {kidPillar.kidTasks[selectedKidAgeIdx].safeTasks.map((task, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2 text-sm text-[var(--ink-primary)]"
                          >
                            <Utensils
                              className="mt-0.5 h-4 w-4 shrink-0 text-[var(--pillar-islamic)]"
                              aria-hidden="true"
                            />
                            <span>{task[lang]}</span>
                          </li>
                        ))}
                      </ul>
                      <p className="mt-3 text-sm text-[var(--ink-secondary)]">
                        <span className="font-semibold text-[var(--ink-primary)]">
                          {lang === 'bm' ? 'Kemahiran dibina: ' : 'Skill built: '}
                        </span>
                        {kidPillar.kidTasks[selectedKidAgeIdx].skillBuilt[lang]}
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* Fridge Rescue Formula Cards */}
              {pillar.rescueFormulas && pillar.rescueFormulas.length > 0 && (
                <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
                  {pillar.rescueFormulas.map((rf) => (
                    <div key={rf.id} className="rounded-lg bg-[var(--bg-recess)] p-5">
                      <div className="flex items-baseline justify-between gap-2">
                        <h3 className="font-display text-lg font-semibold text-[var(--ink-primary)]">
                          {rf.name[lang]}
                        </h3>
                        <span className="text-[13px] font-medium text-[var(--accent-primary)] tabular-nums">
                          {rf.timeLabel[lang]}
                        </span>
                      </div>
                      <p className="mt-2 text-sm font-semibold text-[var(--ink-primary)]">
                        {rf.formula[lang]}
                      </p>
                      <p className="mt-1.5 text-sm text-[var(--ink-secondary)]">
                        {rf.example[lang]}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              <div className="mt-5">
                <KitchenVideoBlock
                  videos={pillar.videos}
                  lang={lang}
                  fallbackArtSrc={pillar.artSrc}
                  compact={pillar.videos.length === 1}
                  onBeforePlay={onBeforePlayVideo}
                  heading={{
                    en: 'Watch video guides side-by-side (Malaysia & International)',
                    bm: 'Tonton panduan video bersebelahan (Malaysia & Luar Negara)',
                  }}
                />
              </div>
            </div>
          ))}
        </section>
      )}

      {/* TAB 3: SMART PANTRY & 1-HOUR WEEKEND PREP */}
      {activeTab === 'pantry' && (
        <section className="mt-8 space-y-10">
          <div className="flex flex-col gap-5 rounded-lg bg-[var(--bg-recess)] p-5 sm:p-6 md:flex-row md:items-center">
            <div className="w-full shrink-0 overflow-hidden rounded-md bg-[var(--bg-canvas)] md:w-72">
              <img
                src="/media/kitchen/guide-pantry-prep.jpg"
                alt={
                  lang === 'bm'
                    ? 'Bahan dapur halal dan bekas penyediaan hujung minggu'
                    : 'Organized halal pantry jars and weekend meal prep containers'
                }
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <div className="min-w-0">
              <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
                {lang === 'bm'
                  ? 'Pantri Halal Pintar & Prep 1 Jam Hujung Minggu'
                  : 'Smart Halal Pantry & 1-Hour Weekend Prep'}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                {lang === 'bm'
                  ? 'Tandakan bahan yang sudah ada di rumah, kemudian salin baki yang belum ada terus ke WhatsApp sebagai senarai beli-belah.'
                  : 'Check off what you already have at home, then copy the missing essentials straight to WhatsApp as your weekly shopping list.'}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopyUncheckedPantry}
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-md bg-[var(--accent-primary)] px-4 py-2 text-sm font-semibold text-[var(--on-accent)] hover:opacity-90"
                >
                  {copiedShopping ? (
                    <Check className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Copy className="h-4 w-4" aria-hidden="true" />
                  )}
                  <span>
                    {copiedShopping
                      ? lang === 'bm'
                        ? 'Senarai disalin!'
                        : 'List copied!'
                      : lang === 'bm'
                        ? 'Salin Barang Belum Ada'
                        : 'Copy Missing Items'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setPantryChecked({})}
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3.5 py-2 text-sm font-medium text-[var(--ink-secondary)]"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  <span>{lang === 'bm' ? 'Set semula' : 'Reset'}</span>
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {PANTRY_CATEGORIES.map((cat) => (
              <div key={cat.id} className="min-w-0 rounded-lg bg-[var(--bg-elevated)] p-5 border-t-[3px] border-t-[var(--pillar-islamic)]">
                <h3 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
                  {cat.title[lang]}
                </h3>
                <p className="mt-1 text-sm text-[var(--ink-secondary)]">
                  {cat.description[lang]}
                </p>
                <ul className="mt-4 space-y-3">
                  {cat.items.map((item) => {
                    const checked = Boolean(pantryChecked[item.id]);
                    return (
                      <li key={item.id}>
                        <label className="flex cursor-pointer items-start gap-2.5">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() =>
                              setPantryChecked((prev) => ({
                                ...prev,
                                [item.id]: !prev[item.id],
                              }))
                            }
                            className="mt-1 h-4 w-4 shrink-0 accent-[var(--accent-primary)]"
                          />
                          <div className="min-w-0">
                            <p
                              className={`text-sm font-semibold ${
                                checked
                                  ? 'line-through text-[var(--ink-muted)]'
                                  : 'text-[var(--ink-primary)]'
                              }`}
                            >
                              {item.name[lang]}
                            </p>
                            <p className="text-[13px] text-[var(--ink-secondary)]">
                              {item.whyKeep[lang]} ·{' '}
                              <span className="text-[var(--ink-muted)]">
                                {item.shelfLife[lang]}
                              </span>
                            </p>
                          </div>
                        </label>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>

          <KitchenVideoBlock
            videos={PANTRY_CHECKLIST_VIDEOS}
            lang={lang}
            fallbackArtSrc="/media/kitchen/guide-pantry-prep.jpg"
            onBeforePlay={onBeforePlayVideo}
            heading={{
              en: 'Watch smart pantry & grocery guides (YouTube, Shorts & TikTok)',
              bm: 'Tonton panduan pantri & beli-belah pintar (YouTube, Shorts & TikTok)',
            }}
          />

          {/* 1-Hour Weekend Prep Timeline */}
          <div className="space-y-5 border-t border-[var(--border-hairline)] pt-8">
            <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
              {lang === 'bm'
                ? 'Rangka Kerja Prep 1 Jam Hujung Minggu'
                : '1-Hour Weekend Prep Blueprint'}
            </h2>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
              {WEEKEND_PREP_STEPS.map((step) => (
                <div key={step.id} className="rounded-lg bg-[var(--bg-recess)] p-5">
                  <p className="text-[13px] font-semibold text-[var(--accent-primary)] tabular-nums">
                    {step.windowLabel[lang]}
                  </p>
                  <h3 className="mt-1 font-display text-lg font-semibold text-[var(--ink-primary)]">
                    {step.title[lang]}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {step.task[lang]}
                  </p>
                  <p className="mt-2 text-[13px] font-medium text-[var(--pillar-islamic)]">
                    {step.savesTimeNote[lang]}
                  </p>
                </div>
              ))}
            </div>

            <KitchenVideoBlock
              videos={WEEKEND_PREP_VIDEOS}
              lang={lang}
              fallbackArtSrc="/media/kitchen/guide-pantry-prep.jpg"
              onBeforePlay={onBeforePlayVideo}
              heading={{
                en: 'Watch 1-hour weekend prep & Malaysian paste tutorials',
                bm: 'Tonton panduan prep 1 jam & pes kisar tahan lama',
              }}
            />
          </div>

          {/* Storage, Freshness & Safe Defrosting */}
          <div className="space-y-5 border-t border-[var(--border-hairline)] pt-8">
            <div className="max-w-3xl">
              <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
                {lang === 'bm'
                  ? 'Panduan Simpan Bahan Basah, Peti Sejuk & Nyahbeku Selamat'
                  : 'Food Storage, Freshness & Safe Defrosting Guide'}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                {lang === 'bm'
                  ? 'Kurangkan sayur lembik dibuang dan jimat perbelanjaan dapur dengan teknik penyimpanan dan nyahbeku selamat untuk keluarga.'
                  : 'Stop throwing away slimy greens and protect family food safety with proven chilling, freezing, and defrosting habits.'}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {STORAGE_FRESHNESS_GUIDES.map((item) => (
                <div
                  key={item.id}
                  className="min-w-0 rounded-lg bg-[var(--bg-elevated)] p-5 border-t-[3px] border-t-[var(--pillar-science)]"
                >
                  <p className="text-[13px] font-semibold text-[var(--accent-primary)] tabular-nums">
                    {item.shelfLife[lang]}
                  </p>
                  <h3 className="mt-1 font-display text-lg font-semibold text-[var(--ink-primary)]">
                    {item.category[lang]}
                  </h3>
                  <p className="mt-1 text-[13px] font-medium text-[var(--ink-muted)]">
                    {item.items[lang]}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-primary)]">
                    {item.method[lang]}
                  </p>
                  <p className="mt-2 text-[13px] leading-relaxed text-[var(--pillar-islamic)]">
                    <span className="font-semibold">
                      {lang === 'bm' ? 'Tip selamat: ' : 'Safety tip: '}
                    </span>
                    {item.safetyTip[lang]}
                  </p>
                </div>
              ))}
            </div>

            <KitchenVideoBlock
              videos={STORAGE_FRESHNESS_VIDEOS}
              lang={lang}
              fallbackArtSrc="/media/kitchen/guide-pantry-prep.jpg"
              onBeforePlay={onBeforePlayVideo}
              heading={{
                en: 'Watch produce storage & freshness hacks (YouTube, Shorts & TikTok)',
                bm: 'Tonton tip simpan sayur & bahan tahan lama (YouTube, Shorts & TikTok)',
              }}
            />
          </div>

          {/* 5-Day Family Meal Plan Template */}
          <div className="space-y-5 border-t border-[var(--border-hairline)] pt-8">
            <div className="max-w-3xl">
              <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
                {lang === 'bm'
                  ? 'Pelan Menu 5 Hari Keluarga Sihat & Bebas Pening'
                  : 'Stress-Free 5-Day Family Meal Plan'}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                {lang === 'bm'
                  ? 'Putaran Isnin hingga Jumaat yang menyambungkan makan malam terus kepada bekal esok pagi supaya ibu bapa tidak lagi buntu pukul 6 petang.'
                  : 'A ready-made Monday-to-Friday rhythm connecting tonight’s dinner to tomorrow’s lunchbox so 6 PM decision fatigue disappears.'}
              </p>
            </div>

            <div className="divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)]">
              {WEEKLY_MEAL_PLAN_TEMPLATE.map((plan) => (
                <div
                  key={plan.id}
                  className="grid grid-cols-1 gap-3 py-4 text-sm md:grid-cols-12 md:items-start md:gap-4"
                >
                  <div className="min-w-0 md:col-span-2">
                    <p className="font-display text-lg font-semibold text-[var(--ink-primary)]">
                      {plan.day[lang]}
                    </p>
                    <p className="text-[13px] font-semibold text-[var(--accent-primary)]">
                      {plan.theme[lang]}
                    </p>
                  </div>
                  <div className="min-w-0 space-y-1.5 md:col-span-8">
                    <p className="text-[var(--ink-secondary)]">
                      <span className="font-semibold text-[var(--ink-primary)]">
                        {lang === 'bm' ? 'Sarapan: ' : 'Breakfast: '}
                      </span>
                      {plan.breakfast[lang]}
                    </p>
                    <p className="text-[var(--ink-primary)]">
                      <span className="font-semibold text-[var(--accent-primary)]">
                        {lang === 'bm' ? 'Makan Malam: ' : 'Dinner: '}
                      </span>
                      {plan.dinner[lang]}
                    </p>
                    <p className="text-[var(--pillar-islamic)]">
                      <span className="font-semibold">
                        {lang === 'bm' ? 'Sambung Bekal Esok: ' : 'Next-Day Bekal: '}
                      </span>
                      {plan.nextDayBekal[lang]}
                    </p>
                  </div>
                  <div className="md:col-span-2 md:text-right">
                    <button
                      type="button"
                      onClick={() => handleJumpToRecipe(plan.linkedRecipeId)}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3 py-1.5 text-[13px] font-semibold text-[var(--accent-primary)] hover:border-[var(--border-strong)]"
                    >
                      <span>{lang === 'bm' ? 'Buka Resepi' : 'Open Recipe'}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <KitchenVideoBlock
              videos={MEAL_PLAN_VIDEOS}
              lang={lang}
              fallbackArtSrc="/media/kitchen/guide-pantry-prep.jpg"
              onBeforePlay={onBeforePlayVideo}
              heading={{
                en: 'Watch family meal planning guides (YouTube, Shorts & TikTok)',
                bm: 'Tonton panduan rancang menu mingguan (YouTube, Shorts & TikTok)',
              }}
            />
          </div>

          {/* Ingredient Swaps Table */}
          <div className="space-y-5 border-t border-[var(--border-hairline)] pt-8">
            <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
              {lang === 'bm' ? 'Jadual Ganti Bahan Pantas' : 'Missing Ingredient? Quick Swaps'}
            </h2>
            <div className="divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)]">
              {INGREDIENT_SWAPS.map((row) => (
                <div
                  key={row.id}
                  className="grid grid-cols-1 gap-2 py-3.5 text-sm sm:grid-cols-12 sm:items-baseline sm:gap-4"
                >
                  <p className="font-semibold text-[var(--ink-primary)] sm:col-span-3">
                    {row.original[lang]}
                  </p>
                  <p className="text-[var(--pillar-islamic)] font-medium sm:col-span-5">
                    {row.swap[lang]}
                  </p>
                  <p className="text-[var(--ink-secondary)] sm:col-span-4">
                    {row.bestFor[lang]}
                  </p>
                </div>
              ))}
            </div>

            <KitchenVideoBlock
              videos={INGREDIENT_SWAPS_VIDEOS}
              lang={lang}
              fallbackArtSrc="/media/kitchen/guide-flavor.jpg"
              onBeforePlay={onBeforePlayVideo}
              heading={{
                en: 'Watch kitchen swap & halal substitution clips (YouTube, Shorts & TikTok)',
                bm: 'Tonton panduan ganti bahan & pengganti halal (YouTube, Shorts & TikTok)',
              }}
            />
          </div>
        </section>
      )}

      {/* TAB 4: SAFETY, NUTRITION & PICKY-EATER PLAYBOOK */}
      {activeTab === 'safety' && (
        <section className="mt-8 space-y-10">
          {/* Safety Rule Cards */}
          <div className="space-y-5">
            <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
              {lang === 'bm'
                ? 'Peraturan Keselamatan Pemakanan Bayi & Anak Kecil'
                : 'Core Infant & Toddler Feeding Safety Rules'}
            </h2>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {SAFETY_RULES.map((rule) => (
                <div
                  key={rule.id}
                  className="rounded-lg bg-[var(--bg-elevated)] p-5 border-l-4"
                  style={{
                    borderLeftColor:
                      rule.severity === 'critical'
                        ? 'var(--accent-primary)'
                        : rule.severity === 'important'
                          ? 'var(--pillar-practice)'
                          : 'var(--pillar-science)',
                  }}
                >
                  <p className="text-[13px] font-semibold text-[var(--accent-primary)] tabular-nums">
                    {rule.ageWindow[lang]}
                  </p>
                  <h3 className="mt-1 font-display text-xl font-semibold text-[var(--ink-primary)]">
                    {rule.title[lang]}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--ink-primary)]">
                    {rule.rule[lang]}
                  </p>
                  <p className="mt-2 text-sm text-[var(--ink-secondary)]">
                    {rule.whyItMatters[lang]}
                  </p>
                </div>
              ))}
            </div>

            <KitchenVideoBlock
              videos={SAFETY_RULES_VIDEOS}
              lang={lang}
              fallbackArtSrc="/media/kitchen/stage-baby.jpg"
              onBeforePlay={onBeforePlayVideo}
              heading={{
                en: 'Watch starting solids & infant feeding safety (YouTube, Shorts & TikTok)',
                bm: 'Tonton panduan mulakan makanan pejal & keselamatan bayi (YouTube, Shorts & TikTok)',
              }}
            />
          </div>

          {/* Choking-Safe Cut Guide */}
          <div className="space-y-5 border-t border-[var(--border-hairline)] pt-8">
            <div className="flex flex-col gap-5 md:flex-row md:items-center">
              <div className="w-full shrink-0 overflow-hidden rounded-lg bg-[var(--bg-recess)] md:w-72">
                <img
                  src="/media/kitchen/guide-safety-cuts.jpg"
                  alt={
                    lang === 'bm'
                      ? 'Panduan potongan selamat mengelakkan tercekik'
                      : 'Visual safe food cutting shapes to prevent choking'
                  }
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              <div className="min-w-0">
                <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
                  {lang === 'bm'
                    ? 'Panduan Potongan Selamat Elak Tercekik'
                    : 'Choking-Safe Cut-Size Guide'}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                  {lang === 'bm'
                    ? 'Bentuk bulat, licin, dan keras ialah punca utama anak kecil tercekik. Sentiasa uji kelembutan sayur kukus dengan picit antara ibu jari dan jari telunjuk.'
                    : 'Round, slippery, and firm foods are the top choking hazards. Always run the squish test on cooked vegetables between thumb and forefinger.'}
                </p>
              </div>
            </div>

            <div className="divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)]">
              {CHOKING_CUT_GUIDE.map((item) => (
                <div
                  key={item.id}
                  className="grid grid-cols-1 gap-2 py-4 text-sm md:grid-cols-12 md:gap-4"
                >
                  <p className="font-display text-base font-semibold text-[var(--ink-primary)] md:col-span-2">
                    {item.food[lang]}
                  </p>
                  <p className="text-[var(--accent-primary)] md:col-span-3">
                    <span className="font-semibold">
                      {lang === 'bm' ? 'Elak: ' : 'Avoid: '}
                    </span>
                    {item.avoidShape[lang]}
                  </p>
                  <p className="text-[var(--ink-secondary)] md:col-span-3">
                    <span className="font-semibold text-[var(--ink-primary)]">6-12m: </span>
                    {item.safeShape6to12m[lang]}
                  </p>
                  <p className="text-[var(--pillar-islamic)] md:col-span-4">
                    <span className="font-semibold">1-4y: </span>
                    {item.safeShape1to4y[lang]}
                  </p>
                </div>
              ))}
            </div>

            <KitchenVideoBlock
              videos={CHOKING_CUT_VIDEOS}
              lang={lang}
              fallbackArtSrc="/media/kitchen/guide-safety-cuts.jpg"
              onBeforePlay={onBeforePlayVideo}
              heading={{
                en: 'Watch safe cutting demos (YouTube, Shorts & TikTok)',
                bm: 'Tonton demo potongan selamat (YouTube, Shorts & TikTok)',
              }}
            />
          </div>

          {/* KKM Suku-Suku Separuh */}
          <div className="space-y-5 border-t border-[var(--border-hairline)] pt-8">
            <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
              {lang === 'bm'
                ? 'Pinggan Sihat Malaysia: Suku-Suku Separuh'
                : 'Malaysian Healthy Plate: Suku-Suku Separuh'}
            </h2>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {PLATE_PROPORTIONS.map((prop) => (
                <div key={prop.id} className="rounded-lg bg-[var(--bg-recess)] p-5">
                  <p className="text-sm font-bold text-[var(--accent-primary)] tabular-nums">
                    {prop.fractionLabel[lang]}
                  </p>
                  <h3 className="mt-1 font-display text-xl font-semibold text-[var(--ink-primary)]">
                    {prop.group[lang]}
                  </h3>
                  <p className="mt-2 text-sm text-[var(--ink-primary)]">
                    {prop.examples[lang]}
                  </p>
                  <p className="mt-1.5 text-[13px] text-[var(--ink-secondary)]">
                    {prop.role[lang]}
                  </p>
                </div>
              ))}
            </div>

            <KitchenVideoBlock
              videos={PLATE_PROPORTION_VIDEOS}
              lang={lang}
              fallbackArtSrc="/media/kitchen/stage-adult.jpg"
              onBeforePlay={onBeforePlayVideo}
              heading={{
                en: 'Watch KKM Suku-Suku Separuh & balanced plate clips',
                bm: 'Tonton panduan KKM Suku-Suku Separuh & pinggan seimbang',
              }}
            />
          </div>

          {/* Picky Eater Calm Playbook + Bridges */}
          <div className="space-y-5 border-t border-[var(--border-hairline)] pt-8">
            <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
              {lang === 'bm'
                ? 'Tangani Anak Cerewet Makan Dengan Tenang'
                : 'Calm Picky-Eater Playbook'}
            </h2>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {PICKY_EATER_STRATEGIES.map((st) => (
                <div
                  key={st.id}
                  className="flex flex-col justify-between rounded-lg bg-[var(--bg-elevated)] p-5 border-t-[3px] border-t-[var(--pillar-science)]"
                >
                  <div>
                    <h3 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
                      {st.title[lang]}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {st.principle[lang]}
                    </p>
                    <p className="mt-2.5 text-sm text-[var(--accent-primary)]">
                      <span className="font-semibold">
                        {lang === 'bm' ? 'Daripada: ' : 'Instead of: '}
                      </span>
                      {st.insteadOf[lang]}
                    </p>
                    <p className="mt-1 text-sm text-[var(--pillar-islamic)]">
                      <span className="font-semibold">
                        {lang === 'bm' ? 'Cuba ini: ' : 'Try this: '}
                      </span>
                      {st.tryThis[lang]}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-3 border-t border-[var(--border-hairline)] pt-3 text-sm">
                    <button
                      type="button"
                      onClick={() => onOpenPlaybook(st.relatedPlaybookId)}
                      className="inline-flex items-center gap-1 font-medium text-[var(--accent-primary)] hover:underline"
                    >
                      <span>{lang === 'bm' ? 'Buka Playbook berkaitan' : 'Open related Playbook'}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    {st.relatedSpecialNeedsSubpage && (
                      <button
                        type="button"
                        onClick={() => onOpenSpecialNeeds(st.relatedSpecialNeedsSubpage!)}
                        className="inline-flex items-center gap-1 font-medium text-[var(--pillar-science)] hover:underline"
                      >
                        <span>
                          {lang === 'bm' ? 'Panduan Sensori (SPD)' : 'Sensory (SPD) Guide'}
                        </span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <KitchenVideoBlock
              videos={PICKY_EATER_VIDEOS}
              lang={lang}
              fallbackArtSrc="/media/kitchen/stage-toddler.jpg"
              onBeforePlay={onBeforePlayVideo}
              heading={{
                en: 'Watch calm picky-eater guides (YouTube, Shorts & TikTok)',
                bm: 'Tonton panduan tangani anak cerewet makan (YouTube, Shorts & TikTok)',
              }}
            />
          </div>

          {/* Mealtime Adab & Duas (respects traditionLens) */}
          {profile.traditionLens !== 'universal' && (
            <div className="space-y-5 border-t border-[var(--border-hairline)] pt-8">
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-[var(--pillar-islamic)]" aria-hidden="true" />
                <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
                  {lang === 'bm' ? 'Adab & Doa Makan Keluarga' : 'Mealtime Adab & Duas'}
                </h2>
              </div>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {MEALTIME_DUAS.map((dua) => (
                  <div key={dua.id} className="rounded-lg bg-[var(--bg-recess)] p-5">
                    <h3 className="font-display text-lg font-semibold text-[var(--ink-primary)]">
                      {dua.title[lang]}
                    </h3>
                    <p
                      lang="ar"
                      dir="rtl"
                      className="mt-3 font-arabic text-2xl leading-loose text-[var(--ink-primary)]"
                    >
                      {dua.arabic}
                    </p>
                    <p className="mt-2 text-sm italic text-[var(--ink-secondary)]">
                      {dua.transliteration}
                    </p>
                    <p className="mt-1.5 text-sm text-[var(--ink-primary)]">
                      {dua.meaning[lang]}
                    </p>
                    <p className="mt-1 text-[13px] text-[var(--ink-muted)]">
                      {dua.whenToSay[lang]}
                    </p>
                  </div>
                ))}
              </div>

              <KitchenVideoBlock
                videos={MEALTIME_ADAB_VIDEOS}
                lang={lang}
                fallbackArtSrc="/media/kitchen/kitchen-hero.jpg"
                onBeforePlay={onBeforePlayVideo}
                heading={{
                  en: 'Watch Sunnah mealtime adab & kids clips (YouTube, Shorts & TikTok)',
                  bm: 'Tonton panduan adab & doa makan bersama anak (YouTube, Shorts & TikTok)',
                }}
              />
            </div>
          )}

          {/* Downloadable Kitchen Infographic Posters Gallery */}
          <div className="space-y-5 border-t border-[var(--border-hairline)] pt-8">
            <div className="max-w-3xl">
              <h2 className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
                {lang === 'bm'
                  ? 'Poster Infografik Dapur Untuk Disimpan & Ditampal Di Peti Sejuk'
                  : 'Printable Kitchen Infographic Posters for Your Fridge'}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                {lang === 'bm'
                  ? 'Muat turun poster rujukan pantas berilustrasi ini untuk simpanan telefon atau cetak sebagai panduan harian seisi keluarga.'
                  : 'Download these illustrated reference posters to save on your phone or pin to the fridge for daily family meals.'}
              </p>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {[
                {
                  src: '/media/topic-posters/flagship/flagship-dapur-suku-suku-separuh.jpg',
                  file: 'nurtura-pinggan-sihat-suku-suku-separuh.jpg',
                  title: {
                    bm: 'Pinggan Sihat: Suku-Suku Separuh',
                    en: 'Healthy Plate: Suku-Suku Separuh',
                  },
                },
                {
                  src: '/media/topic-posters/flagship/flagship-potongan-selamat-tercekik.jpg',
                  file: 'nurtura-potongan-selamat-elak-tercekik.jpg',
                  title: {
                    bm: 'Potongan Selamat Elak Tercekik',
                    en: 'Choking-Safe Cut Guide',
                  },
                },
                {
                  src: '/media/topic-posters/flagship/flagship-prep-1-jam-menu.jpg',
                  file: 'nurtura-prep-1-jam-hujung-minggu.jpg',
                  title: {
                    bm: 'Pelan Prep 1 Jam Hujung Minggu',
                    en: '1-Hour Weekend Prep Plan',
                  },
                },
              ].map((poster) => (
                <figure key={poster.file} className="flex flex-col gap-3">
                  <div className="overflow-hidden rounded-lg bg-[var(--bg-recess)]">
                    <img
                      src={poster.src}
                      alt={poster.title[lang]}
                      loading="lazy"
                      className="aspect-[3/4] w-full object-cover"
                    />
                  </div>
                  <figcaption className="flex items-center justify-between gap-2">
                    <span className="font-display text-base font-semibold text-[var(--ink-primary)]">
                      {poster.title[lang]}
                    </span>
                    <a
                      href={poster.src}
                      download={poster.file}
                      className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3 py-1.5 text-[13px] font-semibold text-[var(--accent-primary)] hover:border-[var(--border-strong)]"
                    >
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{lang === 'bm' ? 'Muat Turun' : 'Download'}</span>
                    </a>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      <RecipePosterModal
        recipe={posterRecipe}
        lang={lang}
        onClose={() => setPosterRecipe(null)}
      />
    </div>
  );
}
