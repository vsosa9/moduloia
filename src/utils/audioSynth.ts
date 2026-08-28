class MusicSynthesizer {
  private ctx: AudioContext | null = null;
  private intervalId: any = null;
  private isPlaying: boolean = false;

  constructor() {}

  start(genre: "trap" | "cumbia" | "acustico" | "podcast") {
    if (this.isPlaying) this.stop();

    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextClass) return;
    
    try {
      this.ctx = new AudioContextClass();
      this.isPlaying = true;
    } catch (e) {
      console.error("Failed to initialize AudioContext:", e);
      return;
    }

    let step = 0;
    const tempo = genre === "trap" ? 130 : genre === "cumbia" ? 95 : genre === "podcast" ? 70 : 80;
    const stepTime = 60 / tempo / 2; // eighth notes

    const playStep = () => {
      if (!this.ctx) return;
      if (this.ctx.state === "suspended") {
        this.ctx.resume().catch(() => {});
      }
      const time = this.ctx.currentTime || 0;

      try {
        if (genre === "trap") {
          // Trap: heavy sub kick on step 0, 8, etc. Hi-hats on every step (with double speed on step 6 & 14)
          if (step % 8 === 0 || step % 8 === 5) {
            this.playKick(time, 130, 0.35);
          }
          if (step % 8 === 4) {
            this.playSnare(time);
          }
          if (step % 2 === 0 || step === 13 || step === 15) {
            this.playHiHat(time, 0.08);
          }
          const trapNotes = [110, 116.54, 130.81, 146.83, 110, 130.81, 164.81, 146.83];
          const note = trapNotes[step % trapNotes.length];
          this.playSynth(time, note, "sawtooth", 0.07, 0.18);
        } else if (genre === "cumbia") {
          // Cumbia: syncopated Latin vibe
          if (step % 4 === 0) {
            this.playGuiroShort(time);
          } else if (step % 4 === 1) {
            this.playGuiroLong(time);
          } else if (step % 4 === 2) {
            this.playGuiroShort(time);
          } else if (step % 4 === 3) {
            this.playGuiroLong(time);
          }
          if (step % 4 === 2) {
            this.playCowbell(time, 800);
          }
          if (step % 8 === 0 || step % 8 === 4) {
            this.playKick(time, 90, 0.2);
          }
          const cumbiaNotes = [261.63, 329.63, 392.00, 440.00, 392.00, 329.63, 293.66, 329.63];
          if (step % 2 === 0) {
            const note = cumbiaNotes[(step / 2) % cumbiaNotes.length];
            this.playSynth(time, note, "triangle", 0.1, 0.22);
          }
        } else if (genre === "podcast") {
          // Podcast: Soft chill radio intro & lofi loop
          if (step % 4 === 0) {
            this.playKick(time, 70, 0.3);
          }
          if (step % 8 === 4) {
            this.playSnare(time);
          }
          if (step % 4 === 2) {
            this.playHiHat(time, 0.03);
          }
          const notes = [196.00, 220.00, 246.94, 293.66];
          const note = notes[Math.floor(step / 4) % notes.length];
          this.playSynth(time, note, "sine", 0.04, 0.8);
        } else {
          // Acústico: Soft sine wave plucks
          const chords = [
            [130.81, 164.81, 196.00, 246.94], // Cmaj7
            [146.83, 174.61, 220.00, 261.63], // Dm7
            [164.81, 196.00, 246.94, 293.66], // Em7
            [130.81, 174.61, 220.00, 261.63]  // Fmaj7
          ];
          const currentChordIdx = Math.floor(step / 8) % chords.length;
          const chord = chords[currentChordIdx];
          const noteInChord = chord[step % 4];
          this.playSynth(time, noteInChord, "sine", 0.14, 0.4);
          if (step % 2 === 1) {
            this.playHiHat(time, 0.015);
          }
          if (step % 8 === 0) {
            this.playKick(time, 100, 0.15);
          }
        }
      } catch (err) {
        console.error("Audio step generation error:", err);
      }
      step = (step + 1) % 16;
    };

    const nextTick = () => {
      if (!this.isPlaying) return;
      playStep();
      this.intervalId = setTimeout(nextTick, stepTime * 1000);
    };
    nextTick();
  }

  stop() {
    this.isPlaying = false;
    if (this.intervalId) {
      clearTimeout(this.intervalId);
      this.intervalId = null;
    }
    if (this.ctx) {
      try {
        this.ctx.close().catch(() => {});
      } catch (e) {}
      this.ctx = null;
    }
  }

  private playKick(time: number, startFreq: number, duration: number) {
    if (!this.ctx) return;
    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.frequency.setValueAtTime(startFreq, time);
      osc.frequency.exponentialRampToValueAtTime(0.01, time + duration);
      gain.gain.setValueAtTime(0.8, time);
      gain.gain.exponentialRampToValueAtTime(0.001, time + duration);
      osc.start(time);
      osc.stop(time + duration);
    } catch (e) {}
  }

  private playSnare(time: number) {
    if (!this.ctx) return;
    try {
      const bufferSize = this.ctx.sampleRate * 0.15;
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      const noise = this.ctx.createBufferSource();
      noise.buffer = buffer;
      const filter = this.ctx.createBiquadFilter();
      filter.type = "highpass";
      filter.frequency.value = 1000;
      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.3, time);
      gain.gain.exponentialRampToValueAtTime(0.001, time + 0.15);
      noise.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);

      const osc = this.ctx.createOscillator();
      const oscGain = this.ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(180, time);
      oscGain.gain.setValueAtTime(0.15, time);
      oscGain.gain.exponentialRampToValueAtTime(0.001, time + 0.1);
      osc.connect(oscGain);
      oscGain.connect(this.ctx.destination);

      noise.start(time);
      noise.stop(time + 0.15);
      osc.start(time);
      osc.stop(time + 0.1);
    } catch (e) {}
  }

  private playHiHat(time: number, gainVal: number) {
    if (!this.ctx) return;
    try {
      const bufferSize = this.ctx.sampleRate * 0.05;
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      const noise = this.ctx.createBufferSource();
      noise.buffer = buffer;
      const filter = this.ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.value = 10000;
      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(gainVal, time);
      gain.gain.exponentialRampToValueAtTime(0.001, time + 0.05);
      noise.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);
      noise.start(time);
      noise.stop(time + 0.05);
    } catch (e) {}
  }

  private playGuiroShort(time: number) {
    this.playHiHat(time, 0.05);
  }

  private playGuiroLong(time: number) {
    if (!this.ctx) return;
    try {
      const duration = 0.12;
      const bufferSize = this.ctx.sampleRate * duration;
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        const scrape = Math.sin(i * 0.05) > 0 ? 1 : -1;
        data[i] = (Math.random() * 2 - 1) * 0.5 * scrape;
      }
      const noise = this.ctx.createBufferSource();
      noise.buffer = buffer;
      const filter = this.ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.value = 6000;
      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.04, time);
      gain.gain.linearRampToValueAtTime(0.06, time + duration * 0.3);
      gain.gain.exponentialRampToValueAtTime(0.001, time + duration);
      noise.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);
      noise.start(time);
      noise.stop(time + duration);
    } catch (e) {}
  }

  private playCowbell(time: number, freq: number) {
    if (!this.ctx) return;
    try {
      const osc1 = this.ctx.createOscillator();
      const osc2 = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc1.type = "square";
      osc2.type = "square";
      osc1.frequency.setValueAtTime(freq, time);
      osc2.frequency.setValueAtTime(freq * 1.48, time);
      const filter = this.ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.value = 1200;
      gain.gain.setValueAtTime(0.12, time);
      gain.gain.exponentialRampToValueAtTime(0.001, time + 0.12);
      osc1.connect(filter);
      osc2.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);
      osc1.start(time);
      osc2.start(time);
      osc1.stop(time + 0.12);
      osc2.stop(time + 0.12);
    } catch (e) {}
  }

  private playSynth(time: number, freq: number, type: OscillatorType, gainVal: number, duration: number) {
    if (!this.ctx) return;
    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, time);
      gain.gain.setValueAtTime(gainVal, time);
      gain.gain.exponentialRampToValueAtTime(0.001, time + duration);
      const filter = this.ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(type === "sawtooth" ? 800 : 1500, time);
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(time);
      osc.stop(time + duration);
    } catch (e) {}
  }
}

export const musicSynthesizer = new MusicSynthesizer();
