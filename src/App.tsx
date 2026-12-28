import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { X } from 'lucide-react';
import type {
  AgeStageId,
  BookEntry,
  CrisisPlaybook,
  Lang,
  Pillar,
  SingleParentTrack,
  StudioTab,
} from './types/parenting';
import type { AudioTrack } from './audio/speechEngine';
import { ALL_BOOKS, getBookByNumber } from './data/books';
import { AGE_STAGES } from './data/stages';
import { CRISIS_PLAYBOOKS } from './data/playbooks';
import { CONVERGENCE_LAWS } from './data/convergence';
import { ABI_UMMI_GUIDE } from './data/abiUmmi';
import { NEUROBIOLOGY_THINKERS, SEX_ED_STAGES } from './data/neurobiologyLove';
import { MEDIA_CREDITS_LINE } from './data/mediaCatalog';
import type { SharePosterPayload } from './data/sharePosterCopy';
import { UI_COPY, t, type AppView } from './data/uiCopy';
import {
  buildAppPath,
  parseAppRoute,
  type AtlasTab,
  type KitchenTab,
  type ParentsSubpage,
  type ParsedRoute,
  type QuickGuideTab,
  type SpecialNeedsSubpage,
  type StartTab,
} from './utils/router';
import { useFieldNotes, useLocalStorageState } from './hooks/usePersistentState';
import { useFamilyProfile } from './hooks/useFamilyProfile';
import { useLearningMomentum } from './hooks/useLearningMomentum';
import { TopNav } from './components/TopNav';
import { SeoFaqSection } from './components/SeoFaqSection';
import { applySeo } from './utils/seo';
import { MobileBottomNav } from './components/MobileBottomNav';
import { BookDossierView } from './components/BookDossierView';
import { CommandPalette } from './components/CommandPalette';
import { FieldNotesDrawer } from './components/FieldNotesDrawer';
import { FamilyProfileModal } from './components/FamilyProfileModal';
import { AudioPlayerBar } from './components/AudioPlayerBar';
import { SharePosterModal } from './components/SharePosterModal';
import { AtlasPage } from './pages/AtlasPage';
import { StartHerePage } from './pages/StartHerePage';
import { StudioPage } from './pages/StudioPage';
import { CompassPage } from './pages/CompassPage';
import { PlaybooksPage } from './pages/PlaybooksPage';
import { LibraryPage } from './pages/LibraryPage';
import { AbiUmmiPage } from './pages/AbiUmmiPage';
import { ConvergencePage } from './pages/ConvergencePage';
import { SpecialNeedsPage } from './pages/SpecialNeedsPage';
import { QuickGuidePage } from './pages/QuickGuidePage';
import { KitchenPage } from './pages/KitchenPage';
import type { KitchenRecipe } from './data/kitchen';

export function App() {
  const [lang, setLang] = useLocalStorageState<Lang>('nurtura-lang-v2', 'bm');
  const [theme, setTheme] = useLocalStorageState<'daylight' | 'evening'>(
    'abi-ummi-theme-v1',
    'daylight'
  );
  const initialRoute = useMemo(() => parseAppRoute(window.location.pathname), []);

  const [activeView, setActiveView] = useState<AppView>(initialRoute.view);
  const [atlasTab, setAtlasTab] = useState<AtlasTab>(
    initialRoute.atlasTab ?? 'overview'
  );
  const [startTab, setStartTab] = useState<StartTab>(
    initialRoute.startTab ?? 'curriculum'
  );
  const [startStepNum, setStartStepNum] = useState<number>(
    initialRoute.startStep ?? 1
  );
  const [studioTab, setStudioTab] = useState<StudioTab>(
    initialRoute.studioTab ?? 'brain'
  );
  const [studioSubTopic, setStudioSubTopic] = useState<string | undefined>(
    initialRoute.studioSubTopic
  );
  const [selectedBookNumber, setSelectedBookNumber] = useState<number | null>(
    initialRoute.bookNumber ?? null
  );
  const [selectedStageId, setSelectedStageId] = useState<AgeStageId>(
    initialRoute.stageId ?? AGE_STAGES[0]?.id ?? 'newborn'
  );
  const [selectedPlaybookId, setSelectedPlaybookId] = useState<string>(
    initialRoute.playbookId &&
      CRISIS_PLAYBOOKS.some((pb) => pb.id === initialRoute.playbookId)
      ? initialRoute.playbookId
      : (CRISIS_PLAYBOOKS[0]?.id ?? '')
  );
  const [parentsSubpage, setParentsSubpage] = useState<ParentsSubpage>(
    initialRoute.parentsSubpage ?? 'all'
  );
  const [selectedSingleParentTrackId, setSelectedSingleParentTrackId] =
    useState<SingleParentTrack['id'] | null>(
      initialRoute.singleParentTrackId ?? null
    );
  const [selectedPillar, setSelectedPillar] = useState<Pillar | 'all'>(
    initialRoute.pillar ?? 'all'
  );
  const [selectedLawId, setSelectedLawId] = useState<string | null>(
    initialRoute.lawId &&
      CONVERGENCE_LAWS.some((law) => law.id === initialRoute.lawId)
      ? initialRoute.lawId
      : null
  );
  const [specialNeedsSubpage, setSpecialNeedsSubpage] =
    useState<SpecialNeedsSubpage>(initialRoute.specialNeedsSubpage ?? 'overview');
  const [quickGuideTab, setQuickGuideTab] = useState<QuickGuideTab>(
    initialRoute.quickGuideTab ?? 'all'
  );
  const [quickGuideHabitId, setQuickGuideHabitId] = useState<string | undefined>(
    initialRoute.quickGuideHabitId
  );
  const [kitchenTab, setKitchenTab] = useState<KitchenTab>(
    initialRoute.kitchenTab ?? 'recipes'
  );
  const [kitchenStage, setKitchenStage] = useState<AgeStageId | undefined>(
    initialRoute.kitchenStage
  );
  const [kitchenRecipeId, setKitchenRecipeId] = useState<string | undefined>(
    initialRoute.kitchenRecipeId
  );
  const lastActiveChildIdRef = useRef<string | null>(null);
  const initialRouteHadStageRef = useRef<boolean>(Boolean(initialRoute.stageId));
  const isPoppingRef = useRef(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [notesOpen, setNotesOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [activeTrack, setActiveTrack] = useState<AudioTrack | null>(null);
  const [activePoster, setActivePoster] = useState<SharePosterPayload | null>(null);

  const {
    profile,
    activeChild,
    saveProfile,
    setActiveChild,
    resetProfile,
  } = useFamilyProfile();

  const {
    notes,
    addNote,
    removeNote,
    isBookSaved,
    isPlaybookSaved,
    isRecipeSaved,
  } = useFieldNotes();

  const momentum = useLearningMomentum();

  const booksByNumber = useMemo(() => {
    const map = new Map<number, BookEntry>();
    for (const book of ALL_BOOKS) {
      map.set(book.number, book);
    }
    return map;
  }, []);

  useEffect(() => {
    const paramLang = new URLSearchParams(window.location.search).get('lang');
    if (paramLang === 'en' || paramLang === 'bm') {
      setLang(paramLang);
    }
  }, [setLang]);


  useEffect(() => {
    if (theme === 'evening') {
      document.documentElement.setAttribute('data-theme', 'evening');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
  }, [theme]);

  useEffect(() => {
    if (!activeChild) return;
    if (lastActiveChildIdRef.current === activeChild.id) return;
    const isInitialMount = lastActiveChildIdRef.current === null;
    lastActiveChildIdRef.current = activeChild.id;
    if (isInitialMount && initialRouteHadStageRef.current) {
      return;
    }
    setSelectedStageId(activeChild.stage);
  }, [activeChild]);

  const currentRoute = useMemo<ParsedRoute>(() => {
    if (selectedBookNumber !== null) {
      return { view: 'library', bookNumber: selectedBookNumber };
    }
    switch (activeView) {
      case 'atlas':
        return { view: 'atlas', atlasTab };
      case 'start':
        return {
          view: 'start',
          startTab,
          startStep: startTab === 'curriculum' ? startStepNum : undefined,
        };
      case 'playbooks':
        return { view: 'playbooks', playbookId: selectedPlaybookId };
      case 'studio':
        return { view: 'studio', studioTab, studioSubTopic };
      case 'library':
        return { view: 'library', pillar: selectedPillar };
      case 'abi-ummi':
        return {
          view: 'abi-ummi',
          parentsSubpage,
          singleParentTrackId:
            parentsSubpage === 'single-parent' && selectedSingleParentTrackId
              ? selectedSingleParentTrackId
              : undefined,
        };
      case 'compass':
        return { view: 'compass', stageId: selectedStageId };
      case 'convergence':
        return { view: 'convergence', lawId: selectedLawId ?? undefined };
      case 'special-needs':
        return { view: 'special-needs', specialNeedsSubpage };
      case 'quick-guide':
        return {
          view: 'quick-guide',
          quickGuideTab,
          quickGuideHabitId:
            quickGuideTab === 'all' ? quickGuideHabitId : undefined,
        };
      case 'kitchen':
        return {
          view: 'kitchen',
          kitchenTab,
          kitchenStage: kitchenTab === 'recipes' ? kitchenStage : undefined,
          kitchenRecipeId: kitchenTab === 'recipes' ? kitchenRecipeId : undefined,
        };
    }
  }, [
    activeView,
    atlasTab,
    kitchenRecipeId,
    kitchenStage,
    kitchenTab,
    parentsSubpage,
    quickGuideHabitId,
    quickGuideTab,
    selectedBookNumber,
    selectedLawId,
    selectedPillar,
    selectedPlaybookId,
    selectedSingleParentTrackId,
    selectedStageId,
    specialNeedsSubpage,
    startStepNum,
    startTab,
    studioSubTopic,
    studioTab,
  ]);

  useEffect(() => {
    applySeo(
      currentRoute,
      lang,
      selectedBookNumber !== null
        ? getBookByNumber(selectedBookNumber)
        : undefined
    );
  }, [currentRoute, lang, selectedBookNumber]);

  useEffect(() => {
    if (isPoppingRef.current) {
      isPoppingRef.current = false;
      return;
    }
    const targetPath = buildAppPath(currentRoute);
    if (window.location.pathname !== targetPath) {
      window.history.pushState(
        null,
        '',
        `${targetPath}${window.location.search}`
      );
    }
  }, [currentRoute]);

  useEffect(() => {
    const handlePopState = () => {
      const parsed = parseAppRoute(window.location.pathname);
      isPoppingRef.current = true;
      setActiveView(parsed.view);
      setSelectedBookNumber(parsed.bookNumber ?? null);
      if (parsed.atlasTab) setAtlasTab(parsed.atlasTab);
      if (parsed.startTab) setStartTab(parsed.startTab);
      if (parsed.startStep) setStartStepNum(parsed.startStep);
      if (parsed.studioTab) setStudioTab(parsed.studioTab);
      setStudioSubTopic(parsed.studioSubTopic);
      if (parsed.pillar) setSelectedPillar(parsed.pillar);
      if (parsed.parentsSubpage) setParentsSubpage(parsed.parentsSubpage);
      setSelectedSingleParentTrackId(parsed.singleParentTrackId ?? null);
      if (parsed.stageId) setSelectedStageId(parsed.stageId);
      if (
        parsed.playbookId &&
        CRISIS_PLAYBOOKS.some((pb) => pb.id === parsed.playbookId)
      ) {
        setSelectedPlaybookId(parsed.playbookId);
      }
      if (
        parsed.lawId &&
        CONVERGENCE_LAWS.some((law) => law.id === parsed.lawId)
      ) {
        setSelectedLawId(parsed.lawId);
      } else if (parsed.view === 'convergence' && !parsed.lawId) {
        setSelectedLawId(null);
      }
      if (parsed.specialNeedsSubpage) {
        setSpecialNeedsSubpage(parsed.specialNeedsSubpage);
      } else if (parsed.view === 'special-needs') {
        setSpecialNeedsSubpage('overview');
      }
      if (parsed.quickGuideTab) {
        setQuickGuideTab(parsed.quickGuideTab);
      } else if (parsed.view === 'quick-guide') {
        setQuickGuideTab('all');
      }
      setQuickGuideHabitId(parsed.quickGuideHabitId);
      if (parsed.kitchenTab) {
        setKitchenTab(parsed.kitchenTab);
      } else if (parsed.view === 'kitchen') {
        setKitchenTab('recipes');
      }
      setKitchenStage(parsed.kitchenStage);
      setKitchenRecipeId(parsed.kitchenRecipeId);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const navigateView = useCallback((view: AppView) => {
    setSelectedBookNumber(null);
    if (view === 'abi-ummi') {
      setParentsSubpage('all');
    } else if (view === 'atlas') {
      setAtlasTab('overview');
    } else if (view === 'start') {
      setStartTab('curriculum');
    } else if (view === 'special-needs') {
      setSpecialNeedsSubpage('overview');
    } else if (view === 'quick-guide') {
      setQuickGuideTab('all');
      setQuickGuideHabitId(undefined);
    } else if (view === 'kitchen') {
      setKitchenTab('recipes');
      setKitchenStage(undefined);
      setKitchenRecipeId(undefined);
    }
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const openRoute = useCallback((route: ParsedRoute) => {
    setSelectedBookNumber(route.bookNumber ?? null);
    if (route.atlasTab) setAtlasTab(route.atlasTab);
    if (route.startTab) setStartTab(route.startTab);
    if (route.startStep) setStartStepNum(route.startStep);
    if (route.studioTab) {
      setStudioTab(route.studioTab);
      setStudioSubTopic(route.studioSubTopic);
    }
    if (route.pillar) setSelectedPillar(route.pillar);
    if (route.parentsSubpage) setParentsSubpage(route.parentsSubpage);
    if (route.singleParentTrackId) {
      setSelectedSingleParentTrackId(route.singleParentTrackId);
    }
    if (route.stageId) setSelectedStageId(route.stageId);
    if (route.playbookId) setSelectedPlaybookId(route.playbookId);
    if (route.view === 'convergence') {
      setSelectedLawId(route.lawId ?? null);
    }
    if (route.specialNeedsSubpage) {
      setSpecialNeedsSubpage(route.specialNeedsSubpage);
    } else if (route.view === 'special-needs') {
      setSpecialNeedsSubpage('overview');
    }
    if (route.view === 'quick-guide') {
      setQuickGuideTab(route.quickGuideTab ?? 'all');
      setQuickGuideHabitId(route.quickGuideHabitId);
    }
    if (route.view === 'kitchen') {
      setKitchenTab(route.kitchenTab ?? 'recipes');
      setKitchenStage(route.kitchenStage);
      setKitchenRecipeId(route.kitchenRecipeId);
    }
    setActiveView(route.view);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const openStudioTab = useCallback((tab: StudioTab) => {
    setSelectedBookNumber(null);
    setStudioTab(tab);
    setStudioSubTopic(undefined);
    setActiveView('studio');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const openBookDossier = useCallback(
    (bookNumber: number) => {
      momentum.recordBook(bookNumber);
      setSelectedBookNumber(bookNumber);
    },
    [momentum]
  );

  const openPillarLibrary = useCallback((pillar: Pillar) => {
    setSelectedBookNumber(null);
    setSelectedPillar(pillar);
    setActiveView('library');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const openStage = useCallback((stageId: AgeStageId) => {
    setSelectedBookNumber(null);
    setSelectedStageId(stageId);
    setActiveView('compass');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const openPlaybook = useCallback((playbookId: string) => {
    setSelectedBookNumber(null);
    setSelectedPlaybookId(playbookId);
    setActiveView('playbooks');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const openSingleParentTrack = useCallback((trackId: SingleParentTrack['id']) => {
    setSelectedBookNumber(null);
    setParentsSubpage('single-parent');
    setSelectedSingleParentTrackId(trackId);
    setActiveView('abi-ummi');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const openSpecialNeedsSubpage = useCallback((subpage: SpecialNeedsSubpage) => {
    setSelectedBookNumber(null);
    setSpecialNeedsSubpage(subpage);
    setActiveView('special-needs');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const openQuickGuide = useCallback((tab: QuickGuideTab, habitId?: string) => {
    setSelectedBookNumber(null);
    setQuickGuideTab(tab);
    setQuickGuideHabitId(habitId);
    setActiveView('quick-guide');
    if (!habitId) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  const openKitchen = useCallback(
    (tab: KitchenTab, stage?: AgeStageId, recipeId?: string) => {
      setSelectedBookNumber(null);
      setKitchenTab(tab);
      setKitchenStage(stage);
      setKitchenRecipeId(recipeId);
      setActiveView('kitchen');
      if (!recipeId) {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    },
    []
  );

  const handleSaveRecipe = useCallback(
    (recipe: KitchenRecipe) => {
      addNote({
        kind: 'recipe',
        title: t(recipe.title, lang),
        body: t(recipe.subtitle, lang),
        recipeId: recipe.id,
      });
    },
    [addNote, lang]
  );

  const handlePlayAudio = useCallback((track: AudioTrack) => {
    setActiveTrack({ ...track });
  }, []);

  const handleSaveBook = useCallback(
    (book: BookEntry) => {
      addNote({
        kind: 'book',
        title: `#${book.number} ${book.title}`,
        body: t(book.oneLineEssence, lang),
        bookNumber: book.number,
      });
    },
    [addNote, lang]
  );

  const handleSavePlaybook = useCallback(
    (playbook: CrisisPlaybook) => {
      addNote({
        kind: 'playbook',
        title: t(playbook.title, lang),
        body: t(playbook.urgencyNote, lang),
        playbookId: playbook.id,
      });
    },
    [addNote, lang]
  );

  const handleSavePrompt = useCallback(
    (promptText: string) => {
      addNote({
        kind: 'prompt',
        title: lang === 'bm' ? 'Refleksi Ibu & Ayah' : 'Parent Reflection',
        body: promptText,
      });
      setNotesOpen(true);
    },
    [addNote, lang]
  );

  const activeBook =
    selectedBookNumber !== null ? getBookByNumber(selectedBookNumber) : undefined;

  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg-canvas)] text-[var(--ink-primary)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-[var(--accent-primary)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--on-accent)]"
      >
        {lang === 'bm' ? 'Langkau ke kandungan utama' : 'Skip to main content'}
      </a>

      <TopNav
        activeView={activeView}
        onNavigate={navigateView}
        lang={lang}
        onToggleLang={() => setLang((prev) => (prev === 'en' ? 'bm' : 'en'))}
        theme={theme}
        onToggleTheme={() =>
          setTheme((prev) => (prev === 'daylight' ? 'evening' : 'daylight'))
        }
        onOpenSearch={() => setSearchOpen(true)}
        onOpenNotes={() => setNotesOpen(true)}
        onOpenProfile={() => setProfileOpen(true)}
        profile={profile}
        activeChild={activeChild}
        notesCount={notes.length}
      />

      <main id="main-content" className="flex-1">
        {activeBook ? (
          <BookDossierView
            book={activeBook}
            lang={lang}
            profile={profile}
            onClose={() => setSelectedBookNumber(null)}
            onSelectBook={openBookDossier}
            totalBooks={ALL_BOOKS.length}
            isSaved={isBookSaved(activeBook.number)}
            onSaveBook={handleSaveBook}
            onPlayAudio={handlePlayAudio}
            onSharePoster={setActivePoster}
          />
        ) : activeView === 'atlas' ? (
          <AtlasPage
            lang={lang}
            profile={profile}
            activeChild={activeChild}
            books={ALL_BOOKS}
            stages={AGE_STAGES}
            playbooks={CRISIS_PLAYBOOKS}
            laws={CONVERGENCE_LAWS}
            momentumState={momentum.state}
            activeTab={atlasTab}
            onTabChange={setAtlasTab}
            onOpenRoute={openRoute}
            onAbsorbInsight={momentum.recordInsight}
            onSaveInsightNote={(title, body, bookNumber) =>
              addNote({
                kind: bookNumber !== undefined ? 'book' : 'note',
                title,
                body,
                bookNumber,
              })
            }
            onSharePoster={setActivePoster}
            onNavigate={navigateView}
            onOpenStudioTab={openStudioTab}
            onOpenProfile={() => setProfileOpen(true)}
            onSelectActiveChild={setActiveChild}
            onOpenPillarLibrary={openPillarLibrary}
            onSelectStage={openStage}
            onSelectPlaybook={openPlaybook}
            onSelectBook={openBookDossier}
            onPlayAudio={handlePlayAudio}
          />
        ) : activeView === 'start' ? (
          <StartHerePage
            lang={lang}
            profile={profile}
            booksByNumber={booksByNumber}
            playbooks={CRISIS_PLAYBOOKS}
            activeTab={startTab}
            onTabChange={setStartTab}
            activeStepNum={startStepNum}
            onStepChange={setStartStepNum}
            onSelectBook={openBookDossier}
            onOpenPlaybook={openPlaybook}
            onOpenStudioTab={openStudioTab}
            onPlayAudio={handlePlayAudio}
            onStopAudio={() => setActiveTrack(null)}
            onSharePoster={setActivePoster}
            onStepCompleted={momentum.recordCurriculumStep}
            onOpenSpecialNeeds={openSpecialNeedsSubpage}
          />
        ) : activeView === 'studio' ? (
          <StudioPage
            lang={lang}
            profile={profile}
            activeChild={activeChild}
            initialTab={studioTab}
            subTopic={studioSubTopic}
            onTabChange={(tab) => {
              setStudioTab(tab);
              setStudioSubTopic(undefined);
            }}
            onSubTopicChange={(tab, nextSubTopic) => {
              setStudioTab(tab);
              setStudioSubTopic(nextSubTopic);
            }}
            booksByNumber={booksByNumber}
            onOpenBook={openBookDossier}
            onPlayAudio={handlePlayAudio}
            onOpenProfile={() => setProfileOpen(true)}
            onSharePoster={setActivePoster}
          />
        ) : activeView === 'compass' ? (
          <CompassPage
            lang={lang}
            profile={profile}
            stages={AGE_STAGES}
            selectedStageId={selectedStageId}
            onSelectStage={setSelectedStageId}
            booksByNumber={booksByNumber}
            onSelectBook={openBookDossier}
            onPlayAudio={handlePlayAudio}
            onStopAudio={() => setActiveTrack(null)}
            onSharePoster={setActivePoster}
            onOpenKitchen={(stageId) => openKitchen('recipes', stageId)}
          />
        ) : activeView === 'playbooks' ? (
          <PlaybooksPage
            lang={lang}
            profile={profile}
            activeChild={activeChild}
            playbooks={CRISIS_PLAYBOOKS}
            helplines={ABI_UMMI_GUIDE.singleParentGuide.helplines}
            selectedPlaybookId={selectedPlaybookId}
            onSelectPlaybook={setSelectedPlaybookId}
            booksByNumber={booksByNumber}
            onSelectBook={openBookDossier}
            isPlaybookSaved={isPlaybookSaved}
            onSavePlaybook={handleSavePlaybook}
            onPlayAudio={handlePlayAudio}
            onStopAudio={() => setActiveTrack(null)}
            onSharePoster={setActivePoster}
            onOpenStudioReset={() => openStudioTab('reset')}
            onOpenHelplines={() => {
              setSelectedBookNumber(null);
              setParentsSubpage('all');
              setActiveView('abi-ummi');
              window.setTimeout(() => {
                document
                  .getElementById('crisis-helplines')
                  ?.scrollIntoView({ behavior: 'smooth' });
              }, 80);
            }}
          />
        ) : activeView === 'library' ? (
          <LibraryPage
            lang={lang}
            profile={profile}
            books={ALL_BOOKS}
            selectedPillar={selectedPillar}
            onSelectPillar={setSelectedPillar}
            onSelectBook={openBookDossier}
            onPlayAudio={handlePlayAudio}
            onSharePoster={setActivePoster}
          />
        ) : activeView === 'abi-ummi' ? (
          <AbiUmmiPage
            lang={lang}
            profile={profile}
            guide={ABI_UMMI_GUIDE}
            booksByNumber={booksByNumber}
            initialTrackId={selectedSingleParentTrackId}
            activeSubpage={parentsSubpage}
            onSubpageChange={setParentsSubpage}
            onTrackChange={setSelectedSingleParentTrackId}
            onSelectBook={openBookDossier}
            onSavePrompt={handleSavePrompt}
            onPlayAudio={handlePlayAudio}
            onSharePoster={setActivePoster}
          />
        ) : activeView === 'special-needs' ? (
          <SpecialNeedsPage
            lang={lang}
            profile={profile}
            booksByNumber={booksByNumber}
            playbooks={CRISIS_PLAYBOOKS}
            activeSubpage={specialNeedsSubpage}
            onSubpageChange={setSpecialNeedsSubpage}
            onSelectBook={openBookDossier}
            onSelectPlaybook={openPlaybook}
            onSaveNote={(title, body, bookNumber) =>
              addNote({
                kind: bookNumber !== undefined ? 'book' : 'note',
                title,
                body,
                bookNumber,
              })
            }
            onPlayAudio={handlePlayAudio}
            onSharePoster={setActivePoster}
          />
        ) : activeView === 'quick-guide' ? (
          <QuickGuidePage
            lang={lang}
            profile={profile}
            booksByNumber={booksByNumber}
            activeTab={quickGuideTab}
            selectedHabitId={quickGuideHabitId}
            onTabChange={(nextTab) => {
              setQuickGuideTab(nextTab);
              if (nextTab !== 'all') {
                setQuickGuideHabitId(undefined);
              }
            }}
            onSelectHabit={setQuickGuideHabitId}
            onSelectBook={openBookDossier}
            onSelectPlaybook={openPlaybook}
            onSaveNote={(title, body, bookNumber) =>
              addNote({
                kind: bookNumber !== undefined ? 'book' : 'note',
                title,
                body,
                bookNumber,
              })
            }
          />
        ) : activeView === 'kitchen' ? (
          <KitchenPage
            lang={lang}
            profile={profile}
            activeChild={activeChild}
            activeTab={kitchenTab}
            selectedStage={kitchenStage}
            selectedRecipeId={kitchenRecipeId}
            onTabChange={(nextTab) => {
              setKitchenTab(nextTab);
              if (nextTab !== 'recipes') {
                setKitchenRecipeId(undefined);
              }
            }}
            onStageChange={(nextStage) => {
              setKitchenStage(nextStage);
              setKitchenRecipeId(undefined);
            }}
            onSelectRecipe={setKitchenRecipeId}
            onSaveRecipe={handleSaveRecipe}
            isRecipeSaved={isRecipeSaved}
            onOpenPlaybook={openPlaybook}
            onOpenSpecialNeeds={openSpecialNeedsSubpage}
            onBeforePlayVideo={() => setActiveTrack(null)}
          />
        ) : (
          <ConvergencePage
            lang={lang}
            laws={CONVERGENCE_LAWS}
            booksByNumber={booksByNumber}
            traditionLens={profile.traditionLens}
            activeLawId={selectedLawId}
            onSelectLaw={setSelectedLawId}
            onSelectBook={openBookDossier}
            onSharePoster={setActivePoster}
          />
        )}
      </main>

      {activeView === 'atlas' && atlasTab === 'overview' && !activeBook && (
        <SeoFaqSection lang={lang} />
      )}

      <footer
        className={`border-t border-[var(--border-hairline)] bg-[var(--bg-recess)] px-4 py-6 sm:px-6 ${
          activeTrack ? 'pb-44 lg:pb-28' : 'pb-24 lg:pb-8'
        }`}
      >
        <div className="mx-auto flex max-w-[1240px] flex-col gap-2 text-sm text-[var(--ink-secondary)]">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p>{t(UI_COPY.footer.note, lang)}</p>
            <nav
              aria-label={lang === 'bm' ? 'Pautan bahagian utama' : 'Main section links'}
              className="flex flex-wrap gap-x-4 gap-y-2"
            >
              {[
                ['/', lang === 'bm' ? 'Laman Utama' : 'Home'],
                ['/start/curriculum', lang === 'bm' ? 'Kurikulum 7 Langkah' : '7-Step Curriculum'],
                ['/playbooks', lang === 'bm' ? 'Playbook Saat Genting' : 'Crisis Playbooks'],
                ['/library', lang === 'bm' ? 'Atlas 50 Buku' : '50-Book Atlas'],
                ['/compass', lang === 'bm' ? 'Kompas Usia' : 'Age Compass'],
                ['/studio/brain', lang === 'bm' ? 'Studio Amalan' : 'Practice Studio'],
                ['/special-needs', lang === 'bm' ? 'Anak Istimewa' : 'Special Needs'],
                ['/quick-guide', lang === 'bm' ? 'Panduan Pantas' : 'Quick Guide'],
                ['/kitchen', lang === 'bm' ? 'Dapur Keluarga' : 'Family Kitchen'],
              ].map(([href, label]) => (
                <a key={href} href={href} className="underline-offset-4 hover:underline">
                  {label}
                </a>
              ))}
            </nav>
            <p className="tabular-nums text-[var(--ink-muted)]">
              {ALL_BOOKS.length} {t(UI_COPY.library.booksUnit, lang)}
            </p>
          </div>
          <p className="text-[13px] text-[var(--ink-muted)]">
            {t(MEDIA_CREDITS_LINE, lang)}
          </p>
        </div>
      </footer>

      <MobileBottomNav
        activeView={activeView}
        onNavigate={navigateView}
        lang={lang}
      />

      {momentum.toast && (
        <div
          role="status"
          aria-live="polite"
          className={`fixed right-4 z-40 flex max-w-sm items-start justify-between gap-3 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-3 shadow-lg ${
            activeTrack ? 'bottom-40 lg:bottom-24' : 'bottom-20 lg:bottom-6'
          }`}
        >
          <p className="text-sm font-medium leading-snug text-[var(--ink-primary)]">
            {t(momentum.toast.text, lang)}
          </p>
          <button
            type="button"
            onClick={momentum.dismissToast}
            aria-label={t(UI_COPY.controls.dismissToast, lang)}
            className="shrink-0 rounded p-1 text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}

      <AudioPlayerBar
        track={activeTrack}
        lang={lang}
        onClose={() => setActiveTrack(null)}
        onOpenBook={openBookDossier}
      />

      <SharePosterModal
        payload={activePoster}
        lang={lang}
        onClose={() => setActivePoster(null)}
      />

      <FamilyProfileModal
        open={profileOpen}
        onClose={() => setProfileOpen(false)}
        lang={lang}
        profile={profile}
        onSave={saveProfile}
        onReset={resetProfile}
      />

      <CommandPalette
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        lang={lang}
        books={ALL_BOOKS}
        playbooks={CRISIS_PLAYBOOKS}
        stages={AGE_STAGES}
        laws={CONVERGENCE_LAWS}
        thinkers={NEUROBIOLOGY_THINKERS}
        sexEdStages={SEX_ED_STAGES}
        singleParentTracks={ABI_UMMI_GUIDE.singleParentGuide.tracks}
        onSelectBook={openBookDossier}
        onSelectPlaybook={openPlaybook}
        onSelectSingleParentTrack={openSingleParentTrack}
        onSelectStage={openStage}
        onSelectConvergence={() => navigateView('convergence')}
        onSelectNeurobiology={() => openStudioTab('neurobiology')}
        onSelectSpecialNeeds={openSpecialNeedsSubpage}
        onSelectQuickGuide={openQuickGuide}
        onSelectKitchen={openKitchen}
      />

      <FieldNotesDrawer
        open={notesOpen}
        onClose={() => setNotesOpen(false)}
        lang={lang}
        notes={notes}
        onAddNote={addNote}
        onRemoveNote={removeNote}
        onOpenBook={openBookDossier}
        onOpenPlaybook={openPlaybook}
        onOpenRecipe={(recipeId) => openKitchen('recipes', undefined, recipeId)}
      />
    </div>
  );
}

export default App;
