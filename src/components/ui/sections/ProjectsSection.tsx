'use client';

import { PrimaryButton, ProjectCard, Section } from '@/components';
import { CategoryMark } from '@/components/ui/cards/ProjectCategoryMarks';
import { ChevronDown } from 'lucide-react';
import { projects } from '@/data/projects';
import { en } from '@/language';
import { getFilteredProjectsForSection } from '@/lib/project';
import { cn } from '@/lib/utils';
import { Project, ProjectFilter } from '@/types/project';
import { useLayoutEffect, useMemo, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { measureContentHeight } from '@/hooks/utilityHooks';
import {
  consumeProjectReturn,
  rememberProjectsQuery,
} from '@/components/ui/cards/ProjectStep';

/**
 * The filter controls, each carrying its category's glyph. Ordered by depth of
 * experience — mobile, then web, then AI — rather than alphabetically or by
 * project count. The section's own order is chronological and independent of
 * this; see getFilteredProjectsForSection.
 */
const PROJECT_FILTERS: { value: ProjectFilter; label: string }[] = [
  { value: 'All', label: en.projectFilters.all },
  { value: 'Mobile', label: en.projectFilters.mobile },
  { value: 'Web', label: en.projectFilters.web },
  { value: 'AI', label: en.projectFilters.ai },
];

/** Compact cards drawn before the overflow control. Four fills exactly two rows
    beside the feature card at both md and xl, so the initial block is a clean
    rectangle at every width without counting columns at runtime. */
const INITIAL_COMPACT_COUNT = 4;

/** The feature card and the compact cards drawn before the overflow control. */
const INITIAL_CARD_COUNT = INITIAL_COMPACT_COUNT + 1;

/** Matches .projects-grid-reveal's duration, plus a margin. */
const REVEAL_MS = 560;

interface ProjectGridProps {
  projects: Project[];
  showAll: boolean;
  onToggleShowAll: () => void;
  /** Names the set on show; a new name mounts a fresh grid. */
  setKey: string;
  /** How many cards settle in, counted from the first. */
  settleCount: number;
}

/** Presents the filtered projects as one feature card followed by compact cards. */
function ProjectGrid({
  projects,
  showAll,
  onToggleShowAll,
  setKey,
  settleCount,
}: ProjectGridProps) {
  const [featureProject, ...compactProjects] = projects;
  const hasOverflow = compactProjects.length > INITIAL_COMPACT_COUNT;

  const gridRef = useRef<HTMLDivElement>(null);
  const [gridHeight, setGridHeight] = useState<number>();
  const [revealing, setRevealing] = useState(false);
  // Kept mounted through a collapse, after showAll has already gone false.
  const [holdingRows, setHoldingRows] = useState(false);

  const visibleProjects =
    showAll || holdingRows
      ? compactProjects
      : compactProjects.slice(0, INITIAL_COMPACT_COUNT);

  // The closed height, remembered from the last time it was genuinely on
  // screen: through a collapse the extra rows are still mounted, so the grid
  // cannot report it while it is the very thing being animated to.
  const closedHeight = useRef<number>(undefined);

  // Measured after every change, and on resize, so the wrapper opens to a real
  // height rather than a guessed one — which is what lets the cards keep their
  // own wrapping instead of being held to a number chosen at one width.
  useLayoutEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const measure = () => {
      const height = measureContentHeight(grid);
      if (!showAll && !holdingRows) closedHeight.current = height;
      setGridHeight(holdingRows ? closedHeight.current : height);
    };
    measure();

    const observer = new ResizeObserver(measure);
    observer.observe(grid);
    return () => observer.disconnect();
  }, [showAll, holdingRows, projects]);

  const settleIndex = (index: number) =>
    index < settleCount ? index : undefined;

  const revealRef = useRef<HTMLDivElement>(null);
  const releaseTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  /**
   * Opens the set with a press, and only with a press.
   *
   * The transition is armed here rather than left on the wrapper because the
   * same height change happens on a back navigation, where the expansion is
   * restored from the URL: animating there would leave the section short for
   * half a second, which is exactly when the browser restores the reader's
   * scroll position, and it would land them past the card they came from.
   *
   * The layout read between the two is doing work. It settles the height that
   * is on screen now, with the transition already applied, so the change that
   * follows has a value to move from; without it both land in one style pass
   * and the browser has nothing to animate between.
   *
   * Opening needs nothing else: the rows mount, and the height follows them up.
   * Closing is not its mirror. Dropping the rows on the press empties the grid
   * before the height has moved, so what closes is a space with nothing in it.
   * They are held until the height has arrived, and the clip takes them away on
   * the way down.
   */
  const pressToggle = () => {
    flushSync(() => setRevealing(true));
    void revealRef.current?.offsetHeight;
    if (showAll) setHoldingRows(true);
    onToggleShowAll();

    clearTimeout(releaseTimer.current);
    releaseTimer.current = setTimeout(() => {
      setRevealing(false);
      setHoldingRows(false);
    }, REVEAL_MS);
  };

  useLayoutEffect(() => () => clearTimeout(releaseTimer.current), []);

  if (!featureProject) {
    return (
      <p className="projects-empty">{en.projectCard.noProjectsInCategory}</p>
    );
  }

  return (
    <div className="projects-stack">
      <div
        ref={revealRef}
        className={cn(
          'projects-grid-reveal',
          revealing && 'projects-grid-reveal-active'
        )}
        style={gridHeight ? { maxHeight: `${gridHeight}px` } : undefined}
      >
        {/* Every card is a cell in this one grid, revealed ones included, so rows
            always align. A lone card has nothing to span and keeps its own height. */}
        {/* Keyed by the set, so a filter press mounts every card afresh and
            a card common to both sets settles in with the rest rather than
            standing still among them. */}
        <div ref={gridRef} key={setKey} className="projects-grid">
          <ProjectCard
            project={featureProject}
            variant="feature"
            settleIndex={settleIndex(0)}
            className={cn(
              compactProjects.length > 0 && 'project-card-feature-spanning'
            )}
          />
          {visibleProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              variant="compact"
              settleIndex={settleIndex(index + 1)}
            />
          ))}
        </div>
      </div>
      {/* The row is kept whether or not it holds a control, so changing filter
          does not shift everything below the section by the button's height. */}
      <div className="projects-see-all-row">
        {hasOverflow ? (
          <button
            type="button"
            className="projects-see-all"
            aria-expanded={showAll}
            onClick={pressToggle}
          >
            {showAll
              ? en.projectCard.showFewerProjects
              : en.projectCard.seeAllProjects}
            {/* Same disclosure affordance as the experience rail's expander:
                trailing chevron, flipped while open. */}
            <ChevronDown
              size={15}
              aria-hidden="true"
              className={cn(
                'transition-transform duration-300 motion-reduce:transition-none',
                showAll && 'rotate-180'
              )}
            />
          </button>
        ) : null}
      </div>
    </div>
  );
}

const FILTER_PARAM = 'filter';
const EXPANDED_PARAM = 'all';

function isProjectFilter(value: string | null): value is ProjectFilter {
  return PROJECT_FILTERS.some((filter) => filter.value === value);
}

/** Filterable projects section. Each card links to the project's own page. */
export function ProjectsSection() {
  const [selectedType, setSelectedType] = useState<ProjectFilter>('All');
  const [showAll, setShowAll] = useState(false);
  // A filter press or a return from a project page settles every card on show;
  // the first paint of a fresh load shows the set as it already was.
  const [settleCount, setSettleCount] = useState(0);

  // Both the filter and the expansion live in the URL, so returning from a
  // project page lands the reader on the set of cards they left. The expansion
  // matters as much as the filter: without it the section comes back two rows
  // shorter than it was, and the position the browser restores on back lands
  // past the card they came from.
  //
  // Read in a layout effect rather than during render, which would make the
  // page dynamic, and rather than in an effect, which runs a frame too late:
  // the browser restores scroll against whatever is already laid out, so a
  // section that grows afterwards has already missed it. Written with
  // replaceState rather than the router, which would add a history entry per
  // click and bury the page the reader actually came from.
  useLayoutEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const filter = params.get(FILTER_PARAM);
    if (isProjectFilter(filter)) setSelectedType(filter);
    setShowAll(params.get(EXPANDED_PARAM) === '1');
    rememberProjectsQuery(window.location.search);
    // Same commit as the restore, so the cards settle in before first paint
    // rather than appearing and then moving.
    if (consumeProjectReturn()) setSettleCount(Infinity);
  }, []);

  const writeUrl = (filter: ProjectFilter, expanded: boolean) => {
    const url = new URL(window.location.href);
    if (filter === 'All') url.searchParams.delete(FILTER_PARAM);
    else url.searchParams.set(FILTER_PARAM, filter);
    if (expanded) url.searchParams.set(EXPANDED_PARAM, '1');
    else url.searchParams.delete(EXPANDED_PARAM);
    window.history.replaceState(null, '', url);
    rememberProjectsQuery(url.search);
  };

  // A new filter shows a different set, so the old set's expansion does not
  // carry across to it.
  const chooseFilter = (value: ProjectFilter) => {
    setSelectedType(value);
    setShowAll(false);
    setSettleCount(Infinity);
    writeUrl(value, false);
  };

  const toggleShowAll = () => {
    const expanded = !showAll;
    setShowAll(expanded);
    // The height wipes these rows in, so they must not settle as they mount.
    setSettleCount((count) => Math.min(count, INITIAL_CARD_COUNT));
    writeUrl(selectedType, expanded);
  };
  const filteredProjects = useMemo(
    () => getFilteredProjectsForSection(projects, selectedType),
    [selectedType]
  );

  const filterButtons = (
    <>
      {PROJECT_FILTERS.map(({ value, label }) => (
        <PrimaryButton
          key={value}
          onClick={() => chooseFilter(value)}
          className={cn(
            'filter-pill',
            selectedType === value && 'filter-pill-selected'
          )}
          aria-pressed={selectedType === value}
        >
          {/* The row doubles as the legend for the marks on the cards, which
              carry no label of their own. All has no glyph because it is the
              absence of a category rather than one of them. */}
          {value === 'All' ? null : (
            <CategoryMark category={value} className="filter-pill-mark" />
          )}
          {label}
        </PrimaryButton>
      ))}
    </>
  );

  return (
    <Section
      anchor="projects"
      title={en.sectionHeaders.projects}
      rightChildren={filterButtons}
    >
      <ProjectGrid
        projects={filteredProjects}
        showAll={showAll}
        onToggleShowAll={toggleShowAll}
        setKey={selectedType}
        settleCount={settleCount}
      />
    </Section>
  );
}
