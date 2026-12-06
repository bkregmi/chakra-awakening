import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, BookOpen, Compass, MessageCircle, Info } from "lucide-react";
import { CHAKRAS_DATA, Chakra } from "./types";
import ChakraMap from "./components/ChakraMap";
import ChakraDetails from "./components/ChakraDetails";
import ChakraSoundPlayer from "./components/ChakraSoundPlayer";
import PranayamaGuide from "./components/PranayamaGuide";
import SadhanaChat from "./components/SadhanaChat";
import ChakraMeditation from "./components/ChakraMeditation";
import PWAInstallButton from "./components/PWAInstallButton";
import OfflineIndicator from "./components/OfflineIndicator";

export default function App() {
  const [activeChakraId, setActiveChakraId] = useState<number>(1);
  const [activeTab, setActiveTab] = useState<"insights" | "meditation" | "pranayama" | "dialogue">("insights");

  // Get active chakra object
  const activeChakra = CHAKRAS_DATA.find((c) => c.id === activeChakraId) || CHAKRAS_DATA[0];

  const handleSelectChakra = (id: number) => {
    setActiveChakraId(id);
  };

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 flex flex-col font-sans selection:bg-stone-800 selection:text-white">
      {/* Background glow radiating from the selected chakra */}
      <div
        className="fixed inset-x-0 top-0 h-[500px] rounded-full filter blur-[150px] opacity-10 pointer-events-none transition-all duration-1000 ease-in-out"
        style={{
          backgroundColor: activeChakra.colorHex,
          transform: `translateY(-100px) scale(1.2)`,
        }}
      />

      {/* Primary Header */}
      <header className="relative z-10 border-b border-stone-900 bg-stone-950/80 backdrop-blur-md px-6 py-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-stone-900 border border-stone-800 flex items-center justify-center shadow-lg">
              <Sparkles className="w-5 h-5 text-amber-500 animate-pulse" />
            </div>
            <div className="flex flex-col text-left">
              <h1 className="font-sans font-bold text-lg leading-tight tracking-tight text-stone-100">
                Chakra Awakening Explorer
              </h1>
              <span className="text-[10px] font-mono text-stone-400 tracking-wider uppercase">
                Raja Yoga Wisdom of Swami Vivekananda
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <PWAInstallButton accentColor={activeChakra.colorHex} />

            <div className="flex items-center gap-4 bg-stone-900/60 border border-stone-800 px-4 py-2 rounded-xl backdrop-blur-sm">
              <div className="flex flex-col text-right">
                <span className="text-[9px] font-mono text-stone-500 uppercase tracking-widest">Active Sadhana Node</span>
                <span className={`font-sans font-bold text-xs tracking-wider uppercase ${activeChakra.textColor}`}>
                  {activeChakra.name} ({activeChakra.sanskritName})
                </span>
              </div>
              <div
                className="w-3.5 h-3.5 rounded-full shadow-inner animate-pulse transition-all duration-500"
                style={{
                  backgroundColor: activeChakra.colorHex,
                  boxShadow: `0 0 10px ${activeChakra.colorHex}`,
                }}
              />
            </div>
          </div>
        </div>
      </header>

      {/* Main App Workspace */}
      <main className="relative z-10 flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Subtle Body & Spine Map */}
        <section className="lg:col-span-4 flex flex-col h-full">
          <ChakraMap
            chakras={CHAKRAS_DATA}
            activeChakraId={activeChakraId}
            onSelectChakra={handleSelectChakra}
          />
        </section>

        {/* Right Column: Interactive Explorer Panels */}
        <section className="lg:col-span-8 flex flex-col space-y-6 h-full">
          {/* Tab Selection Row */}
          <div className="flex bg-stone-900/50 p-1.5 rounded-2xl border border-stone-800 backdrop-blur-md overflow-x-auto scrollbar-none">
            <button
              id="tab-insights"
              onClick={() => setActiveTab("insights")}
              className={`flex-1 min-w-[110px] py-3 px-4 rounded-xl font-sans font-medium text-xs flex items-center justify-center gap-2 transition-all cursor-pointer ${
                activeTab === "insights"
                  ? `bg-stone-950 text-stone-100 border border-stone-800/80 shadow-md`
                  : `text-stone-400 hover:text-stone-200`
              }`}
              style={
                activeTab === "insights"
                  ? { borderBottom: `2px solid ${activeChakra.colorHex}` }
                  : {}
              }
            >
              <BookOpen className="w-4 h-4" />
              <span>Yoga Insights</span>
            </button>

            <button
              id="tab-meditation"
              onClick={() => setActiveTab("meditation")}
              className={`flex-1 min-w-[110px] py-3 px-4 rounded-xl font-sans font-medium text-xs flex items-center justify-center gap-2 transition-all cursor-pointer ${
                activeTab === "meditation"
                  ? `bg-stone-950 text-stone-100 border border-stone-800/80 shadow-md`
                  : `text-stone-400 hover:text-stone-200`
              }`}
              style={
                activeTab === "meditation"
                  ? { borderBottom: `2px solid ${activeChakra.colorHex}` }
                  : {}
              }
            >
              <Sparkles className="w-4 h-4 text-amber-500 animate-pulse" />
              <span>Chakra Meditation</span>
            </button>

            <button
              id="tab-pranayama"
              onClick={() => setActiveTab("pranayama")}
              className={`flex-1 min-w-[110px] py-3 px-4 rounded-xl font-sans font-medium text-xs flex items-center justify-center gap-2 transition-all cursor-pointer ${
                activeTab === "pranayama"
                  ? `bg-stone-950 text-stone-100 border border-stone-800/80 shadow-md`
                  : `text-stone-400 hover:text-stone-200`
              }`}
              style={
                activeTab === "pranayama"
                  ? { borderBottom: `2px solid ${activeChakra.colorHex}` }
                  : {}
              }
            >
              <Compass className="w-4 h-4" />
              <span>Pranayama</span>
            </button>

            <button
              id="tab-dialogue"
              onClick={() => setActiveTab("dialogue")}
              className={`flex-1 min-w-[110px] py-3 px-4 rounded-xl font-sans font-medium text-xs flex items-center justify-center gap-2 transition-all cursor-pointer ${
                activeTab === "dialogue"
                  ? `bg-stone-950 text-stone-100 border border-stone-800/80 shadow-md`
                  : `text-stone-400 hover:text-stone-200`
              }`}
              style={
                activeTab === "dialogue"
                  ? { borderBottom: `2px solid ${activeChakra.colorHex}` }
                  : {}
              }
            >
              <MessageCircle className="w-4 h-4" />
              <span>Ask Guru</span>
            </button>
          </div>

          {/* Active Content Window */}
          <div className="flex-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="space-y-6"
              >
                {activeTab === "insights" && (
                  <div className="space-y-6">
                    <ChakraDetails activeChakra={activeChakra} />
                    <ChakraSoundPlayer activeChakra={activeChakra} />
                  </div>
                )}

                {activeTab === "meditation" && (
                  <div className="space-y-6">
                    <ChakraMeditation
                      chakras={CHAKRAS_DATA}
                      activeChakraId={activeChakraId}
                      onSelectChakra={handleSelectChakra}
                    />
                  </div>
                )}

                {activeTab === "pranayama" && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch font-sans">
                    <PranayamaGuide activeChakra={activeChakra} />
                    <div className="flex flex-col gap-6 justify-between">
                      <ChakraSoundPlayer activeChakra={activeChakra} />
                      
                      {/* Supplemental Instruction panel */}
                      <div className="bg-stone-900/40 border border-stone-800 rounded-2xl p-5 text-left flex flex-col justify-center">
                        <div className="flex items-center gap-2 mb-3">
                          <Info className={`w-4 h-4 ${activeChakra.textColor}`} />
                          <h5 className="font-sans font-semibold text-stone-200 text-xs uppercase tracking-wider">
                            Nerve Purification (Nadi Shuddhi)
                          </h5>
                        </div>
                        <p className="text-[11px] text-stone-400 leading-relaxed font-sans mb-3">
                          Vivekananda explains that the nervous system is a net of currents. If these channels (nadis) are blocked with waste or mental impurities, the Prana cannot travel smoothly, resulting in physical and mental agitation. 
                        </p>
                        <p className="text-[11px] text-stone-400 leading-relaxed font-sans">
                          Practicing box breathing alongside the exact solfeggio tone activates a harmonic resonance inside the spine, easing the mental currents and preparing the mind for deep dhyana (meditation).
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === "dialogue" && (
                  <div className="space-y-6">
                    <SadhanaChat activeChakra={activeChakra} />
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </section>
      </main>

      {/* Absolute Bottom Footer */}
      <footer className="relative z-10 border-t border-stone-900 bg-stone-950 py-6 px-6 mt-12 text-center text-[11px] text-stone-500 font-sans tracking-wide">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <p>
            &ldquo;Each soul is potentially divine. The goal is to manifest this divinity within by controlling nature, external and internal.&rdquo; — Swami Vivekananda
          </p>
          <p className="font-mono text-[10px] text-stone-600">
            Solfeggio Resonance Engine · Web Audio API · Gemini 3.5
          </p>
        </div>
      </footer>

      <OfflineIndicator />
    </div>
  );
}
