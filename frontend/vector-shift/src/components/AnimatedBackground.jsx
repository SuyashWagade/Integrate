import React from "react";
import { motion } from "framer-motion";
import "./AnimatedBackground.css";

/**
 * AnimatedBackground - Moving pipeline lines in the background
 */
export default function AnimatedBackground() {
  // Generate multiple animated lines
  const lines = Array.from({ length: 8 }, (_, i) => ({
    id: i,
    delay: i * 0.5,
    duration: 15 + Math.random() * 10,
    startX: Math.random() * 100,
    startY: Math.random() * 100,
  }));

  return (
    <div className="animated-background">
      {lines.map((line) => (
        <motion.div
          key={line.id}
          className="animated-line"
          initial={{
            x: `${line.startX}%`,
            y: `${line.startY}%`,
            opacity: 0.1,
          }}
          animate={{
            x: [
              `${line.startX}%`,
              `${(line.startX + 30) % 100}%`,
              `${(line.startX + 60) % 100}%`,
              `${line.startX}%`,
            ],
            y: [
              `${line.startY}%`,
              `${(line.startY + 20) % 100}%`,
              `${(line.startY + 40) % 100}%`,
              `${line.startY}%`,
            ],
            opacity: [0.1, 0.15, 0.1, 0.1],
          }}
          transition={{
            duration: line.duration,
            repeat: Infinity,
            ease: "linear",
            delay: line.delay,
          }}
        >
          <svg width="200" height="2" viewBox="0 0 200 2">
            <motion.path
              d="M 0 1 L 200 1"
              stroke="url(#gradient)"
              strokeWidth="2"
              fill="none"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{
                duration: 2,
                repeat: Infinity,
                repeatType: "reverse",
                ease: "easeInOut",
              }}
            />
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#667eea" stopOpacity="0" />
                <stop offset="50%" stopColor="#667eea" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#667eea" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>
        </motion.div>
      ))}

      {/* Floating nodes */}
      {Array.from({ length: 6 }, (_, i) => (
        <motion.div
          key={`node-${i}`}
          className="floating-node"
          initial={{
            x: Math.random() * 100 + "%",
            y: Math.random() * 100 + "%",
            scale: 0,
          }}
          animate={{
            scale: [0, 1, 0],
            opacity: [0, 0.2, 0],
            x: [
              `${Math.random() * 100}%`,
              `${Math.random() * 100}%`,
              `${Math.random() * 100}%`,
            ],
            y: [
              `${Math.random() * 100}%`,
              `${Math.random() * 100}%`,
              `${Math.random() * 100}%`,
            ],
          }}
          transition={{
            duration: 8 + Math.random() * 4,
            repeat: Infinity,
            delay: i * 1.5,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

