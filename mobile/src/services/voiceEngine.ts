import * as Speech from 'expo-speech';
import { Platform } from 'react-native';

export type VoicePersona = 'female' | 'male' | 'serene';

export class VoiceEngine {
  private static isSpeaking = false;
  private static recognition: any = null;

  /**
   * Speak text out loud with custom pitch, rate, and voice gender selection
   */
  static async speak(
    text: string,
    onStart?: () => void,
    onDone?: () => void,
    persona: VoicePersona = 'female'
  ): Promise<void> {
    try {
      this.stop();
      this.isSpeaking = true;
      onStart?.();

      if (Platform.OS === 'web' && typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        
        // Pitch & Rate tuning based on persona
        if (persona === 'male') {
          utterance.pitch = 0.82;
          utterance.rate = 0.90;
        } else if (persona === 'serene') {
          utterance.pitch = 1.0;
          utterance.rate = 0.80; // Slower soothing pace
        } else {
          // female
          utterance.pitch = 1.15;
          utterance.rate = 0.92;
        }

        // Voice selection
        const voices = window.speechSynthesis.getVoices();
        if (voices && voices.length > 0) {
          if (persona === 'male') {
            const maleVoice = voices.find(v =>
              v.name.toLowerCase().includes('male') ||
              v.name.includes('David') ||
              v.name.includes('George') ||
              v.name.includes('Alex') ||
              v.name.includes('Daniel')
            );
            if (maleVoice) utterance.voice = maleVoice;
          } else {
            const femaleVoice = voices.find(v =>
              v.name.toLowerCase().includes('female') ||
              v.name.includes('Google US English') ||
              v.name.includes('Samantha') ||
              v.name.includes('Zira') ||
              v.name.includes('Karen') ||
              v.name.includes('Victoria')
            );
            if (femaleVoice) utterance.voice = femaleVoice;
          }
        }

        utterance.onend = () => {
          this.isSpeaking = false;
          onDone?.();
        };
        utterance.onerror = () => {
          this.isSpeaking = false;
          onDone?.();
        };

        window.speechSynthesis.speak(utterance);
      } else {
        const pitchVal = persona === 'male' ? 0.85 : persona === 'serene' ? 0.95 : 1.1;
        const rateVal = persona === 'serene' ? 0.82 : 0.90;

        Speech.speak(text, {
          language: 'en-US',
          pitch: pitchVal,
          rate: rateVal,
          onDone: () => {
            this.isSpeaking = false;
            onDone?.();
          },
          onError: () => {
            this.isSpeaking = false;
            onDone?.();
          },
        });
      }
    } catch (err) {
      console.warn('Speech synthesis error:', err);
      this.isSpeaking = false;
      onDone?.();
    }
  }

  /**
   * Stop any current speech
   */
  static stop(): void {
    try {
      this.isSpeaking = false;
      if (Platform.OS === 'web' && typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      } else {
        Speech.stop();
      }
    } catch (e) {
      // ignore
    }
  }

  /**
   * Start Speech-to-Text listening if browser supports Web Speech API
   */
  static startListening(onResult: (transcript: string) => void, onError?: (err: any) => void): () => void {
    if (Platform.OS === 'web' && typeof window !== 'undefined') {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SpeechRecognition) {
        try {
          this.recognition = new SpeechRecognition();
          this.recognition.continuous = false;
          this.recognition.interimResults = false;
          this.recognition.lang = 'en-US';

          this.recognition.onresult = (event: any) => {
            const transcript = event.results[0][0].transcript;
            onResult(transcript);
          };

          this.recognition.onerror = (event: any) => {
            console.warn('Speech recognition error event:', event);
            onError?.(event);
          };

          this.recognition.start();

          return () => {
            if (this.recognition) {
              try { this.recognition.stop(); } catch (e) {}
            }
          };
        } catch (e) {
          console.warn('SpeechRecognition initialization failed', e);
        }
      }
    }

    onError?.(new Error('Speech recognition is not configured for this app build.'));
    return () => {};
  }
}
