import { Platform } from 'react-native';

export type SoundscapeType = 'rain' | 'waves' | 'forest' | 'none';

export class SoundscapeService {
  private static audioCtx: AudioContext | null = null;
  private static masterGain: GainNode | null = null;
  private static isPlaying = false;
  private static currentType: SoundscapeType = 'none';

  /**
   * Play soothing procedural ambient soundscape using Web Audio API
   */
  static play(type: SoundscapeType): void {
    if (type === 'none') {
      this.stop();
      return;
    }

    if (Platform.OS !== 'web' || typeof window === 'undefined') return;

    try {
      this.stop();

      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContextClass) return;

      this.audioCtx = new AudioContextClass();
      this.masterGain = this.audioCtx.createGain();
      this.masterGain.gain.setValueAtTime(0.08, this.audioCtx.currentTime); // Soft background level
      this.masterGain.connect(this.audioCtx.destination);

      // Create brown noise generator for natural rain/ocean sounds
      const bufferSize = 2 * this.audioCtx.sampleRate;
      const noiseBuffer = this.audioCtx.createBuffer(1, bufferSize, this.audioCtx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      let lastOut = 0.0;

      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        output[i] = (lastOut + 0.02 * white) / 1.02;
        lastOut = output[i];
        output[i] *= 3.5; // Boost brown noise volume balance
      }

      const whiteNoise = this.audioCtx.createBufferSource();
      whiteNoise.buffer = noiseBuffer;
      whiteNoise.loop = true;

      // Filter to create rain vs ocean wave dynamics
      const filter = this.audioCtx.createBiquadFilter();

      if (type === 'rain') {
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(400, this.audioCtx.currentTime);
      } else if (type === 'waves') {
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(300, this.audioCtx.currentTime);
        // LFO for wave swelling
        const lfo = this.audioCtx.createOscillator();
        const lfoGain = this.audioCtx.createGain();
        lfo.frequency.setValueAtTime(0.12, this.audioCtx.currentTime); // 8-second wave swell
        lfoGain.gain.setValueAtTime(200, this.audioCtx.currentTime);
        lfo.connect(lfoGain);
        lfoGain.connect(filter.frequency);
        lfo.start();
      } else if (type === 'forest') {
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(600, this.audioCtx.currentTime);
        filter.Q.setValueAtTime(1.5, this.audioCtx.currentTime);
      }

      whiteNoise.connect(filter);
      filter.connect(this.masterGain);
      whiteNoise.start();

      this.isPlaying = true;
      this.currentType = type;
    } catch (e) {
      console.warn('Soundscape creation error:', e);
    }
  }

  static stop(): void {
    try {
      if (this.masterGain && this.audioCtx) {
        this.masterGain.gain.exponentialRampToValueAtTime(0.001, this.audioCtx.currentTime + 0.5);
        setTimeout(() => {
          if (this.audioCtx && this.audioCtx.state !== 'closed') {
            this.audioCtx.close();
          }
          this.audioCtx = null;
          this.masterGain = null;
          this.isPlaying = false;
          this.currentType = 'none';
        }, 550);
      }
    } catch (e) {
      this.audioCtx = null;
      this.isPlaying = false;
    }
  }

  static getCurrentType(): SoundscapeType {
    return this.currentType;
  }
}
