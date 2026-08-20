"use client";
import { useEffect, useRef, useState } from "react";

/**
 * Bidirectional IntersectionObserver hook.
 * - Triggers `visible = true` when element enters viewport
 * - Resets `visible = false` when element leaves viewport
 * - So scrolling back up re-triggers the animation beautifully
 */
export function useReveal(options?: {
  threshold?: number;
  rootMargin?: string;
  once?: boolean; // set true to only animate once (like hero)
}) {
  const ref = useRef<HTMLElement | HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);
  const hasShownRef = useRef(false);
  const { threshold = 0.1, rootMargin = "0px 0px -60px 0px", once = false } = options ?? {};

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          hasShownRef.current = true;
          if (once) observer.disconnect();
        } else {
          // Only reset if the element has been shown before
          if (!once && hasShownRef.current) {
            setVisible(false);
          }
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, rootMargin, once]);

  return { ref, visible };
}

/**
 * Generates CSS transition style for a reveal animation.
 */
export function revealStyle(
  visible: boolean,
  options?: {
    delay?: number;        // ms
    duration?: number;     // ms
    from?: "bottom" | "left" | "right" | "top" | "scale" | "none";
    distance?: number;     // px
  }
): React.CSSProperties {
  const {
    delay = 0,
    duration = 800,
    from = "bottom",
    distance = 32,
  } = options ?? {};

  const easing = "cubic-bezier(0.16, 1, 0.3, 1)";

  const transforms: Record<string, string> = {
    bottom: `translateY(${distance}px)`,
    top: `translateY(-${distance}px)`,
    left: `translateX(-${distance}px)`,
    right: `translateX(${distance}px)`,
    scale: `scale(0.92) translateY(${distance / 2}px)`,
    none: "none",
  };

  return {
    opacity: visible ? 1 : 0,
    transform: visible ? "none" : transforms[from],
    transition: `opacity ${duration}ms ${easing} ${delay}ms, transform ${duration}ms ${easing} ${delay}ms`,
    willChange: "opacity, transform",
  };
}
