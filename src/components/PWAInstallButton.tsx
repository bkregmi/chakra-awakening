import { useState } from "react";
import { Download, Share, X } from "lucide-react";
import { usePWAInstall } from "../hooks/usePWAInstall";

interface PWAInstallButtonProps {
  accentColor?: string;
}

export default function PWAInstallButton({ accentColor = "#F59E0B" }: PWAInstallButtonProps) {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        id="pwa-install-button"
        onClick={install}
        className="flex items-center gap-2 rounded-xl border border-stone-800 bg-stone-900/80 px-3.5 py-2 text-xs font-sans font-medium text-stone-100 hover:bg-stone-800/80 transition-all shadow-sm cursor-pointer"
        style={{ borderColor: `${accentColor}45` }}
        title="Install Chakra Awakening Explorer as an app"
      >
        <Download className="w-3.5 h-3.5" style={{ color: accentColor }} />
        <span>Install App</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          id="pwa-ios-install-button"
          onClick={() => setShowIOSGuide(true)}
          className="flex items-center gap-2 rounded-xl border border-stone-800 bg-stone-900/80 px-3.5 py-2 text-xs font-sans font-medium text-stone-200 hover:bg-stone-800/80 transition-all cursor-pointer"
          style={{ borderColor: `${accentColor}45` }}
        >
          <Download className="w-3.5 h-3.5" style={{ color: accentColor }} />
          <span>Install App</span>
        </button>

        {showIOSGuide && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
            <div className="w-full max-w-sm rounded-2xl border border-stone-800 bg-stone-950 p-6 shadow-2xl text-left">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-base font-sans font-semibold text-stone-100">
                  Install on iPhone / iPad
                </h3>
                <button
                  onClick={() => setShowIOSGuide(false)}
                  className="p-1 rounded-lg text-stone-400 hover:text-stone-200 hover:bg-stone-900 transition-colors cursor-pointer"
                  aria-label="Close installation guide"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <ol className="space-y-2.5 text-xs text-stone-300 font-sans leading-relaxed">
                <li className="flex items-start gap-2">
                  <span className="font-mono text-amber-500 font-bold">1.</span>
                  <span>
                    Tap the <strong className="text-stone-100 inline-flex items-center gap-1">Share <Share className="w-3 h-3 inline" /></strong> button in Safari&apos;s toolbar.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-mono text-amber-500 font-bold">2.</span>
                  <span>
                    Scroll down and tap <strong className="text-stone-100">Add to Home Screen</strong>.
                  </span>
                </li>
              </ol>
              <button
                onClick={() => setShowIOSGuide(false)}
                className="mt-5 w-full rounded-xl bg-stone-900 border border-stone-800 py-2 text-xs font-sans font-medium text-stone-200 hover:bg-stone-800 transition-colors cursor-pointer"
              >
                Got it
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
}
