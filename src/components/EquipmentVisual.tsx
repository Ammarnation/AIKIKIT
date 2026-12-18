import { useState } from "react";
import { Wrench } from "lucide-react";
import type { EquipmentItem } from "../types/aikikit";

interface EquipmentVisualProps {
  item: Pick<EquipmentItem, "name" | "category" | "imagePath" | "schematicType" | "shortSpec">;
  className?: string;
}

export function EquipmentVisual({ item, className = "aspect-[4/3] w-full" }: EquipmentVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (item.imagePath && !imgFailed) {
    return (
      <div className={`relative overflow-hidden bg-[#ECE8DF] ${className}`}>
        <img
          src={item.imagePath}
          alt={item.name}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  if (item.schematicType === "drip_kit") {
    return (
      <div
        className={`relative flex flex-col justify-between overflow-hidden bg-gradient-to-br from-[#F2F5F2] via-[#FAF8F4] to-[#E9EFEA] p-5 ${className}`}
      >
        <div className="flex items-center justify-between text-[11px] font-medium text-[#133A27]/75">
          <span>Technical Layout</span>
          <span className="font-mono tabular-nums">1.0 HA DRIP GRID</span>
        </div>
        <svg viewBox="0 0 320 150" className="my-2 h-full w-full" aria-label="Solar Drip Irrigation Kit Schematic">
          {/* Solar panel */}
          <rect x="24" y="18" width="64" height="36" rx="3" fill="#133A27" stroke="#0B2418" strokeWidth="1.5" />
          <line x1="24" y1="36" x2="88" y2="36" stroke="#D4A838" strokeWidth="1" strokeOpacity="0.6" />
          <line x1="45" y1="18" x2="45" y2="54" stroke="#D4A838" strokeWidth="1" strokeOpacity="0.6" />
          <line x1="67" y1="18" x2="67" y2="54" stroke="#D4A838" strokeWidth="1" strokeOpacity="0.6" />
          {/* Power line to borehole pump */}
          <path d="M56 54 L56 82 L94 82" fill="none" stroke="#B8860B" strokeWidth="2" strokeDasharray="4 3" />
          {/* Submersible pump tank */}
          <rect x="94" y="64" width="38" height="44" rx="4" fill="#FFFFFF" stroke="#133A27" strokeWidth="2" />
          <circle cx="113" cy="86" r="10" fill="#E8F1EC" stroke="#133A27" strokeWidth="1.5" />
          {/* Mainline header */}
          <line x1="132" y1="86" x2="292" y2="86" stroke="#133A27" strokeWidth="3" />
          {/* Drip laterals */}
          {[162, 198, 234, 270].map((x) => (
            <g key={x}>
              <line x1={x} y1="34" x2={x} y2="132" stroke="#236143" strokeWidth="1.8" />
              {[48, 70, 104, 124].map((y) => (
                <circle key={y} cx={x} cy={y} r="2.5" fill="#B8860B" />
              ))}
            </g>
          ))}
          <text x="24" y="136" fontSize="9" fill="#133A27" fontFamily="monospace">
            450W PV + 10,000m LATERALS
          </text>
        </svg>
        <div className="text-[11px] text-[#4A5850]">{item.shortSpec}</div>
      </div>
    );
  }

  if (item.schematicType === "cassava_grater") {
    return (
      <div
        className={`relative flex flex-col justify-between overflow-hidden bg-gradient-to-br from-[#F7F4EC] via-[#FAF8F4] to-[#ECE7DA] p-5 ${className}`}
      >
        <div className="flex items-center justify-between text-[11px] font-medium text-[#133A27]/75">
          <span>Fabrication Spec</span>
          <span className="font-mono tabular-nums">304 STAINLESS · 30T</span>
        </div>
        <svg viewBox="0 0 320 150" className="my-2 h-full w-full" aria-label="Cassava Grater and Press Schematic">
          {/* Hopper */}
          <polygon points="44,24 128,24 112,56 60,56" fill="#FFFFFF" stroke="#133A27" strokeWidth="2" />
          {/* Grating drum housing */}
          <rect x="48" y="56" width="76" height="44" rx="4" fill="#133A27" />
          <circle cx="86" cy="78" r="14" fill="#FAF8F4" stroke="#D4A838" strokeWidth="2" />
          <line x1="56" y1="100" x2="56" y2="124" stroke="#133A27" strokeWidth="3" />
          <line x1="116" y1="100" x2="116" y2="124" stroke="#133A27" strokeWidth="3" />
          {/* Transfer arrow */}
          <path d="M138 78 L174 78" stroke="#B8860B" strokeWidth="2" strokeDasharray="3 3" />
          {/* 30T Hydraulic Press Frame */}
          <rect x="188" y="28" width="94" height="96" fill="none" stroke="#133A27" strokeWidth="2.5" />
          <rect x="224" y="34" width="22" height="26" fill="#B8860B" />
          <rect x="200" y="64" width="70" height="42" rx="2" fill="#E8F1EC" stroke="#236143" strokeWidth="1.5" />
          <line x1="200" y1="78" x2="270" y2="78" stroke="#236143" strokeWidth="1" />
          <line x1="200" y1="92" x2="270" y2="92" stroke="#236143" strokeWidth="1" />
          <text x="188" y="138" fontSize="9" fill="#133A27" fontFamily="monospace">
            800 KG/HR GRATER + PRESS
          </text>
        </svg>
        <div className="text-[11px] text-[#4A5850]">{item.shortSpec}</div>
      </div>
    );
  }

  return (
    <div
      className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#EDF3EE] to-[#FAF8F4] p-6 text-center ${className}`}
    >
      <Wrench className="h-7 w-7 text-[#133A27]/70" />
      <p className="text-sm font-semibold text-[#133A27]">{item.name}</p>
      <p className="text-xs text-[#55635A]">{item.category}</p>
    </div>
  );
}
