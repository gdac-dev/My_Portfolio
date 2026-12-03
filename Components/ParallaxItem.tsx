import React, { useEffect, useRef } from "react";

interface ParallaxItemProps {
  children: React.ReactNode;
  speed?: number; // Maximum translation offset in pixels
  className?: string;
  reverse?: boolean; // If true, move in the opposite direction
}

/**
 * Moves its content slightly with the mouse (desktop only, off with reduced motion).
 * The transform is written straight to the element once per animation frame, so mouse
 * movement never re-renders React components.
 */
const ParallaxItem: React.FC<ParallaxItemProps> = ({
  children,
  speed = 12,
  className = "",
  reverse = false,
}) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const finePointer = window.matchMedia("(pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const direction = reverse ? -1 : 1;
    let frame = 0;
    let x = 0;
    let y = 0;

    const apply = () => {
      frame = 0;
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };

    const onMove = (e: MouseEvent) => {
      // Normalise the cursor position to [-0.5, 0.5]
      x = (e.clientX / window.innerWidth - 0.5) * speed * direction;
      y = (e.clientY / window.innerHeight - 0.5) * speed * direction;
      if (!frame) frame = requestAnimationFrame(apply);
    };

    const setup = () => {
      window.removeEventListener("mousemove", onMove);
      if (finePointer.matches && !reducedMotion.matches) {
        el.style.transition = "transform 0.2s cubic-bezier(0.25, 0.46, 0.45, 0.94)";
        el.style.willChange = "transform";
        window.addEventListener("mousemove", onMove, { passive: true });
      } else {
        el.style.transform = "";
        el.style.willChange = "";
      }
    };

    setup();
    finePointer.addEventListener("change", setup);
    reducedMotion.addEventListener("change", setup);

    return () => {
      window.removeEventListener("mousemove", onMove);
      finePointer.removeEventListener("change", setup);
      reducedMotion.removeEventListener("change", setup);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [speed, reverse]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
};

export default ParallaxItem;
