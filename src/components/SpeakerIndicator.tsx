import React from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { stopSpeaking } from '../utils/speech';

interface SpeakerIndicatorProps {
  isPlaying: boolean;
  onStop: () => void;
  lang: 'en' | 'hi' | 'te';
}

export const SpeakerIndicator: React.FC<SpeakerIndicatorProps> = ({
  isPlaying,
  onStop,
  lang,
}) => {
  const getLabel = () => {
    if (lang === 'hi') return 'आवाज चल रही है...';
    if (lang === 'te') return 'వాయిస్ ప్లే అవుతోంది...';
    return 'Speaking rules...';
  };

  const getStopLabel = () => {
    if (lang === 'hi') return 'बंद करें';
    if (lang === 'te') return 'ఆపు';
    return 'Stop';
  };

  if (!isPlaying) return null;

  return (
    <div
      id="speaker-wave-indicator"
      className="fixed bottom-6 right-6 bg-orange-500 text-white px-5 py-4 rounded-3xl shadow-2xl flex items-center gap-4 z-50 animate-pulse border-4 border-orange-700 max-w-xs md:max-w-sm"
    >
      <div className="flex gap-1 items-end h-5">
        <span className="w-1.5 bg-white rounded-full animate-[ping_1.2s_infinite_100ms] h-3"></span>
        <span className="w-1.5 bg-white rounded-full animate-[ping_1s_infinite_200ms] h-5"></span>
        <span className="w-1.5 bg-white rounded-full animate-[ping_1.2s_infinite_300ms] h-4"></span>
        <span className="w-1.5 bg-white rounded-full animate-[ping_1.4s_infinite_400ms] h-2"></span>
      </div>

      <div className="flex-1 min-w-0">
        <p className="text-[10px] font-black uppercase tracking-widest text-orange-200">WorkBridge Audio</p>
        <p className="text-sm font-black uppercase truncate leading-tight tracking-tight">{getLabel()}</p>
      </div>

      <button
        type="button"
        onClick={() => {
          stopSpeaking();
          onStop();
        }}
        id="stop-speaking-fab"
        className="bg-white text-orange-700 hover:bg-orange-50 border border-orange-200 font-black text-[10px] uppercase tracking-wider px-3 py-2 rounded-xl flex items-center gap-1 transition-all shadow active:scale-95 shrink-0"
      >
        <VolumeX size={14} />
        {getStopLabel()}
      </button>
    </div>
  );
};
