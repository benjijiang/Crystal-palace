import {
  type CSSProperties,
  type FocusEvent,
  type PointerEvent,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  getItemHref,
  getSectionHref,
  type NavigationSection,
} from "../../data/navigation";
import {
  type WheelLayer,
  type WheelMode,
  useWheelMotion,
} from "./useWheelMotion";
import "./DualOptionWheel.css";

interface DualOptionWheelProps {
  sections: NavigationSection[];
}

interface WheelEntry {
  id: string;
  title: string;
  href: string;
}

interface WheelRegionProps {
  label: string;
  layer: WheelLayer;
  entries: WheelEntry[];
  selectedIndex: number;
  mode: WheelMode;
  transitioning: boolean;
  reducedMotion: boolean;
  compact: boolean;
  radius: number;
  onSelectedIndexChange: (index: number) => void;
  onInteraction: () => void;
  onPointerEnter: () => void;
  onPointerLeave: () => void;
}

const TRANSITION_DURATION = 720;
const IDLE_DELAY = 1000;
const IDLE_BOUNDARY_PADDING = 25;

interface WheelGeometry {
  centerX: number;
  innerRadius: number;
  outerRadius: number;
}

function getRouteSelection(sections: NavigationSection[]) {
  const [sectionId, itemId] = window.location.hash
    .replace(/^#\/?/, "")
    .split("/");
  const sectionIndex = sections.findIndex(
    (section) => section.id === sectionId,
  );
  const activeSection = sections[sectionIndex];
  const itemIndex = activeSection?.items.findIndex(
    (item) => item.id === itemId,
  );

  return {
    sectionIndex: sectionIndex >= 0 ? sectionIndex : 0,
    itemIndex: itemIndex !== undefined && itemIndex >= 0 ? itemIndex : 0,
  };
}

function getWheelGeometry(): WheelGeometry {
  const viewportWidth = window.innerWidth;

  if (viewportWidth <= 704) {
    const innerRadius = Math.max(370, Math.min(429, viewportWidth * 1.023));
    return {
      centerX: -280,
      innerRadius,
      outerRadius: innerRadius + Math.max(24, viewportWidth * 0.058),
    };
  }

  const centerX = -Math.min(480, viewportWidth * 0.3);
  const innerRadius = Math.max(528, Math.min(792, viewportWidth * 0.495));

  return {
    centerX,
    innerRadius,
    outerRadius:
      innerRadius + Math.max(42, Math.min(60, viewportWidth * 0.036)),
  };
}

function usePrefersReducedMotion() {
  const [reducedMotion, setReducedMotion] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReducedMotion(mediaQuery.matches);

    updatePreference();
    mediaQuery.addEventListener("change", updatePreference);
    return () => mediaQuery.removeEventListener("change", updatePreference);
  }, []);

  return reducedMotion;
}

function useCompactNavigation() {
  const [compact, setCompact] = useState(
    () => window.matchMedia("(max-width: 44rem)").matches,
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 44rem)");
    const updateLayout = () => setCompact(mediaQuery.matches);

    updateLayout();
    mediaQuery.addEventListener("change", updateLayout);
    return () => mediaQuery.removeEventListener("change", updateLayout);
  }, []);

  return compact;
}

function WheelRegion({
  label,
  layer,
  entries,
  selectedIndex,
  mode,
  transitioning,
  reducedMotion,
  compact,
  radius,
  onSelectedIndexChange,
  onInteraction,
  onPointerEnter,
  onPointerLeave,
}: WheelRegionProps) {
  const regionRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);
  const isInner = layer === "inner";
  const enabled = mode === "active";

  const motion = useWheelMotion({
    regionRef,
    itemRefs,
    count: entries.length,
    selectedIndex,
    layer,
    mode,
    enabled,
    reducedMotion,
    rowHeight: compact ? (isInner ? 44 : 38) : isInner ? 60 : 48,
    idleRowHeight: compact ? 42 : 44,
    radius,
    tilt: compact ? (isInner ? 7.4 : 6.3) : isInner ? 5.8 : 5.2,
    curve: 1,
    blur: isInner ? 1.45 : 1.15,
    fade: isInner ? 0.2 : 0.23,
    minOpacity: 0.08,
    smoothing: 190,
    onSelectedIndexChange,
    onInteraction,
  });

  const handleFocusCapture = (event: FocusEvent<HTMLDivElement>) => {
    const index = Number(
      (event.target as HTMLElement).closest<HTMLElement>("[data-wheel-index]")
        ?.dataset.wheelIndex,
    );
    if (Number.isInteger(index)) motion.selectIndex(index);
    onPointerEnter();
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    motion.handlePointerDown(event);
  };

  itemRefs.current.length = entries.length;

  return (
    <div
      ref={regionRef}
      className={`wheel-region wheel-region--${layer}`}
      data-wheel-zone={layer}
      data-mode={mode}
      data-transitioning={transitioning}
      aria-label={label}
      aria-hidden={isInner && mode === "idle" ? true : undefined}
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
      onPointerDown={handlePointerDown}
      onPointerMove={motion.handlePointerMove}
      onPointerUp={motion.handlePointerEnd}
      onPointerCancel={motion.handlePointerEnd}
      onClickCapture={motion.handleClickCapture}
      onKeyDown={motion.handleKeyDown}
      onFocusCapture={handleFocusCapture}
    >
      <ul className="wheel-list">
        {entries.map((entry, index) => {
          const isSelected = index === selectedIndex;
          const isHiddenInner = isInner && mode === "idle";

          return (
            <li
              key={entry.id}
              ref={(element) => {
                itemRefs.current[index] = element;
              }}
              className="wheel-option"
              data-selected={isSelected}
            >
              <a
                href={entry.href}
                data-wheel-index={index}
                tabIndex={
                  isHiddenInner ? -1 : mode === "idle" || isSelected ? 0 : -1
                }
                aria-current={isSelected ? "location" : undefined}
                onPointerDown={() => motion.selectIndex(index)}
              >
                {entry.title}
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function DualOptionWheel({ sections }: DualOptionWheelProps) {
  const reducedMotion = usePrefersReducedMotion();
  const compact = useCompactNavigation();
  const [geometry, setGeometry] = useState(getWheelGeometry);
  const [sectionIndex, setSectionIndex] = useState(
    () => getRouteSelection(sections).sectionIndex,
  );
  const [subsectionIndexes, setSubsectionIndexes] = useState<
    Record<string, number>
  >(() => {
    const route = getRouteSelection(sections);
    const indexes = Object.fromEntries(
      sections.map((section) => [section.id, 0]),
    );
    const activeSection = sections[route.sectionIndex];
    if (activeSection) indexes[activeSection.id] = route.itemIndex;
    return indexes;
  });
  const [mode, setMode] = useState<WheelMode>("active");
  const [transitioning, setTransitioning] = useState(false);

  const modeRef = useRef<WheelMode>("active");
  const idleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const transitionTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    let frame: number | null = null;
    const updateGeometry = () => {
      if (frame !== null) cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        setGeometry(getWheelGeometry());
        frame = null;
      });
    };

    window.addEventListener("resize", updateGeometry);
    return () => {
      window.removeEventListener("resize", updateGeometry);
      if (frame !== null) cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    const syncSelectionToRoute = () => {
      const route = getRouteSelection(sections);
      const activeSection = sections[route.sectionIndex];

      setSectionIndex(route.sectionIndex);
      if (activeSection) {
        setSubsectionIndexes((current) => ({
          ...current,
          [activeSection.id]: route.itemIndex,
        }));
      }
    };

    window.addEventListener("hashchange", syncSelectionToRoute);
    return () => window.removeEventListener("hashchange", syncSelectionToRoute);
  }, [sections]);

  const currentSection = sections[sectionIndex] ?? sections[0];
  const subsectionIndex = currentSection
    ? (subsectionIndexes[currentSection.id] ?? 0)
    : 0;

  const sectionEntries = useMemo<WheelEntry[]>(
    () =>
      sections.map((section) => ({
        id: section.id,
        title: section.title,
        href: getSectionHref(section),
      })),
    [sections],
  );

  const subsectionEntries = useMemo<WheelEntry[]>(
    () =>
      currentSection.items.map((item) => ({
        id: item.id,
        title: item.title,
        href: getItemHref(currentSection, item),
      })),
    [currentSection],
  );

  const clearIdleTimer = useCallback(() => {
    if (!idleTimerRef.current) return;
    clearTimeout(idleTimerRef.current);
    idleTimerRef.current = null;
  }, []);

  const changeMode = useCallback(
    (nextMode: WheelMode) => {
      clearIdleTimer();
      if (modeRef.current === nextMode) return;

      modeRef.current = nextMode;
      if (transitionTimerRef.current) {
        clearTimeout(transitionTimerRef.current);
      }

      setTransitioning(!reducedMotion);
      setMode(nextMode);
      if (!reducedMotion) {
        transitionTimerRef.current = setTimeout(() => {
          setTransitioning(false);
          transitionTimerRef.current = null;
        }, TRANSITION_DURATION);
      }
    },
    [clearIdleTimer, reducedMotion],
  );

  const scheduleIdle = useCallback(() => {
    if (modeRef.current !== "active" || idleTimerRef.current) return;

    idleTimerRef.current = setTimeout(() => {
      changeMode("idle");
      idleTimerRef.current = null;
    }, IDLE_DELAY);
  }, [changeMode, clearIdleTimer]);

  const activateWheel = useCallback(() => {
    clearIdleTimer();
    changeMode("active");
  }, [changeMode, clearIdleTimer]);

  const keepWheelAwake = useCallback(() => {
    clearIdleTimer();
  }, [clearIdleTimer]);

  useEffect(() => {
    const idleBoundaryX =
      geometry.centerX + geometry.outerRadius + IDLE_BOUNDARY_PADDING;

    const handleDocumentPointerMove = (event: globalThis.PointerEvent) => {
      if (event.pointerType !== "mouse") return;

      if (event.clientX > idleBoundaryX) {
        scheduleIdle();
      } else {
        activateWheel();
      }
    };

    const handleOutsidePointerDown = (event: globalThis.PointerEvent) => {
      if (event.clientX > idleBoundaryX) changeMode("idle");
    };

    const handleDocumentWheel = (event: WheelEvent) => {
      if (event.clientX > idleBoundaryX) scheduleIdle();
    };

    const handleVisibilityChange = () => {
      if (document.hidden) changeMode("idle");
    };

    document.addEventListener("pointermove", handleDocumentPointerMove, true);
    document.addEventListener("pointerdown", handleOutsidePointerDown, true);
    document.addEventListener("wheel", handleDocumentWheel, {
      capture: true,
      passive: true,
    });
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      document.removeEventListener(
        "pointermove",
        handleDocumentPointerMove,
        true,
      );
      document.removeEventListener(
        "pointerdown",
        handleOutsidePointerDown,
        true,
      );
      document.removeEventListener("wheel", handleDocumentWheel, true);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      clearIdleTimer();
      if (transitionTimerRef.current) {
        clearTimeout(transitionTimerRef.current);
      }
    };
  }, [
    activateWheel,
    changeMode,
    clearIdleTimer,
    geometry.centerX,
    geometry.outerRadius,
    scheduleIdle,
  ]);

  const handleSectionChange = useCallback(
    (index: number) => {
      setSectionIndex(index);
      keepWheelAwake();
    },
    [keepWheelAwake],
  );

  const handleSubsectionChange = useCallback(
    (index: number) => {
      setSubsectionIndexes((current) => ({
        ...current,
        [currentSection.id]: index,
      }));
      keepWheelAwake();
    },
    [currentSection.id, keepWheelAwake],
  );

  if (!currentSection) return null;

  const currentSubsection =
    currentSection.items[subsectionIndex] ?? currentSection.items[0];

  return (
    <nav
      className="dual-wheel"
      data-mode={mode}
      data-transitioning={transitioning}
      aria-label="Primary navigation"
      style={
        {
          "--wheel-center-x": `${geometry.centerX}px`,
          "--inner-radius": `${geometry.innerRadius}px`,
          "--outer-radius": `${geometry.outerRadius}px`,
        } as CSSProperties
      }
    >
      <WheelRegion
        label="Main sections"
        layer="inner"
        entries={sectionEntries}
        selectedIndex={sectionIndex}
        mode={mode}
        transitioning={transitioning}
        reducedMotion={reducedMotion}
        compact={compact}
        radius={geometry.innerRadius}
        onSelectedIndexChange={handleSectionChange}
        onInteraction={keepWheelAwake}
        onPointerEnter={activateWheel}
        onPointerLeave={scheduleIdle}
      />

      <WheelRegion
        key={currentSection.id}
        label={`${currentSection.title} subsections`}
        layer="outer"
        entries={subsectionEntries}
        selectedIndex={subsectionIndex}
        mode={mode}
        transitioning={transitioning}
        reducedMotion={reducedMotion}
        compact={compact}
        radius={geometry.outerRadius}
        onSelectedIndexChange={handleSubsectionChange}
        onInteraction={keepWheelAwake}
        onPointerEnter={activateWheel}
        onPointerLeave={scheduleIdle}
      />

      <button
        type="button"
        className="wheel-trigger"
        data-wheel-trigger
        aria-label="Expand navigation wheels"
        aria-expanded={mode === "active"}
        onClick={activateWheel}
      >
        <span aria-hidden="true" />
      </button>

      <p className="sr-only" aria-live="polite">
        {currentSection.title}, {currentSubsection?.title}
      </p>
    </nav>
  );
}

export default DualOptionWheel;
