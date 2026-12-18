import { useMemo, useState } from "react";
import { CheckCircle2, Search, Truck, X } from "lucide-react";
import { EQUIPMENT_CATALOG } from "../data/mockData";
import type { EquipmentCategory, EquipmentItem } from "../types/aikikit";
import { formatNaira } from "../utils/financing";
import { EquipmentVisual } from "./EquipmentVisual";

interface EquipmentMarketplaceProps {
  onSelectForApplication: (equipmentId: string) => void;
  onSimulateEquipment: (equipmentId: string) => void;
}

const CATEGORIES: EquipmentCategory[] = [
  "All",
  "Fashion & Tailoring",
  "Automotive & Diagnostics",
  "Agriculture",
  "Welding & Fabrication",
  "Carpentry & Woodwork",
  "Media & Production",
];

export function EquipmentMarketplace({
  onSelectForApplication,
  onSimulateEquipment,
}: EquipmentMarketplaceProps) {
  const [category, setCategory] = useState<EquipmentCategory>("All");
  const [query, setQuery] = useState("");
  const [selectedItem, setSelectedItem] = useState<EquipmentItem | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return EQUIPMENT_CATALOG.filter((item) => {
      const matchCat = category === "All" || item.category === category;
      const matchText =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.supplierName.toLowerCase().includes(q) ||
        item.idealUseCases.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchCat && matchText;
    });
  }, [category, query]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 border-b border-[#E5E1D8] pb-5 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-medium text-[#9A6F07]">
            Verified Supplier Catalog · Multi-Industry Equipment
          </p>
          <h1 className="mt-1 font-display text-2xl font-semibold text-[#133A27] sm:text-3xl">
            Productive Equipment Marketplace
          </h1>
          <p className="mt-1 text-sm text-[#4A5850]">
            Financed funds settle directly with vetted equipment suppliers across tailoring, auto repair, fabrication, carpentry, media, and agriculture. Prices are illustrative.
          </p>
        </div>

        <div className="relative w-full md:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7A70]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search sewing, diagnostic, pump..."
            className="w-full rounded-lg border border-[#D5CFC3] bg-white py-2 pl-9 pr-3 text-sm text-[#141C17] focus:border-[#133A27] focus:outline-none"
          />
        </div>
      </div>

      {/* Category Filter Segmented Control */}
      <div className="flex flex-wrap items-center gap-1.5 rounded-xl border border-[#E5E1D8] bg-white p-1.5">
        {CATEGORIES.map((cat) => {
          const active = category === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                active
                  ? "bg-[#133A27] text-white"
                  : "text-[#4A5850] hover:bg-[#FAF8F4] hover:text-[#133A27]"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-[#E5E1D8] bg-white p-10 text-center">
          <p className="font-display text-lg font-semibold text-[#133A27]">
            No matching equipment found
          </p>
          <p className="mt-1 text-sm text-[#5E6D63]">
            Adjust your search keywords or reset the category filter to view all verified equipment.
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory("All");
              setQuery("");
            }}
            className="mt-4 rounded-lg border border-[#D5CFC3] px-4 py-2 text-xs font-medium text-[#133A27] hover:border-[#133A27] cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => {
            const estMonthly = Math.round((item.priceNgn * 0.9 * 1.16) / 12);
            return (
              <article
                key={item.id}
                className="flex flex-col justify-between overflow-hidden rounded-xl border border-[#E5E1D8] bg-white"
              >
                <div>
                  <EquipmentVisual item={item} className="aspect-[4/3] w-full border-b border-[#E5E1D8]" />
                  <div className="p-5">
                    <div className="flex items-center gap-2 text-xs text-[#5E6D63]">
                      <span className="font-medium text-[#9A6F07]">{item.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="truncate">{item.supplierName}</span>
                    </div>
                    <h2 className="mt-1.5 font-display text-lg font-semibold leading-snug text-[#133A27]">
                      {item.name}
                    </h2>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#4A5850]">{item.shortSpec}</p>

                    <div className="mt-4 flex items-baseline justify-between border-t border-[#E5E1D8] pt-3.5">
                      <div>
                        <p className="text-[11px] text-[#6B7A70]">Equipment Cost (Illustrative)</p>
                        <p className="font-mono text-lg font-semibold text-[#133A27] tabular-nums">
                          {formatNaira(item.priceNgn)}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-[11px] text-[#6B7A70]">Est. 12-mo Lease</p>
                        <p className="font-mono text-sm font-medium text-[#425047] tabular-nums">
                          ~{formatNaira(estMonthly)}/mo
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 border-t border-[#E5E1D8] bg-[#FAF8F4] px-5 py-3">
                  <button
                    type="button"
                    onClick={() => setSelectedItem(item)}
                    className="flex-1 rounded-lg border border-[#D5CFC3] bg-white px-3 py-2 text-xs font-medium text-[#133A27] hover:border-[#133A27] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    Inspect Specs
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectForApplication(item.id)}
                    className="flex-1 rounded-lg bg-[#133A27] px-3 py-2 text-xs font-medium text-white hover:bg-[#1B4D35] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    Apply With Asset
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Equipment Detail Modal */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-equip-title"
        >
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-[#E5E1D8] bg-white">
            <div className="flex items-center justify-between border-b border-[#E5E1D8] px-6 py-4">
              <div>
                <p className="text-xs font-medium text-[#9A6F07]">
                  {selectedItem.category} · {selectedItem.supplierName}
                </p>
                <h2 id="modal-equip-title" className="font-display text-xl font-semibold text-[#133A27]">
                  {selectedItem.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                className="rounded-lg p-1.5 text-[#5E6D63] hover:bg-[#FAF8F4] hover:text-[#133A27] cursor-pointer"
                aria-label="Close equipment details"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-5 p-6">
              <EquipmentVisual item={selectedItem} className="aspect-[16/9] w-full rounded-lg border border-[#E5E1D8]" />

              <p className="text-sm leading-relaxed text-[#3E4C43]">{selectedItem.description}</p>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {selectedItem.keySpecs.map((spec) => (
                  <div key={spec.label} className="rounded-lg border border-[#E5E1D8] bg-[#FAF8F4] p-3">
                    <p className="text-[11px] text-[#6B7A70]">{spec.label}</p>
                    <p className="mt-1 text-xs font-semibold text-[#133A27]">{spec.value}</p>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 gap-3 border-y border-[#E5E1D8] py-4 text-xs text-[#4A5850] sm:grid-cols-3">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#15803D]" />
                  <span>{selectedItem.warrantyMonths}-month supplier warranty</span>
                </div>
                <div className="flex items-center gap-2">
                  <Truck className="h-4 w-4 text-[#9A6F07]" />
                  <span>{selectedItem.leadTimeDays}-day verified dispatch</span>
                </div>
                <div>
                  <span className="font-mono font-semibold text-[#133A27] tabular-nums">
                    {selectedItem.stockCount} units
                  </span>{" "}
                  ready at {selectedItem.supplierLocation}
                </div>
              </div>

              <div className="text-xs text-[#4A5850]">
                <span className="font-semibold text-[#133A27]">Ideal Applications: </span>
                {selectedItem.idealUseCases}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <div>
                  <p className="text-xs text-[#6B7A70]">Supplier Quote (Illustrative)</p>
                  <p className="font-mono text-2xl font-semibold text-[#133A27] tabular-nums">
                    {formatNaira(selectedItem.priceNgn)}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      const id = selectedItem.id;
                      setSelectedItem(null);
                      onSimulateEquipment(id);
                    }}
                    className="rounded-lg border border-[#D5CFC3] bg-white px-4 py-2.5 text-xs font-medium text-[#133A27] hover:border-[#133A27] cursor-pointer"
                  >
                    Simulate Financing
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const id = selectedItem.id;
                      setSelectedItem(null);
                      onSelectForApplication(id);
                    }}
                    className="rounded-lg bg-[#133A27] px-4 py-2.5 text-xs font-medium text-white hover:bg-[#1B4D35] cursor-pointer"
                  >
                    Apply With This Equipment
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
