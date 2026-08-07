
"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";

export default function ImageMagnifier({
  src,
  alt,
  zoom = 2.5,
}: {
  src: string;
  alt: string;
  zoom?: number;
}) {
  const imageBoxRef = useRef<HTMLDivElement>(null);
  const [showMagnifier, setShowMagnifier] = useState(false);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [bgPos, setBgPos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = imageBoxRef.current?.getBoundingClientRect();
    if (!rect) return;

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    setCursorPos({ x, y });
    setBgPos({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
    });
  };

  return (
    // OUTER wrapper: no overflow-hidden, so the side zoom panel isn't clipped
    <div className="relative">
      {/* INNER box: this is the one that clips the image to rounded corners */}
      <div
        ref={imageBoxRef}
        onMouseEnter={() => setShowMagnifier(true)}
        onMouseLeave={() => setShowMagnifier(false)}
        onMouseMove={handleMouseMove}
        className="relative w-full h-96 rounded-xl overflow-hidden cursor-zoom-in"
      >

        <AnimatePresence mode="sync">
        <motion.div
          key={src}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <Image src={src} alt={alt} fill className="object-contain" priority />
        </motion.div>
      </AnimatePresence>

        {showMagnifier && (
          <div
            className="absolute w-20 h-20 border border-white/80 rounded-full pointer-events-none shadow-md bg-white/15"
            style={{ left: cursorPos.x - 48, top: cursorPos.y - 48 }}
          />
        )}
      </div>

      {/* Zoom panel: positioned relative to the OUTER (unclipped) wrapper */}
      {showMagnifier && (
        <div
          className="hidden md:block absolute top-110 left-[calc(100%+100px)] w-100 h-100 rounded-xl shadow-lg bg-white overflow-hidden z-20"
          style={{
            backgroundImage: `url(${src})`,
            backgroundSize: `${zoom * 100}%`,
            backgroundPosition: `${bgPos.x}% ${bgPos.y}%`,
            backgroundRepeat: "no-repeat",
          }}
        />
      )}
    </div>
  );
}