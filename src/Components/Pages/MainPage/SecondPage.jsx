import React, { useState, useEffect } from "react";

export default function MotivationalWords() {
  const [positions, setPositions] = useState([]);

  const words = [
    "Believe",
    "Courage",
    "Strength",
    "Focus",
    "Victory",
    "Dream",
    "Discipline",
    "Passion",
    "Growth",
    "Dedication",
    "Hope",
    "Future",
    "Journey",
    "Vision",
    "Inspire",
    "Achieve",
    "Create",
    "Rise",
    "Persevere",
    "Energy",
    "Honor",
    "Glory",
    "Balance",
    "Calm",
    "Freedom",
    "Leader",
    "Bravery",
    "Wisdom",
    "Clarity",
    "Peace",
    "Confidence",
    "Success",
    "Power",
    "Willpower",
    "Hustle",
    "Faith",
    "Endurance",
    "Truth",
    "Progress",
    "Purpose",
    "Gratitude",
    "Ambition",
    "Commitment",
    "Strengthen",
    "Win",
    "Persist",
    "Unity",
    "Drive",
    "Patience",
    "Calmness",
    "Hopeful",
    "Futurelight",
    "Mindset",
    "Overcome",
    "Challenge",
    "Resilience",
    "Potential",
    "Limitless",
    "Flow",
    "Consistency",
    "Focus",
    "Climb",
    "Determination",
    "Discipline",
    "Breakthrough",
    "Elevation",
    "Direction",
    "Journey",
    "Powerful",
    "Believe More",
    "Never Quit",
    "Keep Going",
    "Shine",
    "Rise Above",
    "Strive",
    "Achieve More",
    "Endure",
    "Move Forward",
    "Hard Work",
    "Growth Mindset",
    "Dream Big",
    "Goal",
    "Determined",
    "Strong",
    "Visionary",
    "Motivation",
    "Hustler",
    "Courageous",
    "Patience Wins",
    "Keep Fighting",
    "Stay Bold",
    "Overcome Fear",
    "Limitless Energy",
    "Build",
    "Balance Life",
    "Success Path",
    "Future Ready",
    "Brave Heart",
    "Resolve",
    "Purpose",
    "Excellence",
    "Tenacity",
    "Innovate",
    "Transform",
    "Empower",
    "Thrive",
    "Conquer",
    "Excel",
    "Aspire",
    "Evolve",
    "Imagine",
    "Ignite",
    "Radiance",
    "Serenity",
    "Vitality",
    "Zeal",
    "Momentum",
    "Passion",
    "Wonder",
    "Explore",
    "Discover",
    "Unleash",
    "Transcend",
    "Harmony",
    "Blossom",
    "Flourish",
    "Radiate",
    "Illuminate",
    "Triumph",
    "Glory",
    "Majesty",
    "Splendor",
    "Brilliance",
    "Magnificence",
    "Empowerment",
    "Resilient",
    "Fearless",
    "Unstoppable",
    "Persistence",
  ];

  useEffect(() => {
    const generatedPositions = [];
    const usedWords = new Set();

    for (let i = 0; i < 150; i++) {
      let attempts = 0;
      let newPos;
      let word;

      // Get a unique word
      do {
        word = words[Math.floor(Math.random() * words.length)];
      } while (usedWords.has(word) && attempts++ < 50);

      usedWords.add(word);

      // Find a non-overlapping position
      attempts = 0;
      do {
        newPos = {
          x: Math.random() * 90 + 5,
          y: Math.random() * 90 + 5,
          rotation: Math.floor(Math.random() * 46), // 0 to 45 degrees
          word: word,
        };
        attempts++;
      } while (isOverlapping(newPos, generatedPositions) && attempts < 100);

      if (attempts < 100) {
        generatedPositions.push(newPos);
      }
    }

    setPositions(generatedPositions);
  }, []);

  // Check if a position overlaps with existing ones
  const isOverlapping = (newPos, existingPositions) => {
    for (const pos of existingPositions) {
      const distance = Math.sqrt(
        Math.pow(newPos.x - pos.x, 2) + Math.pow(newPos.y - pos.y, 2)
      );
      if (distance < 8) return true;
    }
    return false;
  };

  return (
    <div
      style={{
        position: "relative",
        width: "100vw",
        height: "100vh",
        background: "black",
        overflow: "hidden",
      }}
    >
      {positions.map((pos, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: `${pos.x}%`,
            top: `${pos.y}%`,
            transform: `rotate(${pos.rotation}deg)`,
            fontSize: "1.1rem",
            color: "rgba(255, 255, 255, 0.8)",
            whiteSpace: "nowrap",
          }}
        >
          {pos.word}
        </div>
      ))}
    </div>
  );
}
