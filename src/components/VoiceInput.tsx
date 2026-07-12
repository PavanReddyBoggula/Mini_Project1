import React, { useState, useEffect } from 'react';
import { Mic, MicOff, AlertCircle } from 'lucide-react';
import { createSpeechRecognizer } from '../utils/speech';
import { Language } from '../types';

interface VoiceInputProps {
  id: string;
  label: string;
  placeholder: string;
  value: string;
  onChange: (val: string) => void;
  lang: Language;
  type?: 'text' | 'number';
}

export const VoiceInput: React.FC<VoiceInputProps> = ({
  id,
  label,
  placeholder,
  value,
  onChange,
  lang,
  type = 'text',
}) => {
  const [isListening, setIsListening] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [recognition, setRecognition] = useState<any>(null);

  useEffect(() => {
    if (isListening) {
      const rec = createSpeechRecognizer(
        lang,
        (transcript) => {
          // Clean up transcript
          let cleanVal = transcript;
          if (type === 'number') {
            // Extract only digits
            cleanVal = transcript.replace(/\D/g, '');
          }
          onChange(cleanVal);
          setError(null);
        },
        () => {
          setIsListening(false);
        },
        (err) => {
          setError(err === 'not-allowed' ? 'Mic access denied' : 'Could not hear clearly, please try again.');
          setIsListening(false);
        }
      );

      if (rec) {
        setRecognition(rec);
        try {
          rec.start();
        } catch (e) {
          console.error(e);
          setIsListening(false);
        }
      } else {
        setError('Voice typing not supported in this browser.');
        setIsListening(false);
      }
    } else {
      if (recognition) {
        try {
          recognition.stop();
        } catch (e) {
          // ignore
        }
      }
    }

    return () => {
      if (recognition) {
        try {
          recognition.stop();
        } catch (e) {
          // ignore
        }
      }
    };
  }, [isListening]);

  const handleMicClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsListening(!isListening);
  };

  return (
    <div className="flex flex-col space-y-1" id={`voice-input-container-${id}`}>
      <label htmlFor={id} className="text-sm font-semibold text-stone-700 block">
        {label}
      </label>
      <div className="relative flex items-center">
        <input
          id={id}
          type={type === 'number' ? 'text' : type}
          inputMode={type === 'number' ? 'numeric' : 'text'}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={`w-full px-4 py-3.5 bg-stone-50 border-2 rounded-2xl focus:outline-none focus:border-emerald-800 text-stone-800 font-medium transition-colors pr-14 ${
            isListening ? 'border-orange-500 ring-2 ring-orange-100' : 'border-stone-200'
          }`}
        />
        <button
          type="button"
          onClick={handleMicClick}
          id={`mic-btn-${id}`}
          className={`absolute right-2 p-2.5 rounded-xl transition-all ${
            isListening
              ? 'bg-orange-500 text-white animate-pulse'
              : 'bg-stone-100 hover:bg-stone-200 text-stone-600'
          }`}
          title="Speak your answer"
        >
          {isListening ? <MicOff size={20} /> : <Mic size={20} />}
        </button>
      </div>
      {isListening && (
        <p className="text-xs text-orange-600 font-semibold animate-pulse flex items-center gap-1">
          <span className="inline-block w-2 h-2 rounded-full bg-orange-500 animate-ping"></span>
          Listening... Speak clearly now
        </p>
      )}
      {error && (
        <p className="text-xs text-red-500 flex items-center gap-1 font-medium mt-0.5">
          <AlertCircle size={12} />
          {error}
        </p>
      )}
    </div>
  );
};
