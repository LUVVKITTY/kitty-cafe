import { AudioSettings } from './types';

// Cozy original pentatonic music-box loop + tactile pixel SFX via Web Audio API
class CafeAudio {
  private ctx: AudioContext | null = null;
  private musicGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;
  private settings: AudioSettings = { musicVolume: 0.35, sfxVolume: 0.65, muted: false };
  private musicTimer: number | null = null;
  private noteIndex = 0;

  // Original gentle cafe melody (F major / D minor warm cozy progression)
  private readonly melody = [
    349.23, 0, 440.0, 523.25, 0, 440.0, 392.0, 0,
    349.23, 0, 392.0, 440.0, 587.33, 0, 523.25, 0,
    440.0, 0, 523.25, 659.25, 0, 587.33, 523.25, 0,
    440.0, 392.0, 349.23, 0, 329.63, 392.0, 349.23, 0
  ];

  private readonly bass = [
    174.61, 0, 0, 0, 220.0, 0, 0, 0,
    146.83, 0, 0, 0, 174.61, 0, 0, 0,
    196.0, 0, 0, 0, 261.63, 0, 0, 0,
    174.61, 0, 196.0, 0, 130.81, 0, 174.61, 0
  ];

  public init(): void {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      this.ctx = new AudioCtx();
      this.musicGain = this.ctx.createGain();
      this.sfxGain = this.ctx.createGain();
      this.musicGain.connect(this.ctx.destination);
      this.sfxGain.connect(this.ctx.destination);
      this.applyVolumes();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    this.startMusic();
  }

  public setSettings(next: AudioSettings): void {
    this.settings = { ...next };
    this.applyVolumes();
  }

  private applyVolumes(): void {
    if (!this.ctx || !this.musicGain || !this.sfxGain) return;
    const now = this.ctx.currentTime;
    const m = this.settings.muted ? 0 : this.settings.musicVolume * 0.25;
    const s = this.settings.muted ? 0 : this.settings.sfxVolume * 0.35;
    this.musicGain.gain.setTargetAtTime(m, now, 0.04);
    this.sfxGain.gain.setTargetAtTime(s, now, 0.03);
  }

  public startMusic(): void {
    if (this.musicTimer !== null) return;
    this.musicTimer = window.setInterval(() => {
      if (!this.ctx || !this.musicGain || this.settings.muted || this.settings.musicVolume <= 0.01) return;
      if (this.ctx.state !== 'running') return;
      const now = this.ctx.currentTime;
      const mFreq = this.melody[this.noteIndex % this.melody.length];
      const bFreq = this.bass[this.noteIndex % this.bass.length];

      if (mFreq > 0) {
        const osc = this.ctx.createOscillator();
        const env = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(mFreq, now);
        env.gain.setValueAtTime(0.001, now);
        env.gain.linearRampToValueAtTime(0.45, now + 0.025);
        env.gain.exponentialRampToValueAtTime(0.001, now + 0.42);
        osc.connect(env);
        env.connect(this.musicGain);
        osc.start(now);
        osc.stop(now + 0.44);
      }
      if (bFreq > 0) {
        const osc = this.ctx.createOscillator();
        const env = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(bFreq, now);
        env.gain.setValueAtTime(0.001, now);
        env.gain.linearRampToValueAtTime(0.32, now + 0.04);
        env.gain.exponentialRampToValueAtTime(0.001, now + 0.65);
        osc.connect(env);
        env.connect(this.musicGain);
        osc.start(now);
        osc.stop(now + 0.68);
      }
      this.noteIndex++;
    }, 360);
  }

  public stopMusic(): void {
    if (this.musicTimer !== null) {
      window.clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
  }

  private playTone(
    freqStart: number,
    freqEnd: number,
    duration: number,
    type: OscillatorType = 'triangle',
    gainPeak = 0.5,
    delay = 0
  ): void {
    if (!this.ctx || !this.sfxGain || this.settings.muted || this.settings.sfxVolume <= 0.01) return;
    if (this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const env = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, now);
    if (freqEnd !== freqStart) {
      osc.frequency.exponentialRampToValueAtTime(freqEnd, now + duration);
    }
    env.gain.setValueAtTime(0.001, now);
    env.gain.linearRampToValueAtTime(gainPeak, now + 0.015);
    env.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(env);
    env.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  public click(): void {
    this.init();
    this.playTone(540, 680, 0.07, 'square', 0.16);
  }

  public brew(): void {
    this.init();
    this.playTone(220, 330, 0.16, 'triangle', 0.35);
    this.playTone(330, 440, 0.18, 'sine', 0.28, 0.08);
  }

  public ding(): void {
    this.init();
    this.playTone(880, 880, 0.25, 'sine', 0.4);
    this.playTone(1318.5, 1318.5, 0.32, 'triangle', 0.28, 0.07);
  }

  public serve(): void {
    this.init();
    this.playTone(587.33, 587.33, 0.12, 'triangle', 0.42);
    this.playTone(880, 880, 0.16, 'triangle', 0.45, 0.08);
    this.playTone(1174.66, 1174.66, 0.28, 'sine', 0.38, 0.16);
  }

  public meow(): void {
    this.init();
    this.playTone(580, 760, 0.14, 'triangle', 0.35);
    this.playTone(760, 500, 0.22, 'triangle', 0.28, 0.12);
  }

  public purr(): void {
    this.init();
    this.playTone(165, 145, 0.28, 'sawtooth', 0.09);
    this.playTone(185, 150, 0.25, 'sine', 0.2, 0.1);
  }

  public bubble(): void {
    this.init();
    this.playTone(380, 780, 0.12, 'sine', 0.32);
    this.playTone(520, 960, 0.11, 'sine', 0.25, 0.09);
  }

  public coin(): void {
    this.init();
    this.playTone(987.77, 987.77, 0.08, 'square', 0.18);
    this.playTone(1318.5, 1318.5, 0.22, 'square', 0.18, 0.06);
  }

  public trash(): void {
    this.init();
    this.playTone(220, 120, 0.18, 'sawtooth', 0.18);
  }

  public miss(): void {
    this.init();
    this.playTone(340, 220, 0.22, 'triangle', 0.28);
  }

  public starFanfare(stars: number): void {
    this.init();
    const notes = stars === 3 ? [523.25, 659.25, 783.99, 1046.5] : stars === 2 ? [523.25, 659.25, 783.99] : [440, 523.25];
    notes.forEach((n, i) => {
      this.playTone(n, n, 0.32, 'triangle', 0.42, i * 0.13);
    });
  }
}

export const cafeAudio = new CafeAudio();
