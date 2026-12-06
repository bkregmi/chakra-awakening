import { useEffect, useRef, useState } from "react";
import { Play, Pause, SkipForward, RotateCcw, Sparkles, ChevronRight } from "lucide-react";
import { Chakra } from "../types";
import { motion, AnimatePresence } from "motion/react";

interface ChakraMeditationProps {
  chakras: Chakra[];
  activeChakraId: number;
  onSelectChakra: (id: number) => void;
}

// Swami Vivekananda Dhyana and Element invocation scripts for the 7 Chakras
const MEDITATION_SCRIPTS: Record<number, { title: string; element: string; script: string; visualization: string }> = {
  1: {
    title: "Muladhara Dhyana",
    element: "Earth (Prithvi)",
    script: "Focus your entire mind at the base of your spine. Imagine a beautiful four-petaled, bright red lotus, with a glowing, brilliant golden triangle resting upon it. Let us invoke Mother Earth, the steady earth element. Within you is Dridhata, the divine firmness, and Sthirata, the unshakeable stability. Feel that you are absolutely unshakeable, rooted like the mighty Himalayas. Repeat to yourself: 'I am stable. I am firm. Nothing in this universe can move me. Mother Earth, establish these unshakeable qualities within me.' Feel your consciousness ground itself deep into this infinite, secure cosmic support. You are steady, you are fearless, you are completely safe.",
    visualization: "A four-petaled red lotus with a golden, glowing central triangle radiating stability."
  },
  2: {
    title: "Svadhisthana Amrita Dhyana",
    element: "Water (Apas)",
    script: "Ascend slowly to your lower abdomen, behind the generative organs. Visualize a beautiful, glowing six-petaled orange lotus, enclosing a shining, pure silver crescent moon. Let us invoke the water element, Apas. Let us awaken Saumyata, the divine gentleness, and Shuddhi, the absolute purity. Let this sacred water wash away all emotional impurities, old blockages, resentments, and hidden fears, leaving your consciousness perfectly clean. Repeat to yourself: 'I am pure, fluid, and filled with deep serenity. Let divine grace flow effortlessly through me.' Feel your vital energy purify and flow upwards like a peaceful, luminous stream.",
    visualization: "A six-petaled orange lotus cradling a glowing silver crescent moon amidst peaceful waves."
  },
  3: {
    title: "Manipura Tejas Dhyana",
    element: "Fire (Tejas)",
    script: "Bring your awareness further up, opposite the navel, to the solar plexus. Visualize a dynamic ten-petaled golden-yellow lotus, containing a burning, bright red inverted triangle of pure light. Let us invoke the element of fire, Tejas. Awaken Dridhasankalpa, the unyielding resolve, and Virya, the intense spiritual courage. Feel the burning fire of determination consuming all weakness, doubt, and lethargy. Repeat to yourself: 'I am powerful, resolute, and filled with divine energy. My willpower is invincible.' Feel this sacred flame converting your physical vitality into pure spiritual power.",
    visualization: "A ten-petaled golden-yellow lotus with a blazing, warm red inverted triangle."
  },
  4: {
    title: "Anahata Radha Krishna Rupa Dhyana",
    element: "Air (Vayu)",
    script: "Bring your mind to the center of your chest, inside the sacred, luminous cave of your heart, the Anahata chakra. Here, we invoke the ultimate devotion—pure, unconditional love for Lord Krishna and Radha Rani. Visualize the entire, sacred land of Vrindavan blooming beautifully within your heart. See the sparkling, dark blue waters of the beautiful Yamuna river flowing gently. See the lush, emerald-green forest, filled with plants heavy with fragrant flowers and ripe fruits. Everything in nature has come to a standstill. Underneath the divine, blossoming Kadamba tree, see Lord Krishna standing gracefully alongside Sri Radha Rani, playing His divine flute. The celestial melody of the flute vibrates through the air. Every single plant, the humming bees, and the grazing cows are completely mesmerized, frozen in silent ecstasy. Some are gazing directly into the eyes of the divine couple; some are sitting silently, internalizing their beauty; others have completely lost their minds in sheer spiritual bliss, not knowing what to do. It is the most beautiful scene in existence, and no one ever wants to leave. Realize this eternal Vrindavan inside you. You are completely oblivious to your physical body, your mind, your intellect, and your senses. You are entirely soaked, immersed, and dissolved in the infinite beauty and boundless love of Radha and Krishna.",
    visualization: "A glorious twelve-petaled heart lotus containing Sri Radha-Krishna standing under the Kadamba tree by the Yamuna."
  },
  5: {
    title: "Vishuddha Akasha Dhyana",
    element: "Space / Ether (Akasha)",
    script: "Focus now at the hollow of your throat. Imagine a beautiful, spacious sixteen-petaled turquoise-blue lotus, enclosing a pure white circle with a silver inverted triangle inside. Let us invoke the element of space, Akasha. Awake Akashatva, the infinite spaciousness, and Satya, the uncompromising truth. Feel your mind expanding into this vast, unattached, and boundless cosmic sky, dissolving all duality, limitation, and stress. Repeat to yourself: 'My mind is as vast as space. I speak only truth, and I rest in absolute divine silence.' Experience complete, spacious freedom.",
    visualization: "A sixteen-petaled sky-blue lotus enclosing a luminous white circle."
  },
  6: {
    title: "Ajna Pratibha Dhyana",
    element: "Mind (Manas)",
    script: "Direct your internal gaze to the sacred space between your eyebrows. Visualize a deep indigo lotus with only two petals, holding a shining white inverted triangle enclosing a radiant third eye. Let us invoke the mind element, Manas. Awaken Pratibha, the supreme intuitive wisdom, and Ekagrata, the razor-sharp, single-pointed concentration. Dissolve all mental chatter and illusion. Repeat to yourself: 'My inner eye is open. I see things as they truly are. I transcend all dualities.' Direct your vision inwards, and see the supreme, eternal unity of life.",
    visualization: "A two-petaled royal indigo lotus with a brilliant white third eye illuminating the dark."
  },
  7: {
    title: "Sahasrara Samadhi Dhyana",
    element: "Cosmic Consciousness (Atman)",
    script: "Finally, float your entire awareness slightly above the crown of your head. Visualize a majestic, infinite thousand-petaled violet and pure white lotus, blooming in a field of blinding, divine, golden light. Let us invoke the ultimate Spirit, the birthless, deathless Atman. In this supreme state of Samadhi, experience Mukti, absolute liberation, and Satchidananda: existence absolute, knowledge absolute, bliss absolute. Repeat to yourself: 'I am not this body, nor this mind, nor this ego. I am the eternal, free, and blissful Spirit.' Merge like a bubble into this infinite ocean of peace and silence.",
    visualization: "An infinite thousand-petaled violet and white lotus opening to the blinding light of the Cosmos."
  }
};

// Spoken ascension instructions between neighboring chakras to ensure absolute flow
const TRANSITION_SCRIPTS: Record<number, string> = {
  1: "Deeply ground yourself in this earth stability. Now, let us draw our awareness slowly and gradually upwards along the spine, ascending into the fluid, pure water element of the second center, Svadhisthana.",
  2: "Feel the purifying flow of the sacred waters. Now, let us gently ascend further up along the column of light, carrying our focus to the solar plexus, the fiery power center of Manipura.",
  3: "Feel the warmth of inner willpower radiating from your navel. Let us elevate this energy slowly and gradually, entering the sacred cave of the heart, the expansive air element of Anahata.",
  4: "Breathe in the infinite, selfless love of the heart. Now, let us draw this pure consciousness slowly upwards, resting our awareness in the hollow of the throat, the boundless space of Vishuddha.",
  5: "Dissolve into this boundless inner sky. Now, let us lift our focus gradually to the space between the eyebrows, centering our entire mind at the sacred third eye of Ajna.",
  6: "Behold the single beam of pure, intuitive light. Finally, let us ascend beyond all form and mind, floating our awareness to the crown of the head, opening into the infinite light of Sahasrara."
};

const SCRIPT_DURATIONS: Record<number, number> = {
  1: 45, // Muladhara dhyana speaking duration
  2: 40, // Svadhisthana
  3: 45, // Manipura
  4: 110, // Anahata (deep Radha Krishna dhyana)
  5: 40, // Vishuddha
  6: 40, // Ajna
  7: 40  // Sahasrara
};

type MeditationSubPhase = "script" | "resonance" | "transition";

export default function ChakraMeditation({ chakras, activeChakraId, onSelectChakra }: ChakraMeditationProps) {
  const [isActive, setIsActive] = useState(false);
  const activeStep = activeChakraId - 1; // 0 to 6 index
  const [subPhase, setSubPhase] = useState<MeditationSubPhase>("script");
  
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [resonanceDuration, setResonanceDuration] = useState<number>(30); // sound bath duration
  const [timeLeft, setTimeLeft] = useState<number>(SCRIPT_DURATIONS[1]); // Active countdown timer
  
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoiceName, setSelectedVoiceName] = useState<string>("");
  const [autoAdvance, setAutoAdvance] = useState(true);

  const currentUtteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const isSpeakingRef = useRef(false);

  // Keep isSpeakingRef in sync with state
  useEffect(() => {
    isSpeakingRef.current = isSpeaking;
  }, [isSpeaking]);

  const activeChakra = chakras.find((c) => c.id === activeChakraId) || chakras[0];
  const activeScript = MEDITATION_SCRIPTS[activeChakra.id];

  // Synchronize timers and reset subphase whenever activeChakraId updates from parent or side bar
  useEffect(() => {
    setSubPhase("script");
    setTimeLeft(SCRIPT_DURATIONS[activeChakraId] || SCRIPT_DURATIONS[1]);
  }, [activeChakraId]);

  // Load available voices
  useEffect(() => {
    if (typeof window !== "undefined" && window.speechSynthesis) {
      const loadVoices = () => {
        const availableVoices = window.speechSynthesis.getVoices();
        const enVoices = availableVoices.filter(v => v.lang.startsWith("en"));
        setVoices(enVoices);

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

  // Speaks the primary guided meditation script
  const speakMeditation = (stepIndex: number) => {
    if (!soundEnabled) return;
    try {
      window.speechSynthesis.cancel();
      setIsSpeaking(true);

      const scriptData = MEDITATION_SCRIPTS[stepIndex + 1];
      const utterance = new SpeechSynthesisUtterance(scriptData.script);
      currentUtteranceRef.current = utterance;

      const chosenVoice = voices.find(v => v.name === selectedVoiceName);
      if (chosenVoice) {
        utterance.voice = chosenVoice;
      }

      // Meditatively slow, sweet, and calm rate
      utterance.rate = 0.68; 
      utterance.pitch = 1.05;
      utterance.volume = 0.95;

      utterance.onstart = () => {
        setIsSpeaking(true);
      };

      utterance.onend = () => {
        setIsSpeaking(false);
      };

      utterance.onerror = () => {
        setIsSpeaking(false);
      };

      window.speechSynthesis.speak(utterance);
    } catch (err) {
      console.error("Meditation speech synthesis failed:", err);
      setIsSpeaking(false);
    }
  };

  // Speaks the spoken ascension transition instruction
  const speakTransition = (stepIndex: number) => {
    if (!soundEnabled) return;
    try {
      window.speechSynthesis.cancel();
      setIsSpeaking(true);

      const transitionText = TRANSITION_SCRIPTS[stepIndex + 1];
      const utterance = new SpeechSynthesisUtterance(transitionText);
      currentUtteranceRef.current = utterance;

      const chosenVoice = voices.find(v => v.name === selectedVoiceName);
      if (chosenVoice) {
        utterance.voice = chosenVoice;
      }

      // Very slow, soft, gradual transition voice
      utterance.rate = 0.65; 
      utterance.pitch = 1.08;
      utterance.volume = 0.95;

      utterance.onstart = () => {
        setIsSpeaking(true);
      };

      utterance.onend = () => {
        setIsSpeaking(false);
      };

      utterance.onerror = () => {
        setIsSpeaking(false);
      };

      window.speechSynthesis.speak(utterance);
    } catch (err) {
      console.error("Transition speech synthesis failed:", err);
      setIsSpeaking(false);
    }
  };

  // Speaks the completion message beautifully
  const announceCompletion = () => {
    if (!soundEnabled) return;
    try {
      window.speechSynthesis.cancel();
      const endText = "Hari Om Tat Sat. Your beautiful Chakra Meditation is complete. Carry this feeling of absolute balance, strength, and infinite peace with you throughout your day. Namaste.";
      const utterance = new SpeechSynthesisUtterance(endText);
      const chosenVoice = voices.find(v => v.name === selectedVoiceName);
      if (chosenVoice) {
        utterance.voice = chosenVoice;
      }
      utterance.rate = 0.68;
      utterance.pitch = 1.05;
      utterance.volume = 0.95;
      window.speechSynthesis.speak(utterance);
    } catch (_) {}
  };

  // Handle speech initiation on activeStep/subPhase change
  useEffect(() => {
    if (isActive) {
      if (subPhase === "script") {
        speakMeditation(activeStep);
      } else if (subPhase === "transition") {
        speakTransition(activeStep);
      } else if (subPhase === "resonance") {
        // Stop any remaining speech during silent resonance bath
        try {
          window.speechSynthesis.cancel();
        } catch (_) {}
      }
    } else {
      try {
        window.speechSynthesis.cancel();
      } catch (_) {}
      setIsSpeaking(false);
    }
  }, [isActive, activeStep, subPhase]);

  // Robust State Machine managing automatic meditation progress
  const handleSubPhaseCompletion = () => {
    if (subPhase === "script") {
      // Dhyana script complete -> Enter silent Solfeggio sound bath
      setSubPhase("resonance");
      setTimeLeft(resonanceDuration);
    } else if (subPhase === "resonance") {
      // Sound bath complete -> Ascend to next center or finish
      if (activeStep < 6) {
        if (autoAdvance) {
          setSubPhase("transition");
          setTimeLeft(15); // 15 seconds ascension voice guide
        } else {
          setIsActive(false);
        }
      } else {
        // Ultimate Crown Chakra (Sahasrara) completed!
        setIsActive(false);
        setSubPhase("script");
        onSelectChakra(1);
        setTimeLeft(SCRIPT_DURATIONS[1]);
        announceCompletion();
      }
    } else if (subPhase === "transition") {
      // Ascension transition complete -> Enter next step's script
      const nextStep = activeStep + 1;
      onSelectChakra(nextStep + 1);
    }
  };

  // Handle continuous countdown timer
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;

    if (isActive) {
      interval = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            // If voice is speaking, do NOT advance or go below 1. Hold at 1s until speaking completes.
            if ((subPhase === "script" || subPhase === "transition") && soundEnabled && isSpeakingRef.current) {
              return 1;
            }
            // Timer expired! Trigger state machine to advance
            handleSubPhaseCompletion();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (interval) clearInterval(interval);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, activeStep, subPhase, autoAdvance, resonanceDuration, soundEnabled]);

  // If timer is held at 1 and speaking finishes, transition immediately to avoid waiting for the next timer tick
  useEffect(() => {
    if (isActive && !isSpeaking && timeLeft <= 1) {
      if ((subPhase === "script" || subPhase === "transition") && soundEnabled) {
        handleSubPhaseCompletion();
      }
    }
  }, [isSpeaking, isActive, subPhase, soundEnabled, timeLeft]);

  const handleStartStop = () => {
    setIsActive(!isActive);
  };

  const handleNext = () => {
    try {
      window.speechSynthesis.cancel();
    } catch (_) {}
    setIsSpeaking(false);
    if (activeStep < 6) {
      const nextStep = activeStep + 1;
      onSelectChakra(nextStep + 1);
    } else {
      onSelectChakra(1);
    }
  };

  const handlePrev = () => {
    try {
      window.speechSynthesis.cancel();
    } catch (_) {}
    setIsSpeaking(false);
    if (activeStep > 0) {
      const prevStep = activeStep - 1;
      onSelectChakra(prevStep + 1);
    }
  };

  const handleReset = () => {
    try {
      window.speechSynthesis.cancel();
    } catch (_) {}
    setIsSpeaking(false);
    setIsActive(false);
    onSelectChakra(1);
  };

  const getTotalDuration = () => {
    if (subPhase === "script") return SCRIPT_DURATIONS[activeStep + 1];
    if (subPhase === "resonance") return resonanceDuration;
    return 15; // transition
  };

  const currentTotal = getTotalDuration();
  const percentageCompleted = ((currentTotal - timeLeft) / currentTotal) * 100;

  return (
    <div id="chakra-meditation-player" className="bg-stone-900/40 border border-stone-800 rounded-2xl p-5 md:p-6 backdrop-blur-sm flex flex-col justify-between space-y-6 relative overflow-hidden h-full text-left w-full font-sans">
        {/* Glow behind the active meditation panel */}
        <div
          className="absolute -right-24 -top-24 w-64 h-64 rounded-full filter blur-[100px] opacity-10 pointer-events-none transition-all duration-1000"
          style={{ backgroundColor: activeChakra.colorHex }}
        />

        {/* Header containing name, sanskrit, frequency */}
        <div className="flex items-center justify-between border-b border-stone-800 pb-4 relative z-10">
          <div className="flex items-center gap-3 text-left">
            <div
              className="w-8 h-8 rounded-full border flex items-center justify-center text-xs font-bold font-serif"
              style={{
                borderColor: activeChakra.colorHex,
                color: activeChakra.colorHex,
                backgroundColor: `${activeChakra.colorHex}10`
              }}
            >
              {activeChakra.id}
            </div>
            <div className="flex flex-col">
              <div className="flex items-baseline gap-2">
                <h3 className="font-sans font-bold text-base text-stone-100 tracking-tight">
                  {activeScript.title}
                </h3>
                <span className={`font-serif text-xs font-semibold ${activeChakra.textColor}`}>
                  ({activeChakra.sanskritName})
                </span>
              </div>
              <p className="text-[10px] font-mono text-stone-400">
                Active Center: {activeChakra.englishName} · Element: {activeScript.element}
              </p>
            </div>
          </div>

          <div className="flex flex-col text-right">
            <span className="text-[8px] font-mono text-stone-500 uppercase tracking-wider font-semibold">Solfeggio Sound</span>
            <span className={`text-xs font-mono font-bold ${activeChakra.textColor}`}>
              {activeChakra.frequency} Hz
            </span>
          </div>
        </div>

        {/* Compact Settings bar: Sound Bath Duration + Voice Selection */}
        <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between border-b border-stone-850/60 pb-3 text-left relative z-10">
          {/* Silent Sound Bath Duration Selector */}
          <div className="flex items-center gap-2">
            <span className="text-[9px] font-mono text-stone-500 uppercase tracking-wider whitespace-nowrap">
              Sound Bath:
            </span>
            <div className="flex gap-1">
              {[30, 45, 60, 120].map((sec) => (
                <button
                  key={sec}
                  onClick={() => {
                    setResonanceDuration(sec);
                    if (subPhase === "resonance") {
                      setTimeLeft(sec);
                    }
                  }}
                  className={`px-2 py-0.5 rounded font-mono text-[9px] border transition-all cursor-pointer ${
                    resonanceDuration === sec
                      ? "bg-stone-100 text-stone-900 border-stone-100 font-bold"
                      : "bg-transparent text-stone-400 border-stone-800 hover:text-stone-200"
                  }`}
                >
                  {sec === 120 ? "2m" : sec === 60 ? "1m" : `${sec}s`}
                </button>
              ))}
            </div>
          </div>

          {/* Voice setup */}
          <div className="flex items-center gap-2 min-w-0 flex-1 sm:flex-none justify-start sm:justify-end">
            <span className="text-[9px] font-mono text-stone-500 uppercase tracking-wider whitespace-nowrap">
              Guide Voice:
            </span>
            <button
              onClick={() => {
                const updated = !soundEnabled;
                setSoundEnabled(updated);
                if (!updated) {
                  try {
                    window.speechSynthesis.cancel();
                  } catch (_) {}
                }
              }}
              className="px-1.5 py-0.5 rounded bg-stone-900 border border-stone-800 text-[9px] font-mono hover:text-stone-200 shrink-0 cursor-pointer"
            >
              {soundEnabled ? (
                <span className="text-amber-500 font-medium">ON</span>
              ) : (
                <span className="text-stone-500 font-medium">OFF</span>
              )}
            </button>
            {soundEnabled && voices.length > 0 && (
              <select
                value={selectedVoiceName}
                onChange={(e) => {
                  setSelectedVoiceName(e.target.value);
                  if (isActive) {
                    if (subPhase === "script") {
                      speakMeditation(activeStep);
                    } else if (subPhase === "transition") {
                      speakTransition(activeStep);
                    }
                  }
                }}
                className="bg-stone-950 border border-stone-800 rounded px-1.5 py-0.5 text-[10px] text-stone-300 font-sans focus:outline-none focus:border-stone-700 cursor-pointer max-w-[120px] md:max-w-[160px] truncate"
              >
                {voices.map((v) => (
                  <option key={v.name} value={v.name}>
                    {v.name.replace("Microsoft", "").replace("Google", "").trim()}
                  </option>
                ))}
              </select>
            )}
          </div>
        </div>

        {/* Top-placed Guided Sadhana Controls to prevent scrolling */}
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-between relative z-10 bg-stone-950/60 border border-stone-850 p-3 rounded-2xl">
          {/* Core controls: Prev, Play/Pause, Next, Reset */}
          <div className="flex items-center gap-2.5">
            <button
              onClick={handlePrev}
              disabled={activeStep === 0}
              className="p-2 rounded-lg border border-stone-800 bg-stone-950 text-stone-400 hover:text-stone-200 transition-colors cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
              title="Previous Chakra"
            >
              <ChevronRight className="w-4 h-4 transform rotate-180" />
            </button>

            <button
              onClick={handleStartStop}
              className="flex items-center justify-center px-5 py-2 rounded-lg text-xs font-sans font-bold transition-all shadow-lg cursor-pointer flex-shrink-0"
              style={{
                backgroundColor: activeChakra.colorHex,
                color: "#FFF",
                boxShadow: `0 4px 15px ${activeChakra.colorHex}25`
              }}
            >
              {isActive ? (
                <div className="flex items-center gap-1.5">
                  <Pause className="w-3.5 h-3.5 fill-current" />
                  <span>Pause Sadhana</span>
                </div>
              ) : (
                <div className="flex items-center gap-1.5">
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Start Guided Sadhana</span>
                </div>
              )}
            </button>

            <button
              onClick={handleNext}
              className="p-2 rounded-lg border border-stone-800 bg-stone-950 text-stone-400 hover:text-stone-200 transition-colors cursor-pointer"
              title="Skip or Next Chakra"
            >
              <SkipForward className="w-4 h-4" />
            </button>

            <button
              onClick={handleReset}
              className="p-2 rounded-lg border border-stone-850 bg-stone-950 text-stone-500 hover:text-stone-300 transition-colors cursor-pointer"
              title="Reset Journey"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>

          {/* Auto-advance toggle */}
          <label className="flex items-center gap-2 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={autoAdvance}
              onChange={(e) => setAutoAdvance(e.target.checked)}
              className="rounded bg-stone-950 border-stone-800 text-amber-500 focus:ring-0 focus:ring-offset-0 w-3.5 h-3.5"
            />
            <span className="text-[10px] font-sans text-stone-400 font-medium">Auto-Ascend Spine</span>
          </label>
        </div>

        {/* Visualized Lotus/Mandalic Core of active chakra with high quality animation */}
        <div className="flex flex-col items-center justify-center py-4 relative z-10">
          <div className="relative group flex items-center justify-center w-52 h-52">
            
            {/* SVG Circular Countdown Progress Ring */}
            <svg className="absolute w-52 h-52 -rotate-90">
              <circle
                cx="104"
                cy="104"
                r="96"
                className="stroke-stone-850 fill-none"
                strokeWidth="4"
              />
              <motion.circle
                cx="104"
                cy="104"
                r="96"
                className="fill-none transition-all duration-1000"
                strokeWidth="4"
                stroke={activeChakra.colorHex}
                strokeDasharray={`${2 * Math.PI * 96}`}
                strokeDashoffset={`${2 * Math.PI * 96 * (1 - percentageCompleted / 100)}`}
                strokeLinecap="round"
              />
            </svg>

            {/* Multi-layered dynamic halos */}
            <motion.div
              className="absolute inset-4 rounded-full filter blur-xl opacity-30 pointer-events-none"
              style={{ backgroundColor: activeChakra.colorHex }}
              animate={{
                scale: isActive && subPhase !== "resonance" ? [1, 1.15, 1] : 1,
                opacity: isActive ? [0.2, 0.45, 0.2] : 0.15
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            
            {/* Main Image Frame */}
            <div className="relative w-40 h-40 rounded-full overflow-hidden border border-stone-850 bg-stone-950 flex items-center justify-center shadow-2xl">
              <img
                src={activeChakra.imagePath}
                alt={activeChakra.name}
                className={`w-full h-full object-cover transition-transform duration-1000 ${
                  isActive && subPhase !== "resonance" ? "animate-[spin_60s_linear_infinite]" : ""
                }`}
              />
              {/* Overlay with seed mantra and timer */}
              <div className="absolute inset-0 bg-stone-950/50 flex flex-col items-center justify-center p-3 text-center font-sans">
                <span className="text-stone-50 font-serif text-2xl font-bold tracking-widest bg-stone-950/70 px-3 py-0.5 rounded-full border border-stone-800">
                  {activeChakra.seedMantra}
                </span>
                
                {isActive && (
                  <div className="mt-2 bg-stone-950/80 px-2 py-0.5 rounded border border-stone-850">
                    <span className="font-mono text-xs font-bold text-stone-100 tabular-nums">
                      {timeLeft}s
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
          
          <p className="text-[10px] font-mono text-stone-400 mt-4 max-w-md italic text-center leading-relaxed">
            &ldquo;{activeScript.visualization}&rdquo;
          </p>
        </div>

        {/* Text screen showing active meditation script or instructions */}
        <div className="bg-stone-950/70 border border-stone-850/80 rounded-2xl p-4 md:p-5 relative z-10 text-left min-h-[140px] flex flex-col justify-between font-sans">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeStep}-${subPhase}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="space-y-3"
            >
              <div className="flex items-center justify-between font-sans">
                <span className="text-[8px] font-mono text-amber-500 uppercase tracking-widest flex items-center gap-1 font-semibold">
                  <Sparkles className="w-2.5 h-2.5 fill-current animate-pulse text-amber-500" />
                  {subPhase === "script" 
                    ? "Swami Vivekananda Dhyana Instructions" 
                    : subPhase === "resonance" 
                    ? "Silent Resonance Frequency Bath" 
                    : "Sushumna Ascension Transition"}
                </span>
                
                {subPhase === "script" && isSpeaking && (
                  <span className="flex items-center gap-1 text-[8px] font-mono text-emerald-400 uppercase tracking-wider">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    Voice Guide Active
                  </span>
                )}

                {subPhase === "resonance" && (
                  <span className="flex items-center gap-1 text-[8px] font-mono text-cyan-400 uppercase tracking-wider">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 animate-ping" />
                    Sound Bath: {timeLeft}s
                  </span>
                )}

                {subPhase === "transition" && (
                  <span className="flex items-center gap-1 text-[8px] font-mono text-indigo-400 uppercase tracking-wider animate-pulse font-bold">
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                    Ascending Spine
                  </span>
                )}
              </div>
              <p className="text-xs text-stone-200 leading-relaxed font-sans font-light font-medium">
                {subPhase === "transition" 
                  ? TRANSITION_SCRIPTS[activeChakra.id] 
                  : subPhase === "resonance" 
                  ? `Sit in complete silence. Breathe slowly and deeply. Allow the sacred ${activeChakra.frequency} Hz Solfeggio frequency to vibrate through your ${activeChakra.englishName} center. Feel your consciousness ground, expand, and elevate.`
                  : activeScript.script}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Sound wave ripple visualizer when sound plays */}
          {isActive && (
            <div className="mt-4 flex items-center gap-0.5 justify-center h-5 overflow-hidden border-t border-stone-900/60 pt-3">
              {[...Array(24)].map((_, i) => (
                <div
                  key={i}
                  className="w-1 rounded bg-stone-100"
                  style={{
                    backgroundColor: activeChakra.colorHex,
                    animation: isSpeaking 
                      ? `soundRipple 0.8s ease-in-out infinite alternate`
                      : subPhase === "resonance"
                      ? `soundRipple 1.8s ease-in-out infinite alternate`
                      : `soundRipple 1.2s ease-in-out infinite alternate`,
                    animationDelay: `${i * 0.05}s`,
                    height: `${isSpeaking ? Math.random() * 95 + 5 : subPhase === "resonance" ? Math.random() * 30 + 5 : 5}%`
                  }}
                />
              ))}
            </div>
          )}
        </div>
      </div>
  );
}
