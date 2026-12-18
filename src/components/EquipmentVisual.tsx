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

  if (item.schematicType === "carpentry_saw") {
    return (
      <div
        className={`relative flex flex-col justify-between overflow-hidden bg-gradient-to-br from-[#F7F4EC] via-[#FAF8F4] to-[#ECE7DA] p-5 ${className}`}
      >
        <div className="flex items-center justify-between text-[11px] font-medium text-[#133A27]/75">
          <span>Workshop Blueprint</span>
          <span className="font-mono tabular-nums">2,200W · 330MM PLANER</span>
        </div>
        <svg viewBox="0 0 320 150" className="my-2 h-full w-full" aria-label="Precision Table Saw and Planer Schematic">
          {/* Table saw deck */}
          <rect x="26" y="48" width="128" height="14" rx="2" fill="#133A27" />
          <rect x="40" y="62" width="100" height="58" fill="#FFFFFF" stroke="#133A27" strokeWidth="2" />
          {/* Circular saw blade */}
          <path d="M72 48 A20 20 0 0 1 112 48 Z" fill="#D4A838" stroke="#133A27" strokeWidth="1.5" />
          <line x1="92" y1="22" x2="92" y2="48" stroke="#133A27" strokeWidth="1.5" strokeDasharray="3 2" />
          {/* Rip fence */}
          <rect x="118" y="38" width="10" height="10" fill="#B8860B" />
          {/* Thickness planer unit */}
          <rect x="184" y="42" width="108" height="78" rx="4" fill="#E8F1EC" stroke="#133A27" strokeWidth="2" />
          <rect x="200" y="54" width="76" height="22" rx="2" fill="#133A27" />
          <circle cx="238" cy="65" r="7" fill="#D4A838" />
          <line x1="194" y1="92" x2="282" y2="92" stroke="#236143" strokeWidth="2" />
          <text x="26" y="138" fontSize="9" fill="#133A27" fontFamily="monospace">
            10&quot; TABLE SAW + 330MM THICKNESS PLANER
          </text>
        </svg>
        <div className="text-[11px] text-[#4A5850]">{item.shortSpec}</div>
      </div>
    );
  }

  if (item.schematicType === "media_kit") {
    return (
      <div
        className={`relative flex flex-col justify-between overflow-hidden bg-gradient-to-br from-[#F2F5F2] via-[#FAF8F4] to-[#E9EFEA] p-5 ${className}`}
      >
        <div className="flex items-center justify-between text-[11px] font-medium text-[#133A27]/75">
          <span>Production Kit Layout</span>
          <span className="font-mono tabular-nums">4K60 · DUAL 200W LED</span>
        </div>
        <svg viewBox="0 0 320 150" className="my-2 h-full w-full" aria-label="Mirrorless Camera and Studio Lighting Schematic">
          {/* Camera body */}
          <rect x="34" y="44" width="82" height="58" rx="5" fill="#133A27" />
          <rect x="52" y="34" width="32" height="12" rx="2" fill="#133A27" />
          {/* Lens */}
          <circle cx="75" cy="73" r="21" fill="#FFFFFF" stroke="#D4A838" strokeWidth="2.5" />
          <circle cx="75" cy="73" r="11" fill="#0B2418" />
          {/* Dual studio softboxes */}
          <polygon points="168,26 218,38 218,74 168,86" fill="#FAF8F4" stroke="#133A27" strokeWidth="2" />
          <line x1="193" y1="80" x2="193" y2="122" stroke="#133A27" strokeWidth="2.5" />
          <line x1="176" y1="122" x2="210" y2="122" stroke="#133A27" strokeWidth="2" />

          <polygon points="240,26 290,38 290,74 240,86" fill="#FAF8F4" stroke="#133A27" strokeWidth="2" />
          <line x1="265" y1="80" x2="265" y2="122" stroke="#133A27" strokeWidth="2.5" />
          <line x1="248" y1="122" x2="282" y2="122" stroke="#133A27" strokeWidth="2" />

          <text x="34" y="138" fontSize="9" fill="#133A27" fontFamily="monospace">
            4K BODY + 24-70MM F/2.8 + DUAL COB LED + GIMBAL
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
