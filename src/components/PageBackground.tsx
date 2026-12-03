import React, { memo, useEffect, useState } from "react";
import Antigravity from "./Antigravity";

const DARK_COLORS = ["#39218B", "#2878D5", "#B52BD2"];
const LIGHT_COLORS = ["#39218B", "#2878D5", "#B52BD2"];

/**
 * Global Architectural Background Component
 *
 * Provides the unified Suriix visual canvas across all pages:
 * - Light Mode: Clean White (#FFFFFF) base with a subtle 1px architectural grid, restrained #39218B/#2878D5 top wash, and tuned Antigravity particle field.
 * - Dark Mode: Primary Black (#000000) base with a subtle dark hairline grid, restrained brand ambient top wash, and tuned Antigravity particle field.
 */
const PageBackground = memo(({ children }: { children: React.ReactNode }) => {
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof document === "undefined") return false;
    return document.documentElement.classList.contains("dark");
  });

  useEffect(() => {
    const root = document.documentElement;
    const syncTheme = () => setIsDark(root.classList.contains("dark"));
    syncTheme();

    const observer = new MutationObserver(syncTheme);
    observer.observe(root, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative min-h-screen bg-[#FFFFFF] dark:bg-[#000000] text-foreground transition-colors duration-200">
      {/* ── Fixed Architectural Background Canvas ─────────────────────────────── */}
      <div
        className="fixed inset-0 z-0 pointer-events-none overflow-hidden select-none"
        aria-hidden="true"
      >
        {/* 1. Subtle 1px Architectural Grid */}
        <div
          className="absolute inset-0 opacity-[0.04] dark:opacity-[0.055]"
          style={{
            backgroundImage: `
              linear-gradient(to right, currentColor 1px, transparent 1px),
              linear-gradient(to bottom, currentColor 1px, transparent 1px)
            `,
            backgroundSize: "64px 64px",
            maskImage:
              "radial-gradient(ellipse 85% 75% at 50% 25%, #000 35%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 85% 75% at 50% 25%, #000 35%, transparent 100%)",
          }}
        />

        {/* 2. Restrained Antigravity Particle Field (@react-bits/Antigravity-JS-CSS) */}
        <div className="absolute inset-0">
          <Antigravity
            count={isDark ? 520 : 480}
            magnetRadius={8}
            ringRadius={6.5}
            waveSpeed={0.3}
            waveAmplitude={0.8}
            particleSize={isDark ? 0.72 : 0.74}
            lerpSpeed={0.05}
            colors={isDark ? DARK_COLORS : LIGHT_COLORS}
            colorMode="radial"
            colorSpeed={0.03}
            autoAnimate={true}
            particleVariance={0.8}
            pulseSpeed={1.8}
            particleShape="capsule"
            fieldStrength={10}
            ambient={isDark ? 0.2 : 0.28}
            interactive={true}
            clickBurst={false}
            lightMode={!isDark}
            opacity={isDark ? 0.45 : 0.48}
            maxDevicePixelRatio={1.5}
          />
        </div>

        {/* 3. Subtle Black/White Architectural Depth Kiss with Minimal Brand Perimeter */}
        <div
          className="absolute inset-x-0 top-0 h-[420px] dark:hidden"
          style={{
            background:
              "radial-gradient(ellipse 65% 45% at 50% 0%, rgba(57, 33, 139, 0.04) 0%, rgba(40, 120, 213, 0.025) 45%, transparent 75%)",
          }}
        />
        <div
          className="hidden dark:block absolute inset-x-0 top-0 h-[480px]"
          style={{
            background:
              "radial-gradient(ellipse 65% 45% at 50% 0%, rgba(57, 33, 139, 0.18) 0%, rgba(181, 43, 210, 0.05) 42%, transparent 75%)",
          }}
        />
      </div>

      {/* ── Main Page Content Container ──────────────────────────────────────── */}
      <div className="relative z-10">{children}</div>
    </div>
  );
});

PageBackground.displayName = "PageBackground";

export default PageBackground;
