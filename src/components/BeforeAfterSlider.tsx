import React, { useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { GENERATED_IMAGES } from '../data/brandData';

/**
 * Interactive Before-and-After Architectural Transformation Study.
 * Uses pointer drag and keyboard slider controls for accessible comparison.
 */
export const BeforeAfterSlider: React.FC = () => {
  const [position, setPosition] = useState(52);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.max(8, Math.min(92, Math.round(pct))));
  };

  return (
    <div className="space-y-4">
      <div
        ref={containerRef}
        onPointerDown={(e) => {
          draggingRef.current = true;
          e.currentTarget.setPointerCapture(e.pointerId);
          updateFromClientX(e.clientX);
        }}
        onPointerMove={(e) => {
          if (draggingRef.current) {
            updateFromClientX(e.clientX);
          }
        }}
        onPointerUp={() => {
          draggingRef.current = false;
        }}
        onPointerCancel={() => {
          draggingRef.current = false;
        }}
        className="relative w-full aspect-[16/9] rounded-3xl overflow-hidden shadow-lg bg-[#29343A] select-none touch-none cursor-ew-resize"
      >
        {/* AFTER: Warm, sunlit finished architectural transformation */}
        <img
          src={GENERATED_IMAGES.transformationWide}
          alt="Transformed open-concept Orange County living space with bright finishes, hardwood floors, and warm architectural beams"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover"
          draggable={false}
        />

        {/* BEFORE: Desaturated, cooler unrenovated lighting & framing baseline study */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <img
            src={GENERATED_IMAGES.transformationWide}
            alt="Pre-renovation architectural baseline study showing dated muted tones prior to surface and lighting upgrade"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover grayscale contrast-75 brightness-75 saturate-50"
            draggable={false}
          />
        </div>

        {/* Minimalist floating corner markers (not pill clutter) */}
        <div className="pointer-events-none absolute top-4 left-4 sm:top-6 sm:left-6 bg-[#29343A]/85 backdrop-blur-sm text-white px-3.5 py-1.5 rounded-lg text-xs font-semibold tracking-wide">
          Pre-Remodel Baseline Study
        </div>
        <div className="pointer-events-none absolute top-4 right-4 sm:top-6 sm:right-6 bg-[#105C61]/90 backdrop-blur-sm text-[#F1D329] px-3.5 py-1.5 rounded-lg text-xs font-bold tracking-wide">
          Finished Architectural Concept
        </div>

        {/* Divider Line & Handle */}
        <div
          className="pointer-events-none absolute inset-y-0 w-[2px] bg-[#F1D329] shadow-[0_0_12px_rgba(0,0,0,0.4)]"
          style={{ left: `${position}%` }}
        >
          <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#F1D329] text-[#29343A] shadow-md flex items-center justify-center border-2 border-white">
            <MoveHorizontal className="w-5 h-5" strokeWidth={2.25} />
          </div>
        </div>
      </div>

      {/* Accessible keyboard & touch range fallback */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-1">
        <p className="text-xs sm:text-sm text-[#28353B]/75">
          Drag across the transformation study or adjust the slider to inspect the architectural finish contrast.
        </p>
        <label className="flex items-center gap-3 text-xs font-semibold text-[#105C61] shrink-0">
          <span>Comparison</span>
          <input
            type="range"
            min={8}
            max={92}
            value={position}
            aria-label="Compare pre-remodel baseline and finished architectural concept"
            onChange={(e) => setPosition(Number(e.target.value))}
            className="w-32 accent-[#147F80] cursor-pointer"
          />
          <span className="tabular-nums w-9 text-right">{position}%</span>
        </label>
      </div>
    </div>
  );
};
