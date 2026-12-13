import React, { useState, useEffect, useRef, useMemo } from "react";
import { Search, X, Info, Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { shadeService, Shade } from "../services/shadeService";
import { useDebounce } from "../hooks/useDebounce";
import type { NilayaArcPalette, NilayaArcShade } from "../data/nilayaArcShades";

export const DEFAULT_WHITES: Record<
  string,
  { name: string; code: string; hex: string }
> = {
  "Asian Paints": { name: "White", code: "", hex: "#FFFFFF" },
  "Berger Paints": { name: "White", code: "", hex: "#FFFFFF" },
  "MRF Paints": { name: "White", code: "", hex: "#FFFFFF" },
  "MRF Vapocure": { name: "White", code: "", hex: "#FFFFFF" },
  default: { name: "White", code: "", hex: "#FFFFFF" },
};

export const InlineShadePicker = ({
  brand,
  onSelect,
  currentShade,
}: {
  brand: string;
  onSelect: (shade: Shade) => void;
  currentShade?: Shade | null;
}) => {
  const [isSearching, setIsSearching] = useState(false);
  const [search, setSearch] = useState("");
  const [results, setResults] = useState<Shade[]>([]);
  const [loading, setLoading] = useState(false);
  const debounced = useDebounce(search, 300);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const click = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node))
        setIsSearching(false);
    };
    document.addEventListener("mousedown", click);
    return () => document.removeEventListener("mousedown", click);
  }, []);

  useEffect(() => {
    if (debounced.length < 1) {
      setResults([]);
      return;
    }
    setLoading(true);
    shadeService
      .getShades({ brand, search: debounced, limit: 5 })
      .then((res) => setResults(res.shades))
      .finally(() => setLoading(false));
  }, [debounced, brand]);

  return (
    <div ref={ref} className="relative w-full flex flex-col gap-2 sm:gap-2.5">
      {/* Selected Shade Display */}
      <div className="flex items-center justify-between gap-2 w-full bg-zinc-50/50 p-2 sm:p-2.5 rounded-lg border border-zinc-100 mb-1">
        <span className="text-[10px] sm:text-xs text-zinc-600 font-bold uppercase tracking-wider shrink-0 mt-0.5">
          Shade:
        </span>
        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 min-w-0 flex-1">
          <span className="text-xs sm:text-sm font-bold text-ivory break-words leading-tight">
            {currentShade?.name || "White"}
          </span>
          {currentShade?.shadeCode && (
            <span className="text-[10px] sm:text-xs text-gold font-bold font-mono shrink-0">
              {currentShade.shadeCode}
            </span>
          )}
          {currentShade && currentShade.shadeCode && (
            <Link
              to={shadeService.getShadeUrl(currentShade)}
              className="text-[9.5px] text-gold hover:underline flex items-center gap-0.5 ml-1 select-none font-semibold shrink-0"
              title="View full shade details"
            >
              (View Details)
            </Link>
          )}
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <div
            className="w-6 h-6 sm:w-7 sm:h-7 rounded-md border border-black/20 shadow-sm"
            style={{ backgroundColor: currentShade?.hex || "#FFFFFF" }}
          />
          {currentShade?.shadeCode && (
            <button
              onClick={() => {
                const def = DEFAULT_WHITES[brand] || DEFAULT_WHITES.default;
                onSelect({
                  id: `default-${brand}-${def.code}`,
                  name: def.name,
                  shadeCode: def.code,
                  hex: def.hex,
                  brand: brand,
                  family: "whites",
                } as Shade);
              }}
              className="p-1 text-zinc-600 hover:text-red-500 hover:bg-red-50 rounded transition-colors"
              title="Reset to default white"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      <div className="relative w-full">
        {isSearching ? (
          <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-zinc-100 border border-zinc-300 w-full shadow-inner animate-in fade-in zoom-in-[0.99] duration-300">
            <Search className="w-3.5 h-3.5 text-zinc-600 shrink-0" />
            <input
              autoFocus
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Name / Code"
              className="bg-transparent border-none outline-none text-xs text-zinc-900 placeholder:text-zinc-600 w-full font-medium"
            />
            {loading ? (
              <div className="w-3.5 h-3.5 border-2 border-gold border-t-transparent rounded-full animate-spin shrink-0" />
            ) : (
              <X
                className="w-3.5 h-3.5 text-zinc-600 cursor-pointer hover:text-zinc-700 shrink-0"
                onClick={() => setIsSearching(false)}
              />
            )}
          </div>
        ) : (
          <button
            onClick={() => setIsSearching(true)}
            className="flex items-center gap-2 px-3 py-2 rounded-lg bg-zinc-50/80 border border-zinc-200 shadow-[inset_0_1px_2px_rgba(0,0,0,0.02)] hover:border-gold/30 hover:bg-zinc-50 transition-all group w-full justify-between cursor-text"
          >
            <div className="flex items-center gap-2 overflow-hidden flex-1 text-left">
              <Search className="w-3.5 h-3.5 text-zinc-600 group-hover:text-gold/70 shrink-0 transition-colors" />
              <p className="text-[10px] sm:text-xs text-zinc-600 font-medium whitespace-nowrap truncate tracking-tight">
                Search name or code...
              </p>
            </div>
          </button>
        )}
      </div>

      <AnimatePresence>
        {isSearching &&
          (results.length > 0 || (search.length > 0 && !loading)) && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -5 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -5 }}
              className="absolute top-full left-0 sm:left-1/2 sm:-translate-x-1/2 w-[calc(100%+16px)] -ml-2 sm:ml-0 sm:w-[280px] mt-1 bg-[#ffffff]/95 border border-zinc-200 rounded-lg shadow-2xl z-[100] overflow-hidden backdrop-blur-md"
            >
              {results.length > 0 ? (
                <div className="p-1 max-h-[220px] overflow-y-auto custom-scrollbar">
                  {results.map((shade) => (
                    <div
                      key={shade.id}
                      className="w-full flex items-center gap-1.5 px-1 py-0.5"
                    >
                      <button
                        onClick={() => {
                          onSelect(shade);
                          setIsSearching(false);
                          setSearch("");
                        }}
                        className="flex-1 flex items-center gap-3 p-1.5 rounded hover:bg-black/5 transition-colors text-left group min-w-0"
                      >
                        <div
                          className="w-6 h-6 sm:w-8 sm:h-8 rounded border border-zinc-200 shadow-sm shrink-0"
                          style={{ backgroundColor: shade.hex }}
                        />
                        <div className="min-w-0 flex-1">
                          <p className="text-[10px] sm:text-xs font-medium text-zinc-900 group-hover:text-gold truncate">
                            {shade.name}
                          </p>
                          <p className="text-[8px] sm:text-[10px] text-gold font-bold font-mono">
                            {shade.shadeCode}
                          </p>
                        </div>
                      </button>
                      <Link
                        to={shadeService.getShadeUrl(shade)}
                        onClick={(e) => e.stopPropagation()}
                        className="p-2 text-zinc-400 hover:text-gold transition-colors shrink-0"
                        title="View Color Details & Buy Options"
                      >
                        <Info className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-4 text-center">
                  <p className="text-[10px] text-gold uppercase tracking-widest font-bold">
                    No Match
                  </p>
                </div>
              )}
            </motion.div>
          )}
      </AnimatePresence>
    </div>
  );
};

export const RalShadePicker = ({
  onSelect,
  currentShade,
}: {
  onSelect: (shade: Shade) => void;
  currentShade?: Shade | null;
}) => {
  const [ralQuery, setRalQuery] = useState("");
  const [results, setResults] = useState<Shade[]>([]);
  const [loading, setLoading] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const debounced = useDebounce(ralQuery, 200);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const q = debounced.trim();
    if (!q) {
      setResults([]);
      return;
    }
    setLoading(true);
    shadeService
      .getShades({ brand: "ral", search: q, limit: 8 })
      .then((res) => setResults(res.shades))
      .finally(() => setLoading(false));
  }, [debounced]);

  const formatRalCode = (code: string) => {
    const trimmed = code.trim();
    return /^ral\b/i.test(trimmed) ? trimmed.toUpperCase() : `RAL ${trimmed.toUpperCase()}`;
  };

  const selectOfficialRalShade = (shade: Shade) => {
    const formattedCode = formatRalCode(shade.shadeCode);
    onSelect({
      ...shade,
      shadeCode: formattedCode,
    });
    setRalQuery("");
    setShowDropdown(false);
  };

  const handleApplyCustomRal = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const raw = ralQuery.trim();
    if (!raw) return;

    const cleanedCode = raw.replace(/^ral\s*/i, "").trim().toLowerCase();
    const res = await shadeService.getShades({ brand: "ral", search: cleanedCode, limit: 20 });
    const exactMatch = res.shades.find(
      (s) =>
        s.shadeCode.toLowerCase() === cleanedCode ||
        s.shadeCode.toLowerCase() === raw.toLowerCase() ||
        `ral ${s.shadeCode.toLowerCase()}` === raw.toLowerCase()
    );

    if (exactMatch) {
      selectOfficialRalShade(exactMatch);
      return;
    }

    const formattedCode = formatRalCode(raw);
    onSelect({
      id: `custom-ral-${formattedCode.replace(/\s+/g, "-").toLowerCase()}`,
      name: `Custom ${formattedCode}`,
      shadeCode: formattedCode,
      hex: "#6B7280",
      rgb: "107, 114, 128",
      brand: "RAL Classic",
      category: "RAL Shade",
      finish: "Industrial Epoxy",
      popular: false,
      family: "custom",
    });
    setRalQuery("");
    setShowDropdown(false);
  };

  return (
    <div ref={containerRef} className="relative mt-3 pt-3 border-t border-zinc-200/70">
      <div className="flex items-center justify-between gap-2 mb-2">
        <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-600">
          Or Enter / Search RAL Shade Code
        </span>
        {currentShade?.shadeCode?.startsWith("RAL") && (
          <span className="text-[10px] font-mono font-bold text-gold bg-gold/10 px-2 py-0.5 rounded-full">
            {currentShade.name} ({currentShade.shadeCode})
          </span>
        )}
      </div>

      <form onSubmit={handleApplyCustomRal} className="flex items-center gap-2">
        <div className="relative flex-1">
          <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={ralQuery}
            onFocus={() => setShowDropdown(true)}
            onChange={(e) => {
              setRalQuery(e.target.value);
              setShowDropdown(true);
            }}
            placeholder="e.g. RAL 7035, 9005, Light Grey..."
            className="w-full bg-white border border-zinc-200 rounded-lg py-2 pl-8 pr-7 text-xs text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/30"
          />
          {ralQuery && (
            <button
              type="button"
              onClick={() => {
                setRalQuery("");
                setResults([]);
              }}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-700"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
        <button
          type="submit"
          disabled={!ralQuery.trim()}
          className="px-3 py-2 rounded-lg bg-zinc-900 text-white text-[10px] sm:text-xs font-bold uppercase tracking-wider hover:bg-zinc-800 transition-colors disabled:opacity-40 shrink-0"
        >
          Apply RAL
        </button>
      </form>

      <p className="text-[10px] text-zinc-500 mt-1.5">
        Pick from RAL Classic suggestions or apply any custom RAL shade code.
      </p>

      <AnimatePresence>
        {showDropdown && ralQuery.trim().length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            className="absolute left-0 right-0 mt-1.5 bg-white border border-zinc-200 rounded-xl shadow-xl z-[120] overflow-hidden"
          >
            {loading ? (
              <div className="p-3 text-center text-[11px] text-zinc-500">Searching RAL shades...</div>
            ) : results.length > 0 ? (
              <div className="max-h-48 overflow-y-auto custom-scrollbar divide-y divide-zinc-100">
                {results.map((shade) => (
                  <button
                    key={shade.id}
                    type="button"
                    onClick={() => selectOfficialRalShade(shade)}
                    className="w-full flex items-center gap-2.5 px-3 py-2 hover:bg-zinc-50 text-left transition-colors"
                  >
                    <span
                      className="w-6 h-6 rounded-md border border-zinc-300 shrink-0 shadow-xs"
                      style={{ backgroundColor: shade.hex }}
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold text-zinc-900 truncate">{shade.name}</p>
                      <p className="text-[10px] font-mono font-bold text-gold">RAL {shade.shadeCode}</p>
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              <button
                type="button"
                onClick={() => handleApplyCustomRal()}
                className="w-full px-3 py-2.5 text-left text-xs text-zinc-700 hover:bg-zinc-50 flex items-center justify-between"
              >
                <span>
                  Use custom RAL code: <strong className="text-zinc-900">{formatRalCode(ralQuery)}</strong>
                </span>
                <span className="text-[10px] font-bold text-gold uppercase">Apply</span>
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export const NilayaArcShadePicker = ({
  palette,
  currentShade,
  onSelect,
  compact = false,
}: {
  palette: NilayaArcPalette;
  currentShade?: Shade | any | null;
  onSelect: (shade: Shade) => void;
  compact?: boolean;
}) => {
  const [query, setQuery] = useState("");
  const [activeFamily, setActiveFamily] = useState<string>("All");

  const familyOrder = [
    "Whites & Off-Whites",
    "Creams & Beiges",
    "Yellows & Ochres",
    "Oranges & Terracottas",
    "Pinks & Reds",
    "Purples & Mauves",
    "Blues & Teals",
    "Greens & Olives",
    "Greys & Neutrals",
    "Browns & Earthy",
  ];

  const families = useMemo(() => {
    const counts = new Map<string, number>();
    for (const s of palette.shades) {
      counts.set(s.family, (counts.get(s.family) || 0) + 1);
    }
    const ordered = familyOrder
      .filter((f) => counts.has(f))
      .map((f) => ({ name: f, count: counts.get(f) || 0 }));
    for (const [f, count] of counts.entries()) {
      if (!familyOrder.includes(f)) ordered.push({ name: f, count });
    }
    return ordered;
  }, [palette.shades]);

  const filteredShades = useMemo(() => {
    const q = query.trim().toLowerCase();
    return palette.shades.filter((shade) => {
      if (activeFamily !== "All" && shade.family !== activeFamily) return false;
      if (!q) return true;
      return (
        shade.code.toLowerCase().includes(q) ||
        shade.name.toLowerCase().includes(q) ||
        shade.family.toLowerCase().includes(q)
      );
    });
  }, [palette.shades, query, activeFamily]);

  const handleSelect = (shade: NilayaArcShade) => {
    onSelect({
      id: `nilaya-arc-${shade.code.toLowerCase()}`,
      name: shade.name,
      shadeCode: shade.code,
      hex: shade.hex,
      brand: "Asian Paints",
      finish: `Nilaya Arc ${shade.finish}`,
      family: shade.family,
    } as Shade);
  };

  const isPearlescent = palette.finish === "Pearlescent";
  const exampleCode = isPearlescent ? "NP034" : "NM028";

  return (
    <div className="w-full flex flex-col gap-3">
      {/* Selected Shade Preview Bar */}
      <div className="flex items-center justify-between gap-3 bg-zinc-50 border border-zinc-200/90 rounded-xl p-2.5 sm:p-3">
        <div className="flex items-center gap-3 min-w-0">
          <div
            className="w-10 h-10 sm:w-11 sm:h-11 rounded-lg border border-black/15 shadow-xs shrink-0 relative overflow-hidden"
            style={{ backgroundColor: currentShade?.hex || palette.shades[0]?.hex || "#F0E7DE" }}
          >
            {isPearlescent && (
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(255,255,255,0.48) 0%, rgba(255,255,255,0) 55%, rgba(255,255,255,0.22) 100%)",
                }}
              />
            )}
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs sm:text-sm font-bold text-zinc-900 truncate">
                {currentShade?.name || palette.shades[0]?.name}
              </span>
              <span className="text-[10px] sm:text-xs font-mono font-bold text-gold bg-gold/10 border border-gold/25 px-1.5 py-0.5 rounded">
                {currentShade?.shadeCode || palette.shades[0]?.code}
              </span>
            </div>
            <p className="text-[10px] sm:text-[11px] text-zinc-500 mt-0.5 truncate">
              {palette.shortLabel} · {palette.shades.length} Official Tintable Shades ({palette.codeRange})
            </p>
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={`Search by code (e.g. ${exampleCode}) or shade name...`}
          className="w-full bg-white border border-zinc-200 rounded-lg py-2 pl-8 pr-8 text-xs text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/30"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label="Clear shade search"
            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-700"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Colour Family Filter Bar */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 custom-scrollbar">
        <button
          type="button"
          onClick={() => setActiveFamily("All")}
          className={`px-2.5 py-1 rounded-md text-[10px] font-semibold whitespace-nowrap border transition-colors shrink-0 ${
            activeFamily === "All"
              ? "bg-zinc-900 text-white border-zinc-900"
              : "bg-zinc-50 text-zinc-600 border-zinc-200 hover:border-zinc-300 hover:text-zinc-900"
          }`}
        >
          All ({palette.shades.length})
        </button>
        {families.map((fam) => (
          <button
            key={fam.name}
            type="button"
            onClick={() => setActiveFamily(fam.name)}
            className={`px-2.5 py-1 rounded-md text-[10px] font-semibold whitespace-nowrap border transition-colors shrink-0 ${
              activeFamily === fam.name
                ? "bg-zinc-900 text-white border-zinc-900"
                : "bg-zinc-50 text-zinc-600 border-zinc-200 hover:border-zinc-300 hover:text-zinc-900"
            }`}
          >
            {fam.name} ({fam.count})
          </button>
        ))}
      </div>

      {/* Scrollable Swatch Grid */}
      {filteredShades.length > 0 ? (
        <div
          className={`grid ${
            compact ? "grid-cols-2 sm:grid-cols-3 max-h-[210px]" : "grid-cols-3 sm:grid-cols-4 max-h-[280px]"
          } gap-2 overflow-y-auto pr-1 custom-scrollbar`}
        >
          {filteredShades.map((shade) => {
            const isSelected = currentShade?.shadeCode === shade.code;
            return (
              <button
                key={shade.code}
                type="button"
                onClick={() => handleSelect(shade)}
                title={`${shade.code} — ${shade.name}`}
                className={`group flex flex-col rounded-lg border overflow-hidden text-left transition-all ${
                  isSelected
                    ? "border-gold ring-2 ring-gold/30 bg-gold/5 shadow-xs"
                    : "border-zinc-200 bg-white hover:border-zinc-400"
                }`}
              >
                <div
                  className="w-full h-10 sm:h-11 relative border-b border-black/10"
                  style={{ backgroundColor: shade.hex }}
                >
                  {isPearlescent && (
                    <div
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        background:
                          "linear-gradient(135deg, rgba(255,255,255,0.42) 0%, rgba(255,255,255,0) 55%, rgba(255,255,255,0.18) 100%)",
                      }}
                    />
                  )}
                  {isSelected && (
                    <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-zinc-900/85 text-white flex items-center justify-center shadow-xs">
                      <Check className="w-2.5 h-2.5" />
                    </span>
                  )}
                </div>
                <div className="px-1.5 py-1.5">
                  <p className="text-[9.5px] font-mono font-bold text-gold leading-none">
                    {shade.code}
                  </p>
                  <p className="text-[10px] font-semibold text-zinc-800 truncate mt-0.5 leading-tight">
                    {shade.name}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      ) : (
        <div className="py-6 text-center bg-zinc-50 rounded-lg border border-dashed border-zinc-200">
          <p className="text-xs font-semibold text-zinc-600">No matching {palette.shortLabel} shades</p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setActiveFamily("All");
            }}
            className="mt-1.5 text-[11px] font-bold text-gold hover:underline"
          >
            Show all {palette.shades.length} shades
          </button>
        </div>
      )}

      <p className="text-[10px] text-zinc-500">
        Official Asian Paints {palette.shortLabel} shade palette ({palette.codeRange}) — freshly tinted to order before dispatch.
      </p>
    </div>
  );
};

