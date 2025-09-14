import { useEffect, useRef } from "react";
import gsap from "gsap";

const AnimatedBackground = () => {
  const containerRef = useRef();
  const linesRef = useRef([]);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const container = containerRef.current;
    const lines = linesRef.current;

    const neonColors = [
      "#00ff41",
      "#ff0080",
      "#00ffff",
      "#c532ffff",
      "#8000ff",
      "#ffff00",
      "#ff0040",
      "#40ff00",
      "#0080ff",
      "#fa5effff",
    ];

    // Create a dotted glowing line
    const createLine = () => {
      const line = document.createElement("div");
      line.className = "glowing-line";

      const height = Math.random() * 120 + 220; // 220–340px
      const xPosition = Math.random() * 100;
      const color = neonColors[Math.floor(Math.random() * neonColors.length)];
      const width = Math.random() * 2 + 2; // 2–4px

      // Gradient trick: top = glow, then quickly fade
      line.style.cssText = `
        position: absolute;
        left: ${xPosition}%;
        width: ${width}px;
        height: ${height}px;
        background: repeating-linear-gradient(
          180deg,
          ${color} 0%,
          ${color} 5%,
          transparent 5%,
          transparent 15%
        );
        opacity: 0;
        filter: blur(0.8px);
      `;

      // Extra glowing head overlay
      const head = document.createElement("div");
      head.style.cssText = `
        position: absolute;
        top: 0;
        left: 0;
        width: ${width * 3}px;
        height: ${width * 3}px;
        border-radius: 50%;
        background: ${color};
        box-shadow:
          0 0 6px ${color},
          0 0 12px ${color},
          0 0 20px ${color};
      `;
      line.appendChild(head);

      container.appendChild(line);
      lines.push(line);
      return line;
    };

    // Animate the dotted line
    const animateLine = (line, direction) => {
      const duration = Math.random() * 1.5 + 2;

      const fromY = direction === "down" ? -400 : window.innerHeight + 100;
      const toY = direction === "down" ? window.innerHeight + 100 : -400;

      gsap.fromTo(
        line,
        { y: fromY, opacity: 1, scale: 1 },
        {
          y: toY,
          opacity: 0.8,
          duration,
          ease: "power2.out",
          onComplete: () => {
            if (line.parentNode) {
              line.parentNode.removeChild(line);
            }
            const index = lines.indexOf(line);
            if (index > -1) lines.splice(index, 1);
          },
        }
      );
    };

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const scrollDirection =
        currentScrollY > lastScrollY.current ? "down" : "up";
      lastScrollY.current = currentScrollY;

      if (Math.random() < 0.4) {
        const line = createLine();
        animateLine(line, scrollDirection);
      }
    };

    let ticking = false;
    const throttledScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          handleScroll();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", throttledScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", throttledScroll);
      lines.forEach((line) => {
        if (line.parentNode) line.parentNode.removeChild(line);
      });
      linesRef.current = [];
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="animated-background"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 4,
        opacity: 0.5,
        overflow: "hidden",
        backgroundColor: "linear-gradient(to top, #2e2e2e, #1a1a1a)", // darker for neon contrast
      }}
    />
  );
};

export default AnimatedBackground;
