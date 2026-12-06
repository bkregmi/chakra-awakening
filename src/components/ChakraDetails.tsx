import { motion } from "motion/react";
import { Sparkles, Compass, MapPin, Eye, Quote, Layers, Hash, CheckCircle2, AlertCircle } from "lucide-react";
import { Chakra } from "../types";

interface ChakraDetailsProps {
  activeChakra: Chakra;
}

export default function ChakraDetails({ activeChakra }: ChakraDetailsProps) {
  return (
    <div id="chakra-details-container" className="space-y-6">
      {/* Visual Identity Hero Card */}
      <div className="relative bg-stone-900/40 border border-stone-800 rounded-2xl p-5 md:p-6 backdrop-blur-sm overflow-hidden">
        {/* Subtle background glow colored by active chakra */}
        <div
          className="absolute -right-24 -top-24 w-64 h-64 rounded-full filter blur-[120px] opacity-15 pointer-events-none transition-all duration-1000"
          style={{ backgroundColor: activeChakra.colorHex }}
        />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          {/* Custom Generated Ethereal Lotus Image Frame */}
          <div className="col-span-1 md:col-span-5 relative group flex justify-center">
            {/* Pulsing Colored Shadow Border */}
            <motion.div
              className="absolute -inset-1.5 rounded-2xl filter blur-md opacity-40 transition-opacity group-hover:opacity-60"
              style={{ backgroundColor: activeChakra.colorHex }}
              animate={{
                scale: [1, 1.03, 1],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
            {/* The Image */}
            <div className="relative w-full max-w-[220px] aspect-square rounded-2xl overflow-hidden border border-stone-800 bg-stone-950">
              <img
                src={activeChakra.imagePath}
                alt={`${activeChakra.name} Lotus Mandalic Energy Artwork`}
                className="w-full h-full object-cover transform scale-102 transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-transparent opacity-60" />
            </div>
          </div>

          {/* Core Traditional Identity Details */}
          <div className="col-span-1 md:col-span-7 flex flex-col justify-center text-left space-y-4">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <span className={`font-mono text-[10px] uppercase tracking-widest px-2 py-0.5 rounded border border-stone-800 bg-stone-950 ${activeChakra.textColor}`}>
                  Level {activeChakra.id}
                </span>
                <span className="font-mono text-[10px] text-stone-500 bg-stone-950 border border-stone-900 px-2 py-0.5 rounded">
                  {activeChakra.element}
                </span>
              </div>
              <div className="flex items-baseline gap-2.5">
                <h2 className="font-sans font-bold text-2xl text-stone-100 tracking-tight">
                  {activeChakra.name}
                </h2>
                <span className={`font-serif text-lg font-bold opacity-80 ${activeChakra.textColor}`}>
                  {activeChakra.sanskritName}
                </span>
              </div>
              <p className="font-sans text-xs font-medium text-stone-400">
                {activeChakra.englishName} · Seat of the {activeChakra.focusText.split(",")[0]}
              </p>
            </div>

            {/* Traditional metadata grid */}
            <div className="grid grid-cols-2 gap-3 pt-1">
              <div className="flex items-center gap-2 bg-stone-950/40 p-2 rounded-xl border border-stone-900/60">
                <MapPin className="w-3.5 h-3.5 text-stone-500 shrink-0" />
                <div className="flex flex-col">
                  <span className="text-[8px] font-mono text-stone-500 uppercase tracking-wider">Location</span>
                  <span className="text-[10px] font-sans text-stone-300 font-medium leading-snug truncate w-28" title={activeChakra.physicalLocation}>
                    {activeChakra.physicalLocation.split(",")[0]}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 bg-stone-950/40 p-2 rounded-xl border border-stone-900/60">
                <Layers className="w-3.5 h-3.5 text-stone-500 shrink-0" />
                <div className="flex flex-col">
                  <span className="text-[8px] font-mono text-stone-500 uppercase tracking-wider">Lotus Petals</span>
                  <span className="text-[10px] font-sans text-stone-300 font-medium leading-snug">
                    {activeChakra.petalCount} Petals
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 bg-stone-950/40 p-2 rounded-xl border border-stone-900/60">
                <Compass className="w-3.5 h-3.5 text-stone-500 shrink-0" />
                <div className="flex flex-col">
                  <span className="text-[8px] font-mono text-stone-500 uppercase tracking-wider">Geometry</span>
                  <span className="text-[10px] font-sans text-stone-300 font-medium leading-snug">
                    {activeChakra.geometrySymbol}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 bg-stone-950/40 p-2 rounded-xl border border-stone-900/60">
                <Hash className="w-3.5 h-3.5 text-stone-500 shrink-0" />
                <div className="flex flex-col">
                  <span className="text-[8px] font-mono text-stone-500 uppercase tracking-wider">Sound Frequency</span>
                  <span className="text-[10px] font-sans text-stone-300 font-medium leading-snug">
                    {activeChakra.seedMantra} · {activeChakra.frequency} Hz
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Balanced vs Unbalanced State Details */}
      <div className="bg-stone-900/40 border border-stone-800 rounded-2xl p-6 backdrop-blur-sm space-y-5 text-left">
        <div className="flex items-center gap-2 border-b border-stone-800/60 pb-3">
          <Sparkles className={`w-4.5 h-4.5 ${activeChakra.textColor}`} />
          <h3 className="font-sans font-semibold text-stone-200 text-sm uppercase tracking-wider">
            Sadhana Alignment & Psychological States
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Balanced State Column */}
          <div className="bg-emerald-950/10 border border-emerald-900/30 p-4 rounded-xl space-y-3">
            <h4 className="font-sans font-bold text-xs uppercase tracking-wider text-emerald-400 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              If Balanced, You Feel:
            </h4>
            <ul className="space-y-2">
              {activeChakra.balancedFeel.map((item, index) => (
                <li key={index} className="text-xs text-stone-300 flex items-start gap-2 leading-relaxed">
                  <span className="text-emerald-500 mt-0.5 font-bold">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Unbalanced State Column */}
          <div className="bg-rose-950/10 border border-rose-950/30 p-4 rounded-xl space-y-3">
            <h4 className="font-sans font-bold text-xs uppercase tracking-wider text-rose-400 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-rose-500" />
              If Unbalanced, You Feel:
            </h4>
            <ul className="space-y-2">
              {activeChakra.unbalancedFeel.map((item, index) => (
                <li key={index} className="text-xs text-stone-300 flex items-start gap-2 leading-relaxed">
                  <span className="text-rose-500 mt-0.5 font-bold">✗</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Swami Vivekananda Philosophy Section */}
      <div className="bg-stone-900/40 border border-stone-800 rounded-2xl p-6 backdrop-blur-sm space-y-5 text-left">
        <div className="flex items-center gap-2 border-b border-stone-800/60 pb-3">
          <Eye className={`w-4.5 h-4.5 ${activeChakra.textColor}`} />
          <h3 className="font-sans font-semibold text-stone-200 text-sm uppercase tracking-wider">
            Vivekananda&apos;s Yoga Philosophy
          </h3>
        </div>

        {/* Conceptual Overview */}
        <div className="space-y-2">
          <span className="text-[9px] font-mono text-stone-500 uppercase tracking-widest block">The Psychic Station</span>
          <p className="text-xs text-stone-300 leading-relaxed font-sans font-light">
            {activeChakra.vivekanandaPhilosophy.overview}
          </p>
        </div>

        {/* Featured Vivekananda Blockquote */}
        <div className="relative bg-stone-950/70 rounded-xl p-4 border-l-2 border-amber-600 border border-stone-850 pl-9">
          <Quote className="absolute left-3 top-3.5 w-4.5 h-4.5 text-amber-600/30 shrink-0" />
          <p className="text-xs text-stone-200 leading-relaxed font-serif italic">
            &ldquo;{activeChakra.vivekanandaPhilosophy.quotes[0]}&rdquo;
          </p>
          <span className="text-[9px] font-mono text-stone-500 block mt-2 tracking-wider">— Swami Vivekananda, Raja Yoga</span>
        </div>

        {/* Elaborate Teaching Text */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
          <div className="space-y-2">
            <span className="text-[9px] font-mono text-stone-500 uppercase tracking-widest block">Philosophical Significance</span>
            <p className="text-[11px] text-stone-400 leading-relaxed font-sans">
              {activeChakra.vivekanandaPhilosophy.teachingText}
            </p>
          </div>

          <div className="bg-stone-950/40 border border-stone-850/80 p-4 rounded-xl space-y-2.5">
            <span className="text-[9px] font-mono text-amber-500 uppercase tracking-widest block flex items-center gap-1.5">
              <Sparkles className="w-3 h-3 fill-current animate-pulse" />
              Sadhana: Awakening Practice
            </span>
            <p className="text-[11px] text-stone-400 leading-relaxed font-sans">
              {activeChakra.vivekanandaPhilosophy.practiceInstructions}
            </p>
          </div>
        </div>

        {/* Secondary Quotes Carousel/Block */}
        <div className="border-t border-stone-800/60 pt-4 mt-2">
          <span className="text-[9px] font-mono text-stone-500 uppercase tracking-widest block mb-2">Further Teachings</span>
          <ul className="space-y-3">
            {activeChakra.vivekanandaPhilosophy.quotes.slice(1).map((quote, qIdx) => (
              <li key={qIdx} className="text-[11px] text-stone-400 leading-relaxed font-sans list-none pl-4 relative">
                <span className="absolute left-0 top-1.5 w-1.5 h-1.5 rounded-full" style={{ backgroundColor: activeChakra.colorHex }} />
                &ldquo;{quote}&rdquo;
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
