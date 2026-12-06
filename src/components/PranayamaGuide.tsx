import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Wind, Play, Pause, RotateCcw, AlertCircle, Volume2, VolumeX } from "lucide-react";
import { Chakra } from "../types";

interface PranayamaGuideProps {
  activeChakra: Chakra;
}

type BreathPhase = "inhale" | "hold" | "exhale";

interface RatioPreset {
  inhale: number;
  hold: number;
  exhale: number;
}

const PRESETS: RatioPreset[] = [
  { inhale: 4, hold: 16, exhale: 8 },
  { inhale: 6, hold: 24, exhale: 12 },
  { inhale: 8, hold: 32, exhale: 16 }
];

export default function PranayamaGuide({ activeChakra }: PranayamaGuideProps) {
  const [isActive, setIsActive] = useState(false);
  const [phase, setPhase] = useState<BreathPhase>("inhale");
  const [activePreset, setActivePreset] = useState<RatioPreset>(PRESETS[0]);
  const [timeLeft, setTimeLeft] = useState(PRESETS[0].inhale); // seconds left in current phase
  const [cyclesCompleted, setCyclesCompleted] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoiceName, setSelectedVoiceName] = useState<string>("");

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Load available voices
  useEffect(() => {
    if (typeof window !== "undefined" && window.speechSynthesis) {
      const loadVoices = () => {
        const availableVoices = window.speechSynthesis.getVoices();
        // Filter to English voices for clean articulation
        const enVoices = availableVoices.filter(v => v.lang.startsWith("en"));
        setVoices(enVoices);

        // Auto-select a sweet voice by default
        const sweetVoice = enVoices.find(v => 
          v.name.includes("Google US English") || 
          v.name.includes("Samantha") || 
          v.name.includes("Microsoft Zira") || 
          v.name.includes("Hazel") || 
          v.name.includes("Victoria") ||
          v.name.toLowerCase().includes("female") ||
          v.name.includes("Moira")
        ) || enVoices[0];

        if (sweetVoice) {
          setSelectedVoiceName(sweetVoice.name);
        }
      };

      loadVoices();
      if (window.speechSynthesis.onvoiceschanged !== undefined) {
        window.speechSynthesis.onvoiceschanged = loadVoices;
      }
    }
  }, []);

  // Restart when chakra changes or when reset button clicked
  const resetPractice = () => {
    setIsActive(false);
    setPhase("inhale");
    setTimeLeft(activePreset.inhale);
    setCyclesCompleted(0);
    if (timerRef.current) clearInterval(timerRef.current);
    try {
      window.speechSynthesis.cancel();
    } catch (_) {}
  };

  const togglePractice = () => {
    setIsActive(!isActive);
  };

  // Handle phase preset adjustment
  const handlePresetChange = (preset: RatioPreset) => {
    setActivePreset(preset);
    setIsActive(false);
    setPhase("inhale");
    setTimeLeft(preset.inhale);
    setCyclesCompleted(0);
    if (timerRef.current) clearInterval(timerRef.current);
    try {
      window.speechSynthesis.cancel();
    } catch (_) {}
  };

  // Speaks the name of the active phase in a beautiful, calm, sweet synthetic voice
  const speakPhase = (currentPhase: BreathPhase) => {
    if (!soundEnabled) return;
    try {
      // Cancel active voice playbacks to ensure zero overlapping instructions
      window.speechSynthesis.cancel();
      
      let speechText = "";
      switch (currentPhase) {
        case "inhale":
          speechText = "Inhale";
          break;
        case "hold":
          speechText = "Hold";
          break;
        case "exhale":
          speechText = "Exhale";
          break;
      }

      if (speechText) {
        const utterance = new SpeechSynthesisUtterance(speechText);
        
        // Use custom selected voice
        const chosenVoice = voices.find(v => v.name === selectedVoiceName);
        if (chosenVoice) {
          utterance.voice = chosenVoice;
        }

        // Calibrate voice parameters to be soothing, slow, and soft
        utterance.rate = 0.72; // meditatively slow, relaxed, and deep
        utterance.pitch = 1.05; // sweet, positive, gentle inflection
        utterance.volume = 0.85; // non-intrusive volume
        window.speechSynthesis.speak(utterance);
      }
    } catch (err) {
      console.warn("Speech synthesis API failed or is not supported in this frame:", err);
    }
  };

  useEffect(() => {
    if (isActive) {
      // Announce the active phase immediately
      speakPhase(phase);

      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            // Transition to next phase of Nadi Shodhana (Inhale -> Hold -> Exhale)
            let nextPhase: BreathPhase = "inhale";
            let nextDuration = activePreset.inhale;

            if (phase === "inhale") {
              nextPhase = "hold";
              nextDuration = activePreset.hold;
            } else if (phase === "hold") {
              nextPhase = "exhale";
              nextDuration = activePreset.exhale;
            } else {
              nextPhase = "inhale";
              nextDuration = activePreset.inhale;
              setCyclesCompleted((c) => c + 1);
            }

            // Advancing the state will automatically trigger the synchronized effect re-run
            setPhase(nextPhase);
            return nextDuration;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
      try {
        window.speechSynthesis.cancel();
      } catch (_) {}
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      try {
        window.speechSynthesis.cancel();
      } catch (_) {}
    };
  }, [isActive, activePreset, soundEnabled, activeChakra, phase, selectedVoiceName, voices]);

  // Reset if active chakra changes, as different chakras might have different alignments
  useEffect(() => {
    resetPractice();
  }, [activeChakra]);

  // Phase instructions and Sanskrit equivalents for 1:4:2 Nadi Shodhana ratio
  const getPhaseInfo = () => {
    switch (phase) {
      case "inhale":
        return {
          title: "Inhale (Puraka)",
          description: `Pull the Prana in through the active nostril slowly and deeply for ${activePreset.inhale} seconds.`,
          scale: 1.4,
          glow: `0 0 40px ${activeChakra.colorHex}`,
        };
      case "hold":
        return {
          title: "Retain (Kumbhaka)",
          description: `Hold the breath for ${activePreset.hold} seconds, concentrating vital life force at the ${activeChakra.name}.`,
          scale: 1.4,
          glow: `0 0 60px ${activeChakra.colorHex}`,
        };
      case "exhale":
        return {
          title: "Exhale (Rechaka)",
          description: `Release the breath smoothly for ${activePreset.exhale} seconds, releasing all mental impurities.`,
          scale: 1.0,
          glow: `0 0 10px ${activeChakra.colorHex}`,
        };
    }
  };

  const phaseInfo = getPhaseInfo();

  return (
    <div id="pranayama-container" className="bg-stone-900/40 border border-stone-800 rounded-2xl p-6 backdrop-blur-sm flex flex-col justify-between h-full">
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Wind className={`w-5 h-5 ${activeChakra.textColor}`} />
            <h4 className="font-sans font-medium text-stone-200 text-sm">Pranayama: Nadi Shodhana</h4>
          </div>
          
          <div className="flex items-center gap-2">
            {/* Audio/Voice Toggle button */}
            <button
              id="pranayama-sound-toggle"
              onClick={() => {
                const updated = !soundEnabled;
                setSoundEnabled(updated);
                if (!updated) {
                  try {
                    window.speechSynthesis.cancel();
                  } catch (_) {}
                }
              }}
              className="p-1.5 rounded-lg bg-stone-950/60 hover:bg-stone-900 border border-stone-800 text-stone-400 hover:text-stone-200 transition-all cursor-pointer flex items-center gap-1.5"
              title={soundEnabled ? "Mute Meditative Voice Guidance" : "Unmute Meditative Voice Guidance"}
            >
              {soundEnabled ? (
                <>
                  <Volume2 className="w-3.5 h-3.5 text-amber-500" />
                  <span className="text-[9px] font-mono font-medium text-stone-300">Voice ON</span>
                </>
              ) : (
                <>
                  <VolumeX className="w-3.5 h-3.5 text-stone-500" />
                  <span className="text-[9px] font-mono font-medium text-stone-500">Muted</span>
                </>
              )}
            </button>

            <span className="font-mono text-[9px] text-stone-500 bg-stone-950 px-2 py-0.5 rounded border border-stone-800">
              Ratio 1:4:2
            </span>
          </div>
        </div>

        {/* Meditative Quote */}
        <p className="text-[11px] text-stone-400 font-sans leading-relaxed italic mb-5">
          &ldquo;Nadi Shodhana purifies the nerve currents. When the channels are clear, the Prana travels smoothly, awakening the dormant cosmic currents in the spine.&rdquo; <span className="text-stone-500 not-italic font-mono text-[10px]">— Swami Vivekananda</span>
        </p>
      </div>

      {/* Visual Breath Pacemaker */}
      <div className="flex flex-col items-center justify-center py-6 my-auto">
        <div className="relative w-40 h-40 flex items-center justify-center">
          {/* Outer Ring */}
          <div className="absolute inset-0 rounded-full border border-stone-800/60" />

          {/* Pacemaker Mandalic Circle */}
          <motion.div
            id="breathing-circle"
            className="absolute rounded-full border-2 flex items-center justify-center flex-col"
            style={{
              borderColor: activeChakra.colorHex,
              backgroundColor: `${activeChakra.colorHex}0c`,
              width: "120px",
              height: "120px",
            }}
            animate={{
              scale: isActive ? phaseInfo.scale : 1.0,
              boxShadow: isActive ? phaseInfo.glow : `0 0 15px ${activeChakra.colorHex}22`,
            }}
            transition={{
              duration: isActive 
                ? (phase === "inhale" ? activePreset.inhale : phase === "hold" ? activePreset.hold : activePreset.exhale) 
                : 4,
              ease: "easeInOut",
            }}
          >
            <div className="w-24 h-24 rounded-full flex flex-col items-center justify-center p-2 text-center">
              <span className="font-sans font-bold text-2xl text-stone-100 tabular-nums">
                {isActive ? timeLeft : activePreset.inhale}
              </span>
              <span className="text-[8px] font-mono text-stone-400 uppercase tracking-widest mt-0.5">
                {isActive ? phase : "ready"}
              </span>
            </div>
          </motion.div>

          {/* Dynamic Ripple Rings (only visible when inhaling/holding) */}
          {isActive && (phase === "inhale" || phase === "hold") && (
            <motion.div
              className="absolute rounded-full border pointer-events-none"
              style={{ borderColor: activeChakra.colorHex }}
              initial={{ width: "96px", height: "96px", opacity: 0.6 }}
              animate={{ width: "160px", height: "160px", opacity: 0 }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
            />
          )}
        </div>

        {/* Phase Info text */}
        <div className="text-center mt-6 h-14">
          <AnimatePresence mode="wait">
            <motion.div
              key={phaseInfo.title}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.2 }}
            >
              <h5 className={`font-sans font-semibold text-xs uppercase tracking-wider ${activeChakra.textColor}`}>
                {phaseInfo.title}
              </h5>
              <p className="text-[10px] text-stone-400 max-w-xs mx-auto mt-1 leading-normal">
                {phaseInfo.description}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Controls & Configuration */}
      <div className="mt-4 border-t border-stone-800/80 pt-4 flex flex-col gap-4">
        <div className="flex items-center justify-between gap-4">
          {/* Nadi Shodhana Ratio Presets */}
          <div className="flex flex-col gap-1.5 flex-1 text-left">
            <span className="text-[9px] font-mono text-stone-500 uppercase tracking-wider">Ratio Timing (Inhale:Hold:Exhale)</span>
            <div className="flex flex-wrap gap-1.5">
              {PRESETS.map((p, idx) => {
                const label = `${p.inhale}:${p.hold}:${p.exhale}`;
                const isSelected = activePreset.inhale === p.inhale;
                return (
                  <button
                    key={idx}
                    onClick={() => handlePresetChange(p)}
                    disabled={isActive}
                    className={`px-2.5 py-1 rounded-lg font-mono text-[10px] flex items-center justify-center gap-0.5 transition-all border cursor-pointer ${
                      isSelected
                        ? `bg-stone-100 text-stone-900 border-stone-100 font-bold`
                        : `bg-stone-950 text-stone-400 hover:text-stone-200 border-stone-800 disabled:opacity-50`
                    }`}
                  >
                    <span>{label}</span>
                    <span className="text-[8px] opacity-60">s</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Cycles Count */}
          <div className="text-right shrink-0">
            <span className="text-[9px] font-mono text-stone-500 uppercase tracking-wider block">Cycles Complete</span>
            <span className="font-sans font-bold text-stone-300 text-base tabular-nums">
              {cyclesCompleted}
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          <button
            id="pranayama-toggle-button"
            onClick={togglePractice}
            className="flex-1 py-2 rounded-xl font-sans font-semibold text-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-lg text-white"
            style={{
              backgroundColor: activeChakra.colorHex,
              boxShadow: isActive ? `0 0 15px ${activeChakra.colorHex}33` : "none",
            }}
          >
            {isActive ? (
              <>
                <Pause className="w-3.5 h-3.5 fill-current" />
                Pause Practice
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 fill-current" />
                Start Sadhana
              </>
            )}
          </button>
          
          <button
            id="pranayama-reset-button"
            onClick={resetPractice}
            className="p-2 bg-stone-950 hover:bg-stone-900 border border-stone-800 text-stone-400 hover:text-stone-200 rounded-xl transition-all cursor-pointer"
            title="Reset"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Voice Selection Dropdown */}
        {soundEnabled && voices.length > 0 && (
          <div className="flex flex-col gap-1 text-left">
            <span className="text-[9px] font-mono text-stone-500 uppercase tracking-wider">Voice Tone (Select sweetest voice)</span>
            <select
              value={selectedVoiceName}
              onChange={(e) => {
                setSelectedVoiceName(e.target.value);
                // Play a brief sample of the selected voice so they hear it instantly
                try {
                  window.speechSynthesis.cancel();
                  const sampleText = "Inhale";
                  const sampleUtterance = new SpeechSynthesisUtterance(sampleText);
                  const chosenVoice = voices.find(v => v.name === e.target.value);
                  if (chosenVoice) {
                    sampleUtterance.voice = chosenVoice;
                  }
                  sampleUtterance.rate = 0.72;
                  sampleUtterance.pitch = 1.05;
                  sampleUtterance.volume = 0.85;
                  window.speechSynthesis.speak(sampleUtterance);
                } catch (_) {}
              }}
              className="w-full bg-stone-950 border border-stone-800 rounded-lg px-2 py-1.5 text-[10px] text-stone-300 font-sans focus:outline-none focus:border-stone-700 cursor-pointer"
            >
              {voices.map((v) => (
                <option key={v.name} value={v.name}>
                  {v.name.replace("Microsoft", "").replace("Google", "").trim()}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Safety Warning */}
        <div className="flex items-start gap-1.5 bg-stone-950/40 p-2 rounded-lg border border-stone-900">
          <AlertCircle className="w-3.5 h-3.5 text-stone-500 shrink-0 mt-0.5" />
          <p className="text-[9px] text-stone-500 leading-normal">
            <strong>Precaution:</strong> Do not strain. The ratio 1:4:2 represents the standard scientific progression of Raja Yoga. Complete comfort and inner stillness must be preserved.
          </p>
        </div>
      </div>
    </div>
  );
}
