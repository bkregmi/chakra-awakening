import { useEffect, useRef, useState, ChangeEvent } from "react";
import { Play, Square, Volume2, Waves } from "lucide-react";
import { Chakra } from "../types";

interface ChakraSoundPlayerProps {
  activeChakra: Chakra;
}

export default function ChakraSoundPlayer({ activeChakra }: ChakraSoundPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.3); // 0 to 1
  
  const audioCtxRef = useRef<AudioContext | null>(null);
  const primaryOscRef = useRef<OscillatorNode | null>(null);
  const droneOscRef = useRef<OscillatorNode | null>(null);
  const mainGainRef = useRef<GainNode | null>(null);
  const filterNodeRef = useRef<BiquadFilterNode | null>(null);

  // Initialize Audio Graph on Play
  const startAudio = () => {
    if (isPlaying) return;

    try {
      // Create audio context
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      const ctx = new AudioContextClass();
      audioCtxRef.current = ctx;

      // Master Gain Node (Volume)
      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(volume, ctx.currentTime);
      mainGainRef.current = masterGain;

      // Lowpass filter to keep sound warm, soft, and meditative
      const filterNode = ctx.createBiquadFilter();
      filterNode.type = "lowpass";
      filterNode.frequency.setValueAtTime(1000, ctx.currentTime);
      filterNodeRef.current = filterNode;

      // Primary Solfeggio Oscillator (Sine Wave)
      const primaryOsc = ctx.createOscillator();
      primaryOsc.type = "sine";
      primaryOsc.frequency.setValueAtTime(activeChakra.frequency, ctx.currentTime);
      primaryOscRef.current = primaryOsc;

      // Deep resonant sub-drone (Triangle Wave at 1/4 of primary frequency or base octave)
      const droneOsc = ctx.createOscillator();
      droneOsc.type = "triangle";
      // Ensure the sub-drone is in an audible yet deep range (e.g. dividing by 4 or 8)
      const baseDroneFreq = activeChakra.frequency / 4 > 40 ? activeChakra.frequency / 4 : activeChakra.frequency / 2;
      droneOsc.frequency.setValueAtTime(baseDroneFreq, ctx.currentTime);
      droneOscRef.current = droneOsc;

      // Local Gains to mix primary and sub-drone
      const primaryGain = ctx.createGain();
      primaryGain.gain.setValueAtTime(0.25, ctx.currentTime); // keep primary mellow
      
      const droneGain = ctx.createGain();
      droneGain.gain.setValueAtTime(0.08, ctx.currentTime); // keep sub-drone extremely subtle

      // Connect nodes
      primaryOsc.connect(primaryGain);
      droneOsc.connect(droneGain);
      
      primaryGain.connect(filterNode);
      droneGain.connect(filterNode);
      
      filterNode.connect(masterGain);
      masterGain.connect(ctx.destination);

      // Start Oscillators
      primaryOsc.start();
      droneOsc.start();

      setIsPlaying(true);
    } catch (e) {
      console.error("Failed to initialize Web Audio API:", e);
    }
  };

  // Stop Audio Graph
  const stopAudio = () => {
    if (!isPlaying) return;

    try {
      if (mainGainRef.current && audioCtxRef.current) {
        const ctx = audioCtxRef.current;
        // Fade out smoothly to avoid clicking pops
        mainGainRef.current.gain.setValueAtTime(mainGainRef.current.gain.value, ctx.currentTime);
        mainGainRef.current.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);
        
        setTimeout(() => {
          if (primaryOscRef.current) {
            primaryOscRef.current.stop();
            primaryOscRef.current.disconnect();
            primaryOscRef.current = null;
          }
          if (droneOscRef.current) {
            droneOscRef.current.stop();
            droneOscRef.current.disconnect();
            droneOscRef.current = null;
          }
          if (audioCtxRef.current) {
            audioCtxRef.current.close();
            audioCtxRef.current = null;
          }
          setIsPlaying(false);
        }, 350);
      } else {
        setIsPlaying(false);
      }
    } catch (e) {
      console.error("Error stopping audio:", e);
      setIsPlaying(false);
    }
  };

  // Adjust Volume in Real-Time
  const handleVolumeChange = (e: ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    if (mainGainRef.current && audioCtxRef.current) {
      mainGainRef.current.gain.linearRampToValueAtTime(val, audioCtxRef.current.currentTime + 0.1);
    }
  };

  // Glide frequencies when active chakra changes (linear portamento)
  useEffect(() => {
    if (isPlaying && primaryOscRef.current && droneOscRef.current && audioCtxRef.current) {
      const ctx = audioCtxRef.current;
      const now = ctx.currentTime;
      
      // Glide primary frequency over 1.2 seconds
      primaryOscRef.current.frequency.setValueAtTime(primaryOscRef.current.frequency.value, now);
      primaryOscRef.current.frequency.exponentialRampToValueAtTime(activeChakra.frequency, now + 1.2);

      // Glide drone frequency as well
      const baseDroneFreq = activeChakra.frequency / 4 > 40 ? activeChakra.frequency / 4 : activeChakra.frequency / 2;
      droneOscRef.current.frequency.setValueAtTime(droneOscRef.current.frequency.value, now);
      droneOscRef.current.frequency.exponentialRampToValueAtTime(baseDroneFreq, now + 1.2);
    }
  }, [activeChakra, isPlaying]);

  // Clean up audio context on unmount
  useEffect(() => {
    return () => {
      if (audioCtxRef.current) {
        audioCtxRef.current.close();
      }
    };
  }, []);

  return (
    <div id="chakra-sound-container" className="bg-stone-900/40 border border-stone-800 rounded-2xl p-5 backdrop-blur-sm">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Waves className={`w-5 h-5 ${activeChakra.textColor}`} />
          <h4 className="font-sans font-medium text-stone-200 text-sm">Resonant Frequency Generator</h4>
        </div>
        <span className="font-mono text-[10px] text-stone-500 bg-stone-950 px-2 py-0.5 rounded border border-stone-800">
          Solfeggio Scale
        </span>
      </div>

      <div className="flex flex-col md:flex-row items-center gap-5 justify-between">
        {/* Play/Stop and Details */}
        <div className="flex items-center gap-4 w-full md:w-auto">
          {!isPlaying ? (
            <button
              id="sound-play-button"
              onClick={startAudio}
              className={`flex items-center justify-center w-12 h-12 rounded-full border border-stone-800 bg-stone-950 text-stone-300 hover:text-white transition-all cursor-pointer group`}
              style={{ borderColor: activeChakra.colorHex }}
            >
              <Play className="w-5 h-5 ml-1 transition-transform group-hover:scale-110" style={{ fill: activeChakra.colorHex }} />
            </button>
          ) : (
            <button
              id="sound-stop-button"
              onClick={stopAudio}
              className="flex items-center justify-center w-12 h-12 rounded-full border border-stone-800 bg-stone-950 text-stone-300 hover:text-white transition-all cursor-pointer"
            >
              <Square className="w-4 h-4" style={{ fill: "#FFF" }} />
            </button>
          )}

          <div className="flex flex-col">
            <span className="font-sans font-medium text-stone-300 text-xs flex items-center gap-1.5">
              <span className={`w-2 h-2 rounded-full ${isPlaying ? 'animate-pulse' : ''}`} style={{ backgroundColor: activeChakra.colorHex }} />
              {activeChakra.frequency} Hz — {activeChakra.seedMantra} Vibrations
            </span>
            <p className="text-[10px] text-stone-400 font-mono mt-0.5 max-w-sm">
              {activeChakra.id === 1 && "396 Hz: Liberates guilt, anxiety, and fear; grounds consciousness."}
              {activeChakra.id === 2 && "417 Hz: Facilitates change, clears traumatic subconscious patterns."}
              {activeChakra.id === 3 && "528 Hz: Fosters transformation, restores spiritual will and DNA health."}
              {activeChakra.id === 4 && "639 Hz: Enhances universal connections, empathy, and cosmic love."}
              {activeChakra.id === 5 && "741 Hz: Cleanses cells, heightens self-expression and speaking truth."}
              {activeChakra.id === 6 && "852 Hz: Awakens intuition, restores spiritual order and wisdom."}
              {activeChakra.id === 7 && "963 Hz: Crown frequency, awakens crown consciousness, Samadhi union."}
            </p>
          </div>
        </div>

        {/* Volume controls */}
        <div className="flex items-center gap-3 w-full md:w-44 bg-stone-950/60 p-2.5 rounded-xl border border-stone-800/80">
          <Volume2 className="w-4 h-4 text-stone-500 shrink-0" />
          <input
            id="volume-slider"
            type="range"
            min="0"
            max="0.8"
            step="0.01"
            value={volume}
            onChange={handleVolumeChange}
            className="w-full h-1 bg-stone-800 rounded-lg appearance-none cursor-pointer accent-stone-300 focus:outline-none"
          />
          <span className="font-mono text-[9px] text-stone-500 w-6 text-right shrink-0">
            {Math.round(volume * 125)}%
          </span>
        </div>
      </div>
      
      {isPlaying && (
        <div className="mt-3 flex items-center gap-1 justify-center h-4 overflow-hidden select-none">
          {[...Array(16)].map((_, i) => (
            <div
              key={i}
              className="w-1.5 rounded bg-white"
              style={{
                backgroundColor: activeChakra.colorHex,
                animation: `soundRipple 1.2s ease-in-out infinite alternate`,
                animationDelay: `${i * 0.08}s`,
                height: `${Math.random() * 100}%`
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
