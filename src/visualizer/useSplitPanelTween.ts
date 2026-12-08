import { useCallback, useEffect, useRef, useState } from "react";

const DURATION_MS = 350;
const START_SIZE = 40;

// easeOutCubic: fast at the start, slows down at the end.
function easeOutCubic(t: number): number {
    return 1 - Math.pow(1 - t, 3);
}

function prefersReducedMotion(): boolean {
    return typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

// Default open size when the user has not resized the panel yet.
function defaultSize(position: "bottom" | "side"): number {
    return position === "bottom"
        ? Math.round(window.innerHeight * 0.5)
        : Math.round(Math.max(480, window.innerWidth * 0.4));
}

// Controls the size of the AppLayout split panel and opens it with a size tween.
export function useSplitPanelTween(position: "bottom" | "side") {
    const [size, setSize] = useState<number | undefined>(undefined);
    const frame = useRef<number | null>(null);

    const cancel = useCallback(() => {
        if (frame.current !== null) {
            cancelAnimationFrame(frame.current);
            frame.current = null;
        }
    }, []);

    useEffect(() => cancel, [cancel]);

    // Animate the panel size from START_SIZE to the target size.
    const animateOpen = useCallback(() => {
        cancel();
        const target = size ?? defaultSize(position);
        if (prefersReducedMotion()) {
            setSize(target);
            return;
        }
        const startTime = performance.now();
        const step = (now: number) => {
            const t = Math.min(1, (now - startTime) / DURATION_MS);
            setSize(Math.round(START_SIZE + (target - START_SIZE) * easeOutCubic(t)));
            frame.current = t < 1 ? requestAnimationFrame(step) : null;
        };
        setSize(START_SIZE);
        frame.current = requestAnimationFrame(step);
    }, [cancel, position, size]);

    // Keep the size the user chose by dragging the resize handle.
    const onResize = useCallback((newSize: number) => {
        cancel();
        setSize(newSize);
    }, [cancel]);

    return { size, animateOpen, onResize };
}
