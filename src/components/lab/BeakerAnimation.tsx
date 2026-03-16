"use client";

import { useMemo } from "react";

interface BeakerAnimationProps {
  stage: number; // 0-4 representing lab stages
  oilType: string;
  alkaliType: string;
}

// Fixed bubble positions so they don't shift on re-render
const BUBBLE_DATA = [
  { id: 0, x: 25, delay: 0 },
  { id: 1, x: 35, delay: 0.4 },
  { id: 2, x: 50, delay: 0.8 },
  { id: 3, x: 62, delay: 0.2 },
  { id: 4, x: 45, delay: 1.2 },
  { id: 5, x: 70, delay: 0.6 },
  { id: 6, x: 30, delay: 1.6 },
  { id: 7, x: 55, delay: 1.0 },
];

export default function BeakerAnimation({ stage, oilType, alkaliType }: BeakerAnimationProps) {
  const bubbles = useMemo(() => (stage >= 3 ? BUBBLE_DATA : []), [stage]);

  const liquidColor = () => {
    if (stage === 0) return "#f5c842"; // oil color
    if (stage === 1) return "#e8e8e8"; // alkali solution
    if (stage === 2) return "#d4c87a"; // mixed
    if (stage === 3) return "#c8b45a"; // heating - darker
    if (stage === 4) return "#f5f0e0"; // soap separated - lighter top
    return "#f5c842";
  };

  const liquidHeight = stage === 0 ? 40 : stage === 1 ? 55 : stage >= 2 ? 65 : 40;

  const oilLabel = oilType === "sunflower" ? "Күнбағыс майы" : "Зайтун майы";
  const alkaliLabel = alkaliType === "NaOH" ? "NaOH (қатты сабын)" : "KOH (суйық сабын)";

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="relative w-40 h-52">
        {/* Beaker SVG */}
        <svg viewBox="0 0 160 210" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          {/* Beaker glass */}
          <defs>
            <clipPath id="beakerClip">
              <path d="M 20 20 L 20 185 Q 20 195 30 195 L 130 195 Q 140 195 140 185 L 140 20 Z" />
            </clipPath>
            <linearGradient id="liquidGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={liquidColor()} stopOpacity="0.7" />
              <stop offset="50%" stopColor={liquidColor()} stopOpacity="1" />
              <stop offset="100%" stopColor={liquidColor()} stopOpacity="0.7" />
            </linearGradient>
          </defs>

          {/* Liquid fill */}
          <rect
            x="20"
            y={195 - (liquidHeight * 1.7)}
            width="120"
            height={liquidHeight * 1.7}
            fill="url(#liquidGrad)"
            clipPath="url(#beakerClip)"
          />

          {/* Soap layer on top (stage 4) */}
          {stage >= 4 && (
            <rect
              x="20"
              y={195 - (liquidHeight * 1.7) - 20}
              width="120"
              height="22"
              fill="#fffde7"
              opacity="0.95"
              clipPath="url(#beakerClip)"
            />
          )}

          {/* Alcohol layer (stage 2) */}
          {stage === 2 && (
            <rect
              x="20"
              y={195 - liquidHeight * 1.7 - 10}
              width="120"
              height="12"
              fill="#e8f4f8"
              opacity="0.6"
              clipPath="url(#beakerClip)"
            />
          )}

          {/* Bubbles when heating */}
          {bubbles.map((b) => (
            <circle
              key={b.id}
              cx={b.x + 20}
              cy="120"
              r="4"
              fill="white"
              opacity="0.6"
              style={{
                animation: `rise 2s ${b.delay}s infinite ease-in`,
              }}
            />
          ))}

          {/* Beaker outline */}
          <path
            d="M 20 20 L 20 185 Q 20 195 30 195 L 130 195 Q 140 195 140 185 L 140 20"
            fill="none"
            stroke="#94a3b8"
            strokeWidth="3"
          />

          {/* Beaker spout */}
          <path d="M 20 20 L 10 5" fill="none" stroke="#94a3b8" strokeWidth="3" />
          <path d="M 140 20 L 150 5" fill="none" stroke="#94a3b8" strokeWidth="3" />

          {/* Measurement lines */}
          {[1, 2, 3].map((i) => (
            <line
              key={i}
              x1="130"
              y1={185 - i * 45}
              x2="140"
              y2={185 - i * 45}
              stroke="#94a3b8"
              strokeWidth="1.5"
            />
          ))}

          {/* Stirring rod (stages 2-3) */}
          {(stage === 2 || stage === 3) && (
            <line
              x1="100"
              y1="5"
              x2="90"
              y2="190"
              stroke="#64748b"
              strokeWidth="3"
              strokeLinecap="round"
            />
          )}

          {/* NaCl crystals settling (stage 4) */}
          {stage >= 4 && (
            <>
              <rect x="40" y="175" width="6" height="6" fill="#e2e8f0" rx="1" opacity="0.9" />
              <rect x="65" y="178" width="5" height="5" fill="#e2e8f0" rx="1" opacity="0.8" />
              <rect x="90" y="174" width="7" height="7" fill="#e2e8f0" rx="1" opacity="0.9" />
              <rect x="115" y="177" width="5" height="5" fill="#e2e8f0" rx="1" opacity="0.8" />
            </>
          )}

          {/* Steam lines (stage 3) */}
          {stage === 3 && (
            <>
              <path d="M 60 15 Q 55 5 60 -5" stroke="#94a3b8" strokeWidth="2" fill="none" opacity="0.5" />
              <path d="M 80 10 Q 75 0 80 -10" stroke="#94a3b8" strokeWidth="2" fill="none" opacity="0.5" />
              <path d="M 100 15 Q 95 5 100 -5" stroke="#94a3b8" strokeWidth="2" fill="none" opacity="0.5" />
            </>
          )}
        </svg>

        {/* Flame under beaker (stage 3) */}
        {stage === 3 && (
          <div className="absolute -bottom-8 left-1/2 -translate-x-1/2">
            <div className="flex gap-1 items-end">
              <div
                className="w-4 h-8 rounded-full bg-gradient-to-t from-orange-500 to-yellow-300"
                style={{ animation: "flicker 0.5s alternate infinite" }}
              />
              <div
                className="w-5 h-12 rounded-full bg-gradient-to-t from-red-500 to-yellow-300"
                style={{ animation: "flicker 0.4s alternate-reverse infinite" }}
              />
              <div
                className="w-4 h-8 rounded-full bg-gradient-to-t from-orange-500 to-yellow-300"
                style={{ animation: "flicker 0.6s alternate infinite" }}
              />
            </div>
          </div>
        )}
      </div>

      {/* Labels */}
      <div className="text-xs text-slate-400 text-center space-y-0.5">
        {stage >= 0 && <div className="text-amber-400">{oilLabel}: 30 мл</div>}
        {stage >= 1 && <div className="text-blue-300">NaOH/H₂O: 10г/20мл</div>}
        {stage >= 2 && <div className="text-purple-300">Этанол: 10 мл</div>}
        {stage >= 4 && <div className="text-slate-300">NaCl (тұздау)</div>}
        <div className="mt-1 text-slate-500 italic text-xs">{alkaliLabel}</div>
      </div>

      <style>{`
        @keyframes rise {
          0% { cy: 180px; opacity: 0.8; r: 3px; }
          100% { cy: 100px; opacity: 0; r: 6px; }
        }
        @keyframes flicker {
          0% { transform: scaleX(1) scaleY(1); }
          100% { transform: scaleX(1.1) scaleY(1.15); }
        }
      `}</style>
    </div>
  );
}
