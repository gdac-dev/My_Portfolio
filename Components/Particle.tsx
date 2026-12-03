import { useCallback } from "react";
import Particles from "react-tsparticles";
import type { Engine } from "tsparticles-engine";
import { loadSlim } from "tsparticles-slim";
import { useMediaQuery } from "@/hooks/useMediaQuery";

const Particle = () => {
  // Skip the animation entirely for users who prefer reduced motion (and on the server),
  // and draw fewer particles on small screens to save battery/CPU.
  const enabled = !useMediaQuery("(prefers-reduced-motion: reduce)", true);
  const isSmall = useMediaQuery("(max-width: 768px)");

  const particlesInit = useCallback(async (engine: Engine) => {
    await loadSlim(engine);
  }, []);

  if (!enabled) return null;

  return (
    <Particles
      id="tsparticles"
      init={particlesInit}
      options={{
        fullScreen: { enable: false },
        style: { position: "absolute", inset: "0", zIndex: "1" },
        fpsLimit: isSmall ? 30 : 60,
        // Stop drawing once the hero is scrolled out of view.
        pauseOnOutsideViewport: true,
        interactivity: {
          events: {
            onClick: { enable: true, mode: "push" },
            onHover: { enable: true, mode: "repulse" },
            resize: true,
          },
          modes: {
            push: { quantity: 4 },
            repulse: { distance: 200, duration: 0.4 },
          },
        },
        particles: {
          color: { value: "#ffffff" },
          links: { color: "#ffffff", distance: 120, enable: true, opacity: 0.5, width: 1 },
          move: {
            direction: "none",
            enable: true,
            outModes: { default: "bounce" },
            random: false,
            speed: 2,
            straight: false,
          },
          number: { density: { enable: true, area: 800 }, value: isSmall ? 30 : 60 },
          opacity: { value: 0.5 },
          shape: { type: "circle" },
          size: { value: { min: 2, max: 5 } },
        },
        // Retina (3x) canvases on phones cost a lot of CPU for a decorative effect.
        detectRetina: !isSmall,
      }}
    />
  );
};

export default Particle;
