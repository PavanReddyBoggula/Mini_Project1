import { Language } from '../types';

let currentUtterance: SpeechSynthesisUtterance | null = null;

export const speakText = (text: string, lang: Language, onEndCallback?: () => void) => {
  if (typeof window === 'undefined' || !window.speechSynthesis) {
    console.warn('Speech synthesis not supported in this browser.');
    return;
  }

  // Cancel any ongoing speech first
  window.speechSynthesis.cancel();

  // Create clean text (removing special characters or excessive markers that make TTS sound robotic)
  const cleanText = text
    .replace(/[₹]/g, 'Rupees ')
    .replace(/[\/]/g, ' per ');

  const utterance = new SpeechSynthesisUtterance(cleanText);
  currentUtterance = utterance;

  // Set correct voice language tag
  if (lang === 'hi') {
    utterance.lang = 'hi-IN';
  } else if (lang === 'te') {
    utterance.lang = 'te-IN';
  } else {
    utterance.lang = 'en-IN'; // Indian English accent is great for local context
  }

  // Try to find a high quality voice for the specific language
  const voices = window.speechSynthesis.getVoices();
  const matchedVoice = voices.find((v) => {
    if (lang === 'hi') return v.lang.startsWith('hi');
    if (lang === 'te') return v.lang.startsWith('te');
    return v.lang.startsWith('en-IN') || v.lang.startsWith('en');
  });

  if (matchedVoice) {
    utterance.voice = matchedVoice;
  }

  utterance.rate = 0.9; // Slightly slower for clear understanding of illiterate users
  utterance.pitch = 1.0;

  if (onEndCallback) {
    utterance.onend = onEndCallback;
    utterance.onerror = onEndCallback;
  }

  window.speechSynthesis.speak(utterance);
};

export const stopSpeaking = () => {
  if (typeof window !== 'undefined' && window.speechSynthesis) {
    window.speechSynthesis.cancel();
    currentUtterance = null;
  }
};

// Simple hook-free interface for Speech Recognition (Speech-to-Text)
export interface SpeechRecognitionResult {
  transcript: string;
}

export interface SpeechRecognitionEvent {
  results: {
    [index: number]: {
      [index: number]: SpeechRecognitionResult;
    };
  };
}

export const createSpeechRecognizer = (
  lang: Language,
  onResult: (text: string) => void,
  onEnd: () => void,
  onError: (error: string) => void
) => {
  if (typeof window === 'undefined') return null;

  const SpeechRecognition =
    (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

  if (!SpeechRecognition) {
    console.warn('Speech recognition not supported in this browser.');
    return null;
  }

  const recognition = new SpeechRecognition();
  recognition.continuous = false;
  recognition.interimResults = false;

  if (lang === 'hi') {
    recognition.lang = 'hi-IN';
  } else if (lang === 'te') {
    recognition.lang = 'te-IN';
  } else {
    recognition.lang = 'en-IN';
  }

  recognition.onresult = (event: SpeechRecognitionEvent) => {
    const text = event.results[0][0].transcript;
    onResult(text);
  };

  recognition.onend = () => {
    onEnd();
  };

  recognition.onerror = (event: any) => {
    console.error('Speech recognition error:', event);
    onError(event.error || 'Speech error');
    onEnd();
  };

  return recognition;
};
