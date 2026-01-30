/**
 * ArenaAudio - Final Stable Audio Engine
 * Handles preloading and playback of game audio effects.
 */

const SOUND_ASSETS = {
  roll: 'https://www.soundjay.com/misc/sounds/dice-roll-1.mp3',
  move: 'https://www.soundjay.com/buttons/sounds/button-16.mp3',
  win: 'https://assets.mixkit.co/active_storage/sfx/2016/2016-preview.mp3', // Premium clap/victory sound
  kill: 'https://www.soundjay.com/buttons/sounds/button-09.mp3',
  finish: 'https://www.soundjay.com/buttons/sounds/button-3.mp3',
  click: 'https://www.soundjay.com/buttons/sounds/button-11.mp3'
};

class SoundManager {
  private sounds: Map<string, HTMLAudioElement> = new Map();
  private isMuted: boolean = false;
  private volume: number = 0.5;
  private initialized: boolean = false;

  constructor() {}

  public init() {
    if (this.initialized) return;
    Object.entries(SOUND_ASSETS).forEach(([key, url]) => {
      const audio = new Audio(url);
      audio.preload = 'auto';
      this.sounds.set(key, audio);
    });
    this.initialized = true;
  }

  public play(name: keyof typeof SOUND_ASSETS) {
    if (this.isMuted) return;
    if (!this.initialized) this.init();

    const sound = this.sounds.get(name);
    if (sound) {
      sound.currentTime = 0;
      sound.volume = this.volume;
      sound.play().catch(() => {});
    }
  }

  public stop(name: keyof typeof SOUND_ASSETS) {
    const sound = this.sounds.get(name);
    if (sound) {
      sound.pause();
      sound.currentTime = 0;
    }
  }

  public setVolume(val: number) {
    this.volume = val / 100;
    this.sounds.forEach(s => s.volume = this.volume);
  }

  public getVolume() { return this.volume * 100; }

  public toggleMute() {
    this.isMuted = !this.isMuted;
    return this.isMuted;
  }

  public getMuteStatus() { return this.isMuted; }
}

export const soundManager = new SoundManager();
