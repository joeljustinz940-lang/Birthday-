// Web Audio API Synthesis Engine for Birthday App
class BirthdayAudioEngine {
  private ctx: AudioContext | null = null;
  private backgroundLoopInterval: any = null;
  private currentNoteIndex = 0;
  private isMuted = false;
  private bgGainNode: GainNode | null = null;

  // Happy Birthday in G Major
  // Note: frequency, duration in beats (1 beat = 0.5 seconds), name
  private melody = [
    { note: "D4", freq: 293.66, dur: 0.75 },
    { note: "D4", freq: 293.66, dur: 0.25 },
    { note: "E4", freq: 329.63, dur: 1.0 },
    { note: "D4", freq: 293.66, dur: 1.0 },
    { note: "G4", freq: 392.00, dur: 1.0 },
    { note: "F#4", freq: 369.99, dur: 2.0 },

    { note: "D4", freq: 293.66, dur: 0.75 },
    { note: "D4", freq: 293.66, dur: 0.25 },
    { note: "E4", freq: 329.63, dur: 1.0 },
    { note: "D4", freq: 293.66, dur: 1.0 },
    { note: "A4", freq: 440.00, dur: 1.0 },
    { note: "G4", freq: 392.00, dur: 2.0 },

    { note: "D4", freq: 293.66, dur: 0.75 },
    { note: "D4", freq: 293.66, dur: 0.25 },
    { note: "D5", freq: 587.33, dur: 1.0 },
    { note: "B4", freq: 493.88, dur: 1.0 },
    { note: "G4", freq: 392.00, dur: 1.0 },
    { note: "F#4", freq: 369.99, dur: 1.0 },
    { note: "E4", freq: 329.63, dur: 1.0 },

    { note: "C5", freq: 523.25, dur: 0.75 },
    { note: "C5", freq: 523.25, dur: 0.25 },
    { note: "B4", freq: 493.88, dur: 1.0 },
    { note: "G4", freq: 392.00, dur: 1.0 },
    { note: "A4", freq: 440.00, dur: 1.0 },
    { note: "G4", freq: 392.00, dur: 2.0 },
  ];

  // Accompaniment chords (G, D, C, etc.)
  private accompaniment = [
    { freq: 196.00, dur: 3.0 }, // G3
    { freq: 146.83, dur: 3.0 }, // D3
    { freq: 146.83, dur: 3.0 }, // D3
    { freq: 196.00, dur: 3.0 }, // G3
    { freq: 196.00, dur: 3.0 }, // G3
    { freq: 130.81, dur: 3.0 }, // C3
    { freq: 196.00, dur: 3.0 }, // G3
  ];

  constructor() {
    // Lazy loaded when needed
  }

  private initCtx() {
    if (!this.ctx) {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      this.ctx = new AudioContextClass();
      
      this.bgGainNode = this.ctx.createGain();
      this.bgGainNode.gain.setValueAtTime(this.isMuted ? 0 : 0.08, this.ctx.currentTime);
      this.bgGainNode.connect(this.ctx.destination);
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume();
    }
  }

  // Set mute
  public setMute(muted: boolean) {
    this.isMuted = muted;
    if (this.bgGainNode && this.ctx) {
      const targetVolume = muted ? 0 : 0.08;
      this.bgGainNode.gain.setTargetAtTime(targetVolume, this.ctx.currentTime, 0.1);
    }
  }

  public toggleMute(): boolean {
    this.setMute(!this.isMuted);
    return this.isMuted;
  }

  public getMutedState() {
    return this.isMuted;
  }

  // Synthesize balloon pop sound
  public playPop() {
    try {
      this.initCtx();
      if (!this.ctx || this.isMuted) return;

      const now = this.ctx.currentTime;
      
      // 1. Core pop drum
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      
      osc.type = "sine";
      osc.frequency.setValueAtTime(150, now);
      osc.frequency.exponentialRampToValueAtTime(40, now + 0.08);
      
      gain.gain.setValueAtTime(0.5, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.1);
      
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.12);

      // 2. High snap (white noise)
      const bufferSize = this.ctx.sampleRate * 0.03; // 30ms burst
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      
      const noise = this.ctx.createBufferSource();
      noise.buffer = buffer;
      
      const noiseFilter = this.ctx.createBiquadFilter();
      noiseFilter.type = "highpass";
      noiseFilter.frequency.setValueAtTime(1000, now);
      
      const noiseGain = this.ctx.createGain();
      noiseGain.gain.setValueAtTime(0.2, now);
      noiseGain.gain.exponentialRampToValueAtTime(0.01, now + 0.03);
      
      noise.connect(noiseFilter);
      noiseFilter.connect(noiseGain);
      noiseGain.connect(this.ctx.destination);
      noise.start(now);
    } catch (e) {
      console.warn("Audio error playing pop:", e);
    }
  }

  // Synthesize sparkle chime for butterfly catch
  public playSparkle() {
    try {
      this.initCtx();
      if (!this.ctx || this.isMuted) return;

      const now = this.ctx.currentTime;
      const pitches = [880, 1046.50, 1318.51, 1567.98, 1760]; // Am7 arpeggio (high)
      
      pitches.forEach((freq, index) => {
        const time = now + index * 0.05;
        const osc = this.ctx!.createOscillator();
        const gain = this.ctx!.createGain();
        
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, time);
        
        gain.gain.setValueAtTime(0, time);
        gain.gain.linearRampToValueAtTime(0.12, time + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, time + 0.4);
        
        osc.connect(gain);
        gain.connect(this.ctx!.destination);
        osc.start(time);
        osc.stop(time + 0.5);
      });
    } catch (e) {
      console.warn("Audio error playing sparkle:", e);
    }
  }

  // Synthesize firework explosion & crackle
  public playFirework() {
    try {
      this.initCtx();
      if (!this.ctx || this.isMuted) return;

      const now = this.ctx.currentTime;
      
      // Explosion bass boom
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      
      osc.type = "triangle";
      osc.frequency.setValueAtTime(100, now);
      osc.frequency.exponentialRampToValueAtTime(10, now + 0.35);
      
      gain.gain.setValueAtTime(0.6, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.4);
      
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.45);

      // Crackling embers (staggered tiny pops)
      for (let i = 0; i < 12; i++) {
        const delay = 0.15 + Math.random() * 0.4;
        const snapTime = now + delay;
        const snapOsc = this.ctx.createOscillator();
        const snapGain = this.ctx.createGain();
        
        snapOsc.type = "sine";
        snapOsc.frequency.setValueAtTime(2000 + Math.random() * 1500, snapTime);
        
        snapGain.gain.setValueAtTime(0.06, snapTime);
        snapGain.gain.exponentialRampToValueAtTime(0.001, snapTime + 0.02);
        
        snapOsc.connect(snapGain);
        snapGain.connect(this.ctx.destination);
        snapOsc.start(snapTime);
        snapOsc.stop(snapTime + 0.03);
      }
    } catch (e) {
      console.warn("Audio error playing firework:", e);
    }
  }

  // Synthesize blow wind sound
  public playBlow() {
    try {
      this.initCtx();
      if (!this.ctx || this.isMuted) return;

      const now = this.ctx.currentTime;
      const duration = 0.6;
      
      // White noise buffer
      const bufferSize = this.ctx.sampleRate * duration;
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      
      const noise = this.ctx.createBufferSource();
      noise.buffer = buffer;
      
      const filter = this.ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(300, now);
      filter.frequency.exponentialRampToValueAtTime(120, now + duration);
      filter.Q.setValueAtTime(3.0, now);
      
      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.4, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
      
      noise.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);
      noise.start(now);
    } catch (e) {
      console.warn("Audio error playing blow:", e);
    }
  }

  // Synthesizer background arpeggiator / melody
  public startBirthdayMusic() {
    if (this.backgroundLoopInterval) return;

    try {
      this.initCtx();
      if (!this.ctx) return;

      let timeCursor = this.ctx.currentTime + 0.2;
      let loopCount = 0;

      const scheduleNextNotes = () => {
        if (!this.ctx || this.isMuted) return;
        
        const tempo = 0.5; // seconds per beat
        const lookAhead = 1.0; // schedule 1 second ahead
        
        while (timeCursor < this.ctx.currentTime + lookAhead) {
          const item = this.melody[this.currentNoteIndex];
          const beatDuration = item.dur * tempo;
          
          // 1. Play melody note
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          
          // Soft warm sine mixed with a triangle vibe
          osc.type = "triangle";
          osc.frequency.setValueAtTime(item.freq, timeCursor);
          
          // Soft envelope
          gain.gain.setValueAtTime(0, timeCursor);
          gain.gain.linearRampToValueAtTime(0.08, timeCursor + 0.05); // Attack
          gain.gain.exponentialRampToValueAtTime(0.001, timeCursor + beatDuration - 0.02); // Decay
          
          // Add subtle delay/echo using another gain channel if desired
          // For simplicity, connect to our bgGainNode
          osc.connect(gain);
          gain.connect(this.bgGainNode!);
          
          osc.start(timeCursor);
          osc.stop(timeCursor + beatDuration);

          // 2. Play chord accompaniment on G, D, C root notes (very softly in lower octave)
          if (this.currentNoteIndex % 3 === 0) {
            const chordIndex = Math.floor(this.currentNoteIndex / 3) % this.accompaniment.length;
            const accompItem = this.accompaniment[chordIndex];
            
            const bassOsc = this.ctx.createOscillator();
            const bassGain = this.ctx.createGain();
            
            bassOsc.type = "sine";
            // 1 octave down
            bassOsc.frequency.setValueAtTime(accompItem.freq / 2, timeCursor);
            
            bassGain.gain.setValueAtTime(0, timeCursor);
            bassGain.gain.linearRampToValueAtTime(0.04, timeCursor + 0.1);
            bassGain.gain.exponentialRampToValueAtTime(0.001, timeCursor + beatDuration * 1.5);
            
            bassOsc.connect(bassGain);
            bassGain.connect(this.bgGainNode!);
            bassOsc.start(timeCursor);
            bassOsc.stop(timeCursor + beatDuration * 1.5);
          }

          timeCursor += beatDuration;
          this.currentNoteIndex = (this.currentNoteIndex + 1) % this.melody.length;
        }
      };

      // Poll frequently to keep background buffer filled smoothly
      this.backgroundLoopInterval = setInterval(scheduleNextNotes, 200);
    } catch (e) {
      console.warn("Could not start synthesizer loop:", e);
    }
  }

  public stopBirthdayMusic() {
    if (this.backgroundLoopInterval) {
      clearInterval(this.backgroundLoopInterval);
      this.backgroundLoopInterval = null;
    }
  }
}

export const audio = new BirthdayAudioEngine();
