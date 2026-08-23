import React, { useState, useEffect, useRef } from 'react';
import { Mic, MicOff, AlertCircle, Volume2, Sparkles, CheckCircle2 } from 'lucide-react';
import { LanguageCode } from '../types';

interface VoiceRecorderProps {
  languageCode: LanguageCode;
  onTranscriptReceived: (transcript: string) => void;
  currentText: string;
}

export const VoiceRecorder: React.FC<VoiceRecorderProps> = ({
  languageCode,
  onTranscriptReceived,
  currentText,
}) => {
  const [isRecording, setIsRecording] = useState(false);
  const [isSupported, setIsSupported] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [interimText, setInterimText] = useState('');
  const recognitionRef = useRef<any>(null);

  // Map language codes to BCP 47 tags
  const getBcp47Lang = (code: LanguageCode): string => {
    switch (code) {
      case 'te': return 'te-IN';
      case 'hi': return 'hi-IN';
      case 'ta': return 'ta-IN';
      case 'kn': return 'kn-IN';
      case 'mr': return 'mr-IN';
      case 'bn': return 'bn-IN';
      case 'en':
      default:
        return 'en-IN';
    }
  };

  const getLangName = (code: LanguageCode): string => {
    switch (code) {
      case 'te': return 'Telugu (తెలుగు)';
      case 'hi': return 'Hindi (हिन्दी)';
      case 'ta': return 'Tamil (தமிழ்)';
      case 'kn': return 'Kannada (ಕನ್ನಡ)';
      case 'mr': return 'Marathi (मराठी)';
      case 'bn': return 'Bengali (বাংলা)';
      case 'en':
      default:
        return 'English';
    }
  };

  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setIsSupported(false);
    }
  }, []);

  const toggleRecording = () => {
    if (isRecording) {
      stopRecording();
    } else {
      startRecording();
    }
  };

  const startRecording = () => {
    setErrorMessage(null);
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    
    if (!SpeechRecognition) {
      setIsSupported(false);
      setErrorMessage('Speech recognition is not supported in this browser. Please type your request.');
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = getBcp47Lang(languageCode);

      recognition.onstart = () => {
        setIsRecording(true);
        setInterimText('');
      };

      recognition.onresult = (event: any) => {
        let finalTranscript = '';
        let currentInterim = '';

        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i].isFinal) {
            finalTranscript += event.results[i][0].transcript;
          } else {
            currentInterim += event.results[i][0].transcript;
          }
        }

        if (finalTranscript) {
          const newText = currentText ? `${currentText} ${finalTranscript}` : finalTranscript;
          onTranscriptReceived(newText);
        }
        setInterimText(currentInterim);
      };

      recognition.onerror = (event: any) => {
        console.warn('Speech recognition error:', event.error);
        if (event.error === 'not-allowed') {
          setErrorMessage('Microphone access was denied. Please grant permission in browser settings.');
        } else if (event.error === 'no-speech') {
          // Keep listening or ignore
        } else {
          setErrorMessage(`Speech recognition error: ${event.error}`);
        }
        setIsRecording(false);
      };

      recognition.onend = () => {
        setIsRecording(false);
        setInterimText('');
      };

      recognition.start();
      recognitionRef.current = recognition;
    } catch (err: any) {
      console.error('Failed to initialize speech recognition:', err);
      setErrorMessage('Could not initialize microphone. Please check permissions.');
      setIsRecording(false);
    }
  };

  const stopRecording = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      recognitionRef.current = null;
    }
    setIsRecording(false);
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={toggleRecording}
          id="voice-input-toggle-btn"
          className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
            isRecording
              ? 'bg-rose-600 hover:bg-rose-700 text-white shadow-md animate-pulse ring-2 ring-rose-300'
              : 'bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200'
          }`}
        >
          {isRecording ? (
            <>
              <MicOff className="w-4 h-4 text-white" />
              <span>Stop Voice Input</span>
            </>
          ) : (
            <>
              <Mic className="w-4 h-4 text-indigo-600" />
              <span>Speak in {getLangName(languageCode)}</span>
            </>
          )}
        </button>

        <span className="text-[11px] text-slate-500 flex items-center gap-1">
          <Sparkles className="w-3 h-3 text-indigo-500" />
          <span>Multilingual Voice AI</span>
        </span>
      </div>

      {/* Active Live Audio Wave Animation */}
      {isRecording && (
        <div className="p-3 bg-rose-50/80 border border-rose-200 rounded-lg flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-0.5">
              <span className="w-1 h-3 bg-rose-500 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
              <span className="w-1 h-5 bg-rose-500 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
              <span className="w-1 h-4 bg-rose-500 rounded-full animate-bounce"></span>
              <span className="w-1 h-6 bg-rose-600 rounded-full animate-bounce [animation-delay:-0.2s]"></span>
              <span className="w-1 h-3 bg-rose-500 rounded-full animate-bounce [animation-delay:-0.35s]"></span>
            </div>
            <span className="text-xs font-medium text-rose-800">
              Listening in <span className="font-bold">{getLangName(languageCode)}</span>...
            </span>
          </div>
          <span className="text-[11px] text-rose-600 font-mono">Web Speech API</span>
        </div>
      )}

      {/* Interim Live Transcript */}
      {interimText && (
        <div className="text-xs text-slate-600 italic bg-slate-100 p-2 rounded border border-slate-200">
          Transcribing: "{interimText}"
        </div>
      )}

      {/* Error or unsupported warning */}
      {!isSupported && (
        <div className="p-2 bg-amber-50 border border-amber-200 rounded text-xs text-amber-800 flex items-start gap-1.5">
          <AlertCircle className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
          <span>Browser speech recognition is not active in this environment. Text typing is fully supported.</span>
        </div>
      )}

      {errorMessage && (
        <div className="p-2 bg-rose-50 border border-rose-200 rounded text-xs text-rose-800 flex items-start gap-1.5">
          <AlertCircle className="w-3.5 h-3.5 text-rose-600 shrink-0 mt-0.5" />
          <span>{errorMessage}</span>
        </div>
      )}
    </div>
  );
};
