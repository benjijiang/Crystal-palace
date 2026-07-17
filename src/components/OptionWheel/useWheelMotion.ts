import {
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
  type RefObject,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
} from "react";

export type WheelMode = "active" | "idle";
export type WheelLayer = "inner" | "outer";

interface UseWheelMotionOptions {
  regionRef: RefObject<HTMLDivElement | null>;
  itemRefs: RefObject<(HTMLLIElement | null)[]>;
  count: number;
  selectedIndex: number;
  layer: WheelLayer;
  mode: WheelMode;
  enabled: boolean;
  reducedMotion: boolean;
  rowHeight: number;
  idleRowHeight: number;
  radius: number;
  tilt: number;
  curve: number;
  blur: number;
  fade: number;
  minOpacity: number;
  smoothing: number;
  onSelectedIndexChange: (index: number) => void;
  onInteraction: () => void;
}

const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max);

export function useWheelMotion({
  regionRef,
  itemRefs,
  count,
  selectedIndex,
  layer,
  mode,
  enabled,
  reducedMotion,
  rowHeight,
  idleRowHeight,
  radius,
  tilt,
  curve,
  blur,
  fade,
  minOpacity,
  smoothing,
  onSelectedIndexChange,
  onInteraction,
}: UseWheelMotionOptions) {
  const positionRef = useRef(selectedIndex);
  const targetRef = useRef(selectedIndex);
  const selectedRef = useRef(selectedIndex);
  const frameRef = useRef<number | null>(null);
  const lastFrameRef = useRef(0);
  const wheelTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const dragRef = useRef<{
    pointerId: number;
    startY: number;
    startPosition: number;
  } | null>(null);
  const dragMovedRef = useRef(false);
  const suppressClickRef = useRef(false);

  const configRef = useRef({
    count,
    layer,
    mode,
    reducedMotion,
    rowHeight,
    idleRowHeight,
    radius,
    tilt,
    curve,
    blur,
    fade,
    minOpacity,
    smoothing,
    onSelectedIndexChange,
    onInteraction,
  });

  configRef.current = {
    count,
    layer,
    mode,
    reducedMotion,
    rowHeight,
    idleRowHeight,
    radius,
    tilt,
    curve,
    blur,
    fade,
    minOpacity,
    smoothing,
    onSelectedIndexChange,
    onInteraction,
  };

  const layoutItems = useCallback(
    (position: number) => {
      const config = configRef.current;
      const isIdle = config.mode === "idle";
      const activeRowHeight = config.rowHeight;
      const currentRowHeight = isIdle ? config.idleRowHeight : activeRowHeight;
      const tiltRadians = (config.tilt * Math.PI) / 180;
      const radius = config.radius;

      itemRefs.current.forEach((item, index) => {
        if (!item) return;

        const distanceFromPosition = index - position;
        const distance = Math.abs(distanceFromPosition);
        let x = 0;
        let y = distanceFromPosition * currentRowHeight;
        let rotation = 0;
        let opacity = 1;
        let itemBlur = 0;

        if (!isIdle && radius > 0) {
          const angle = clamp(
            distanceFromPosition * tiltRadians,
            -Math.PI / 2,
            Math.PI / 2,
          );
          const arcOffset = radius * (1 - Math.cos(angle)) * config.curve;

          x = -arcOffset;
          y = radius * Math.sin(angle);
          rotation = (angle * 180) / Math.PI;
          opacity = Math.max(config.minOpacity, 1 - distance * config.fade);
          itemBlur = distance * config.blur;
        }

        const proximity = Math.max(0, 1 - Math.min(distance, 1));
        item.style.setProperty("--wheel-proximity", proximity.toFixed(4));
        item.style.setProperty("--wheel-opacity", opacity.toFixed(4));
        item.style.setProperty("--wheel-blur", `${itemBlur.toFixed(2)}px`);
        item.style.transform = `translate3d(${x.toFixed(2)}px, calc(${y.toFixed(2)}px - 50%), 0) rotate(${rotation.toFixed(3)}deg)`;
      });
    },
    [itemRefs],
  );

  const runFrame = useCallback(
    function animate(now: number) {
      const config = configRef.current;
      const elapsed = Math.min((now - lastFrameRef.current) / 1000, 0.05);
      lastFrameRef.current = now;

      const target = targetRef.current;
      const current = positionRef.current;
      const timeConstant = Math.max(config.smoothing, 1) / 1000;
      const easing = config.reducedMotion
        ? 1
        : 1 - Math.exp(-elapsed / timeConstant);
      let next = current + (target - current) * easing;
      const settled = Math.abs(target - next) < 0.001;

      if (settled) next = target;
      positionRef.current = next;
      layoutItems(next);

      frameRef.current = settled ? null : requestAnimationFrame(animate);
    },
    [layoutItems],
  );

  const startAnimation = useCallback(() => {
    if (frameRef.current !== null) return;
    lastFrameRef.current = performance.now();
    frameRef.current = requestAnimationFrame(runFrame);
  }, [runFrame]);

  const applyTarget = useCallback(
    (value: number, snap: boolean) => {
      const config = configRef.current;
      if (config.count === 0) return;

      let next = clamp(value, 0, config.count - 1);
      if (snap) next = Math.round(next);
      targetRef.current = next;

      const nextIndex = clamp(Math.round(next), 0, config.count - 1);
      if (nextIndex !== selectedRef.current) {
        selectedRef.current = nextIndex;
        config.onSelectedIndexChange(nextIndex);
      }

      config.onInteraction();
      startAnimation();
    },
    [startAnimation],
  );

  useLayoutEffect(() => {
    const maxIndex = Math.max(count - 1, 0);
    const nextIndex = clamp(selectedIndex, 0, maxIndex);

    if (selectedRef.current !== nextIndex) {
      selectedRef.current = nextIndex;
      targetRef.current = nextIndex;
    }

    positionRef.current = clamp(positionRef.current, 0, maxIndex);
    targetRef.current = clamp(targetRef.current, 0, maxIndex);
    layoutItems(positionRef.current);
    startAnimation();
  }, [count, layoutItems, mode, reducedMotion, selectedIndex, startAnimation]);

  useEffect(() => {
    const region = regionRef.current;
    if (!region || !enabled) return;

    const handleWheel = (event: WheelEvent) => {
      event.preventDefault();
      event.stopPropagation();

      const delta =
        event.deltaMode === WheelEvent.DOM_DELTA_LINE
          ? event.deltaY * 24
          : event.deltaY;
      const step = clamp(delta / configRef.current.rowHeight, -1, 1);

      applyTarget(targetRef.current + step, false);
      if (wheelTimerRef.current) clearTimeout(wheelTimerRef.current);
      wheelTimerRef.current = setTimeout(
        () => applyTarget(targetRef.current, true),
        140,
      );
    };

    region.addEventListener("wheel", handleWheel, { passive: false });
    return () => {
      region.removeEventListener("wheel", handleWheel);
      if (wheelTimerRef.current) clearTimeout(wheelTimerRef.current);
    };
  }, [applyTarget, enabled, regionRef]);

  useEffect(
    () => () => {
      if (frameRef.current !== null) {
        cancelAnimationFrame(frameRef.current);
        frameRef.current = null;
      }
      if (wheelTimerRef.current) {
        clearTimeout(wheelTimerRef.current);
        wheelTimerRef.current = null;
      }
    },
    [],
  );

  const handlePointerDown = useCallback(
    (event: ReactPointerEvent<HTMLDivElement>) => {
      if (!enabled || event.button !== 0) return;
      dragRef.current = {
        pointerId: event.pointerId,
        startY: event.clientY,
        startPosition: targetRef.current,
      };
      dragMovedRef.current = false;
      configRef.current.onInteraction();
    },
    [enabled],
  );

  const handlePointerMove = useCallback(
    (event: ReactPointerEvent<HTMLDivElement>) => {
      const drag = dragRef.current;
      if (!drag || drag.pointerId !== event.pointerId) return;

      const distance = event.clientY - drag.startY;
      if (!dragMovedRef.current && Math.abs(distance) > 4) {
        dragMovedRef.current = true;
        event.currentTarget.setPointerCapture(event.pointerId);
      }

      if (dragMovedRef.current) {
        event.preventDefault();
        applyTarget(
          drag.startPosition - distance / configRef.current.rowHeight,
          false,
        );
      }
    },
    [applyTarget],
  );

  const handlePointerEnd = useCallback(
    (event: ReactPointerEvent<HTMLDivElement>) => {
      if (!dragRef.current) return;

      if (dragMovedRef.current) {
        suppressClickRef.current = true;
        if (event.currentTarget.hasPointerCapture(event.pointerId)) {
          event.currentTarget.releasePointerCapture(event.pointerId);
        }
        applyTarget(targetRef.current, true);
        window.setTimeout(() => {
          suppressClickRef.current = false;
        }, 0);
      }

      dragRef.current = null;
      dragMovedRef.current = false;
    },
    [applyTarget],
  );

  const handleClickCapture = useCallback(
    (event: React.MouseEvent<HTMLDivElement>) => {
      if (!suppressClickRef.current) return;
      event.preventDefault();
      event.stopPropagation();
    },
    [],
  );

  const selectIndex = useCallback(
    (index: number) => applyTarget(index, true),
    [applyTarget],
  );

  const handleKeyDown = useCallback(
    (event: ReactKeyboardEvent<HTMLDivElement>) => {
      if (!enabled || count === 0) return;

      let nextIndex: number | null = null;
      if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
        nextIndex = selectedRef.current - 1;
      } else if (event.key === "ArrowDown" || event.key === "ArrowRight") {
        nextIndex = selectedRef.current + 1;
      } else if (event.key === "Home") {
        nextIndex = 0;
      } else if (event.key === "End") {
        nextIndex = count - 1;
      } else if (event.key === " " && event.target instanceof HTMLElement) {
        const link = event.target.closest("a");
        if (link) {
          event.preventDefault();
          link.click();
        }
        return;
      }

      if (nextIndex === null) return;
      event.preventDefault();
      const clampedIndex = clamp(nextIndex, 0, count - 1);
      applyTarget(clampedIndex, true);
      requestAnimationFrame(() =>
        itemRefs.current[clampedIndex]
          ?.querySelector<HTMLAnchorElement>("a")
          ?.focus(),
      );
    },
    [applyTarget, count, enabled, itemRefs],
  );

  return {
    handlePointerDown,
    handlePointerMove,
    handlePointerEnd,
    handleClickCapture,
    handleKeyDown,
    selectIndex,
  };
}
