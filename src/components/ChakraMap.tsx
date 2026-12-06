import { motion } from "motion/react";
import { Chakra } from "../types";

interface ChakraMapProps {
  chakras: Chakra[];
  activeChakraId: number;
  onSelectChakra: (id: number) => void;
}

export default function ChakraMap({ chakras, activeChakraId, onSelectChakra }: ChakraMapProps) {
  // We render the 7 chakras vertically from top (Sahasrara - 7) to bottom (Muladhara - 1)
  const sortedChakrasForMap = [...chakras].sort((a, b) => b.id - a.id);

  return (
    <div id="chakra-map-container" className="relative flex flex-col items-center justify-start bg-stone-950/60 border border-stone-800 rounded-2xl p-6 backdrop-blur-md h-full">
      <div className="text-center mb-6">
        <h3 className="font-sans font-medium text-stone-200 tracking-wider uppercase text-xs">The Subtle Body (Sukshma Sharira)</h3>
        <p className="text-[10px] font-mono text-stone-400 mt-1">Ida (Lunar) · Sushumna (Central) · Pingala (Solar)</p>
      </div>

      <div className="relative w-[310px] md:w-[320px] h-[520px] flex flex-col justify-between items-center py-4 select-none">
        {/* SVG background representing Ida, Pingala, and Sushumna channels */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 310 520">
          <defs>
            {/* Gradients */}
            <linearGradient id="sushumna-grad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#A78BFA" stopOpacity="0.9" />
              <stop offset="50%" stopColor="#34D399" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#F43F5E" stopOpacity="0.9" />
            </linearGradient>
            
            <linearGradient id="ida-grad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#67E8F9" stopOpacity="1.0" />
              <stop offset="50%" stopColor="#22D3EE" stopOpacity="1.0" />
              <stop offset="100%" stopColor="#06B6D4" stopOpacity="1.0" />
            </linearGradient>

            <linearGradient id="pingala-grad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FBBF24" stopOpacity="1.0" />
              <stop offset="50%" stopColor="#F59E0B" stopOpacity="1.0" />
              <stop offset="100%" stopColor="#F97316" stopOpacity="1.0" />
            </linearGradient>

            {/* Glow Filter */}
            <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="6" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
            
            <filter id="intense-glow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="12" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* Sushumna (Central Nadi) - Straight central spine line */}
          <line
            x1="155"
            y1="25"
            x2="155"
            y2="495"
            stroke="url(#sushumna-grad)"
            strokeWidth="3.5"
            strokeDasharray="2,2"
            opacity="0.75"
          />
          {/* Glowing central pulse path */}
          <line
            x1="155"
            y1="25"
            x2="155"
            y2="495"
            stroke="#FFFFFF"
            strokeWidth="1.5"
            opacity="0.4"
          />

          {/* Ida Nadi (Lunar Channel) Ambient Glow */}
          <path
            d="M 155,25 C 195,44 195,84 155,103 C 115,122 115,162 155,181 C 195,201 195,240 155,260 C 115,279 115,319 155,338 C 195,358 195,398 155,417 C 115,437 115,475 155,495"
            fill="none"
            stroke="url(#ida-grad)"
            strokeWidth="5"
            opacity="0.4"
            filter="url(#glow)"
          />
          {/* Ida Nadi Sharp Core Line */}
          <path
            d="M 155,25 C 195,44 195,84 155,103 C 115,122 115,162 155,181 C 195,201 195,240 155,260 C 115,279 115,319 155,338 C 195,358 195,398 155,417 C 115,437 115,475 155,495"
            fill="none"
            stroke="url(#ida-grad)"
            strokeWidth="2.5"
            opacity="0.95"
          />

          {/* Pingala Nadi (Solar Channel) Ambient Glow */}
          <path
            d="M 155,25 C 115,44 115,84 155,103 C 195,122 195,162 155,181 C 115,201 115,240 155,260 C 195,279 195,319 155,338 C 115,358 115,398 155,417 C 195,437 195,475 155,495"
            fill="none"
            stroke="url(#pingala-grad)"
            strokeWidth="5"
            opacity="0.4"
            filter="url(#glow)"
          />
          {/* Pingala Nadi Sharp Core Line */}
          <path
            d="M 155,25 C 115,44 115,84 155,103 C 195,122 195,162 155,181 C 115,201 115,240 155,260 C 195,279 195,319 155,338 C 115,358 115,398 155,417 C 195,437 195,475 155,495"
            fill="none"
            stroke="url(#pingala-grad)"
            strokeWidth="2.5"
            opacity="0.95"
          />
          
          {/* Active Ascending Kundalini Light Pulse */}
          <motion.circle
            r="4.5"
            fill="#FFF"
            filter="url(#glow)"
            animate={{
              cy: [495, 25],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            cx="155"
          />
        </svg>

        {/* Chakra Nodes Rendered on Top of Nadis */}
        {sortedChakrasForMap.map((chakra, index) => {
          const isActive = chakra.id === activeChakraId;
          
          return (
            <motion.button
              key={chakra.id}
              id={`chakra-node-${chakra.id}`}
              onClick={() => onSelectChakra(chakra.id)}
              className="relative z-10 flex items-center justify-center w-11 h-11 rounded-full cursor-pointer transition-all duration-300 focus:outline-none group"
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.95 }}
            >
              {/* Outer Pulsing Aura Ring */}
              <motion.div
                className="absolute inset-0 rounded-full"
                style={{
                  border: `2px solid ${chakra.colorHex}`,
                  boxShadow: isActive ? `0 0 15px ${chakra.colorHex}, inset 0 0 10px ${chakra.colorHex}` : "none",
                }}
                animate={{
                  scale: isActive ? [1, 1.25, 1] : [1, 1.05, 1],
                  opacity: isActive ? [0.8, 0.4, 0.8] : [0.4, 0.2, 0.4],
                }}
                transition={{
                  duration: isActive ? 2 : 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: index * 0.3,
                }}
              />

              {/* Inner Solid Orb */}
              <div
                className="absolute w-8 h-8 rounded-full flex items-center justify-center text-white transition-transform duration-300 group-hover:rotate-12"
                style={{
                  backgroundColor: isActive ? chakra.colorHex : "#1c1917",
                  border: `1.5px solid ${chakra.colorHex}`,
                  boxShadow: isActive ? `0 0 25px ${chakra.colorHex}` : "none",
                }}
              >
                {/* Seed Mantra text */}
                <span className="font-sans font-bold text-[10px] tracking-tighter select-none">
                  {chakra.seedMantra === "SILENT" ? "🕉️" : chakra.seedMantra}
                </span>
              </div>

              {/* Left-side Transliterated Sanskrit Label */}
              <div className="absolute right-14 pr-1.5 flex flex-col items-end w-24 pointer-events-none text-right transition-all duration-300">
                <span className={`text-[11px] font-sans font-bold tracking-wider uppercase transition-colors duration-300 ${
                  isActive ? chakra.textColor : "text-stone-300 group-hover:text-stone-100"
                }`}>
                  {chakra.name}
                </span>
                <span className="text-[9px] font-mono text-stone-500 leading-none mt-0.5">
                  {chakra.frequency} Hz
                </span>
              </div>
              
              {/* Right-side Devanagari Sanskrit & English Label */}
              <div className="absolute left-14 pl-1.5 flex flex-col items-start w-24 pointer-events-none text-left transition-all duration-300">
                <span className={`text-[11px] font-serif font-bold transition-colors duration-300 ${
                  isActive ? "text-stone-100 font-extrabold" : "text-stone-400 group-hover:text-stone-200"
                }`}>
                  {chakra.sanskritName}
                </span>
                <span className="text-[9px] font-mono text-stone-500 leading-none mt-0.5 truncate max-w-full">
                  {chakra.englishName.split(" ")[0]}
                </span>
              </div>
            </motion.button>
          );
        })}
      </div>

      <div className="mt-4 text-center">
        <span className="text-[10px] font-mono text-stone-500 block">
          * Click centers to focus awareness
        </span>
      </div>
    </div>
  );
}
