import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function HugeTextScroll() {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const totalWidth = containerRef.current.scrollWidth - window.innerWidth;

      gsap.to(containerRef.current, {
        x: -totalWidth,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: () => `+=${totalWidth}`,
          scrub: true,
          pin: true,
          anticipatePin: 1,
          markers: false, // Set to true for debugging
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div style={styles.outer}>
      <div ref={containerRef} style={styles.container}>
        <div style={styles.hugeText}>WELCOME TO HUGE TEXTES</div>
        <div style={styles.hugeText}>SCROLL WITH STYLE</div>
        <div style={styles.hugeText}>GSAP IS BUTTERY</div>
        <div style={styles.hugeText}>REACT + ANIMATIONS</div>
      </div>
    </div>
  );
}

const styles = {
  outer: {
    position: "relative",
    overflow: "hidden",
    height: "100vh",
    background: "linear-gradient(135deg, #0f0c29, #302b63, #24243e)",
  },
  container: {
    display: "flex",
    alignItems: "center",
    height: "100vh",
    whiteSpace: "nowrap",
    willChange: "transform", // Optimize for smooth animation
  },
  hugeText: {
    fontSize: "clamp(4rem, 15vw, 10rem)",
    fontWeight: "900",
    color: "rgba(255, 255, 255, 0.9)",
    textShadow: "2px 2px 10px rgba(0,0,0,0.3)",
    padding: "0 2rem",
    flexShrink: 0,
    fontFamily: "'Arial Black', sans-serif",
    letterSpacing: "-2px",
    textTransform: "uppercase",
    WebkitFontSmoothing: "antialiased",
  },
};
//////////////////////////////////////////////////////
34;
//////////////////////////////////////////////////////
// import { useRef } from "react";
// import gsap from "gsap";
// import { useGSAP } from "@gsap/react";
// import { ScrollTrigger } from "gsap/ScrollTrigger";

// gsap.registerPlugin(useGSAP, ScrollTrigger);

// export default function TopSection() {
//   const container = useRef();

//   useGSAP(() => {
//     gsap.from(".box", {
//       x: -100,
//       opacity: 0,
//       duration: 1,
//       scrollTrigger: {
//         trigger: ".box",
//         start: "top 80%", // when 80% of viewport
//         toggleActions: "play none none reverse",
//       },
//     });

//     gsap.from(".circle", {
//       y: 100,
//       opacity: 0,
//       duration: 1,
//       scrollTrigger: {
//         trigger: ".circle",
//         start: "top 80%",
//         toggleActions: "play none none reverse",
//       },
//     });
//   }, { scope: container });

//   return (
//     <div ref={container}>
//       <div className="box" style={{ width: 100, height: 100, background: "red", margin: "100vh 0" }} />
//       <div className="circle" style={{ width: 100, height: 100, background: "blue", borderRadius: "50%", margin: "100vh 0" }} />
//     </div>
//   );
// }
// import React, { useEffect } from "react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";

// gsap.registerPlugin(ScrollTrigger);

// export default function LandingPage() {
//   useEffect(() => {
//     // Hero fade-in
//     gsap.from(".hero", {
//       opacity: 0,
//       y: -50,
//       duration: 1,
//       ease: "power2.out",
//     });

//     // Left slide-in
//     gsap.from(".slide-left", {
//       scrollTrigger: {
//         trigger: ".slide-left",
//         start: "top 80%",
//         toggleActions: "play none none reverse",
//         markers: true, // remove in production
//       },
//       x: -200,
//       opacity: 0,
//       duration: 1,
//       ease: "power2.out",
//     });

//     // Right slide-in
//     gsap.from(".slide-right", {
//       scrollTrigger: {
//         trigger: ".slide-right",
//         start: "top 80%",
//         toggleActions: "play none none reverse",
//         markers: true,
//       },
//       x: 200,
//       opacity: 0,
//       duration: 1,
//       ease: "power2.out",
//     });

//     // Zoom-in
//     gsap.from(".zoom-in", {
//       scrollTrigger: {
//         trigger: ".zoom-in",
//         start: "top 80%",
//         toggleActions: "play none none reverse",
//         markers: true,
//       },
//       scale: 0.5,
//       opacity: 0,
//       duration: 1,
//       ease: "power2.out",
//     });
//   }, []);

//   return (
//     <div style={{ fontFamily: "sans-serif", lineHeight: "1.5" }}>
//       <section className="hero" style={styles.section}>
//         <h1>Welcome to My Portfolio</h1>
//         <p>Scroll down to see animations</p>
//       </section>

//       <section className="slide-left" style={{ ...styles.section, background: "#e3f2fd" }}>
//         <h2>About Me</h2>
//         <p>I love creating smooth UI/UX animations with GSAP.</p>
//       </section>

//       <section className="slide-right" style={{ ...styles.section, background: "#fff3e0" }}>
//         <h2>My Work</h2>
//         <p>Scroll-triggered animations bring designs to life.</p>
//       </section>

//       <section className="zoom-in" style={{ ...styles.section, background: "#f3e5f5" }}>
//         <h2>Contact Me</h2>
//         <p>Let’s build something amazing together!</p>
//       </section>
//     </div>
//   );
// }

// const styles = {
//   section: {
//     minHeight: "100vh",
//     display: "flex",
//     flexDirection: "column",
//     justifyContent: "center",
//     alignItems: "center",
//     textAlign: "center",
//     padding: "50px",
//   },
// };
// import React from 'react';
// import { useRef } from 'react';
// import gsap from 'gsap';
// import { useGSAP } from '@gsap/react';

// gsap.registerPlugin(useGSAP);

// export default function Boxes() {
//   const container = useRef();
//   const tl = useRef();

//   const toggleTimeline = () => {
//     tl.current.reversed(!tl.current.reversed());
//   };

//   useGSAP(
//     () => {
//       const boxes = gsap.utils.toArray('.box');
//       tl.current = gsap
//         .timeline()
//         .to(boxes[0], { x: 120, rotation: 360 })
//         .to(boxes[1], { x: -120, rotation: -360 }, '<')
//         .to(boxes[2], { y: -166 })
//         .reverse();
//     },
//     { scope: container }
//   );

//   return (
//     <main>
//       <section className="boxes-container" ref={container}>
//         <h2>Use the button to toggle a Timeline</h2>
//         <div>
//           <button onClick={toggleTimeline}>Toggle Timeline</button>
//         </div>
//         <div className="box gradient-blue">Box 1</div>
//         <div className="box gradient-blue">Box 2</div>
//         <div className="box gradient-blue">Box 3</div>
//       </section>
//     </main>
//   );
// }
