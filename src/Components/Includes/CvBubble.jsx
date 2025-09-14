import React, { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Bubbles() {
  const containerRef = useRef();
  useEffect(() => {
    const container = containerRef.current;
    function createBubble() {
      const bubble = document.createElement("span");
      bubble.classList.add("bubble");
      // random size
      const size = gsap.utils.random(5, 10);
      bubble.style.width = `${size}px`;
      bubble.style.height = `${size}px`;
      // random start position anywhere in document
      const pageHeight = document.body.scrollHeight;
      bubble.style.left = `${Math.random() * 100}%`;
      bubble.style.top = `${Math.random() * pageHeight}px`;
      container.appendChild(bubble);
      gsap.to(bubble, {
        y: -gsap.utils.random(10, 20),
        opacity: 0,
        duration: gsap.utils.random(2, 5),
        ease: "power1.out",
        onComplete: () => bubble.remove(),
      });
    }
    const interval = setInterval(() => {
      createBubble();
    }, 10);
    return () => clearInterval(interval);
  }, []);

  return (
    <span
      ref={containerRef}
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        background: "transparent",
        overflow: "hidden",
      }}
    >
      <style>{`
        .bubble {
          position: absolute;
          border-radius: 50%;
          background: transparent;
          border: 2px solid rgba(0, 200, 255, 0.7);
          box-shadow: 0 0 10px rgba(0, 200, 255, 0.8);
          pointer-events: none;
        }
      `}</style>
    </span>
  );
}
