/**
 * ECLIPTICA MUSIC PLAYER - TypeScript Application
 * Version: 3.0 | Full TypeScript Implementation
 * Interactive Music Player with Playlist, Visualizer, EQ, and Advanced Features
 */

// ============================================================================
// INTERFACES AND TYPES
// ============================================================================

interface Song {
  id: string;
  title: string;
  artist: string;
  cover: string;
  url: string;
  duration: number;
  genre: string;
  year: number;
  playCount: number;
}

interface Playlist {
  id: string;
  name: string;
  songs: Song[];
  createdAt: Date;
}

interface EqualizerBand {
  frequency: number;
  gain: number;
}

// ============================================================================
// PLAYLIST DATA
// ============================================================================

const DEFAULT_SONGS: Song[] = [
  {
    id: '1',
    title: 'Midnight Echoes',
    artist: 'Luna Veil',
    cover: 'https://picsum.photos/id/104/500/500',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    duration: 0,
    genre: 'Electronic',
    year: 2024,
    playCount: 0
  },
  {
    id: '2',
    title: 'Neon Dreams',
    artist: 'Aurora Wave',
    cover: 'https://picsum.photos/id/106/500/500',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    duration: 0,
    genre: 'Synthwave',
    year: 2023,
    playCount: 0
  },
  {
    id: '3',
    title: 'Stellar Drift',
    artist: 'Cosmic Echo',
    cover: 'https://picsum.photos/id/107/500/500',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    duration: 0,
    genre: 'Ambient',
    year: 2024,
    playCount: 0
  },
  {
    id: '4',
    title: 'Velocity',
    artist: 'Photon Pulse',
    cover: 'https://picsum.photos/id/108/500/500',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
    duration: 0,
    genre: 'Drum & Bass',
    year: 2023,
    playCount: 0
  },
  {
    id: '5',
    title: 'Silent Horizon',
    artist: 'Deep Space',
    cover: 'https://picsum.photos/id/109/500/500',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3',
    duration: 0,
    genre: 'Chillout',
    year: 2024,
    playCount: 0
  },
  {
    id: '6',
    title: 'Electric Garden',
    artist: 'Neon Pulse',
    cover: 'https://picsum.photos/id/110/500/500',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3',
    duration: 0,
    genre: 'House',
    year: 2023,
    playCount: 0
  },
  {
    id: '7',
    title: 'Lost Frequencies',
    artist: 'Echo Vector',
    cover: 'https://picsum.photos/id/111/500/500',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3',
    duration: 0,
    genre: 'Downtempo',
    year: 2024,
    playCount: 0
  },
  {
    id: '8',
    title: 'Galactic Highway',
    artist: 'Stellar Drive',
    cover: 'https://picsum.photos/id/112/500/500',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3',
    duration: 0,
    genre: 'Rock',
    year: 2023,
    playCount: 0
  }
];

// ============================================================================
// MUSIC PLAYER CLASS
// ============================================================================

class MusicPlayer {
  // DOM Elements
  private audio: HTMLAudioElement;
  private playPauseBtn: HTMLElement;
  private playPauseIcon: HTMLElement;
  private prevBtn: HTMLElement;
  private nextBtn: HTMLElement;
  private shuffleBtn: HTMLElement;
  private repeatBtn: HTMLElement;
  private repeatIcon: HTMLElement;
  private progressBarBg: HTMLElement;
  private progressFill: HTMLElement;
  private progressHandle: HTMLElement;
  private progressBuffer: HTMLElement;
  private currentTimeEl: HTMLElement;
  private durationTimeEl: HTMLElement;
  private songTitleEl: HTMLElement;
  private artistNameEl: HTMLElement;
  private albumCoverEl: HTMLImageElement;
  private vinylDisc: HTMLElement;
  private volumeSliderBg: HTMLElement;
  private volumeFill: HTMLElement;
  private volumeHandle: HTMLElement;
  private volumeIcon: HTMLElement;
  private volumeValue: HTMLElement;
  private visualizerCanvas: HTMLCanvasElement;
  private visualizerCtx: CanvasRenderingContext2D | null;
  private queueListEl: HTMLElement;
  private favoritesListEl: HTMLElement;
  private queueCountEl: HTMLElement;
  private favoritesCountEl: HTMLElement;
  private toastMsg: HTMLElement;
  private speedBtn: HTMLElement;
  private speedMenu: HTMLElement;
  private songGlowPulse: HTMLElement;
  private npTitle: HTMLElement;
  private npArtist: HTMLElement;
  private npPlayPause: HTMLElement;
  private favoriteBtn: HTMLElement;
  private playCountBadge: HTMLElement;
  private sleepTimerStatus: HTMLElement;

  // State Variables
  private playlist: Song[] = [];
  private queue: Song[] = [];
  private favorites: Song[] = [];
  private currentIndex: number = 0;
  private isPlaying: boolean = false;
  private isShuffled: boolean = false;
  private repeatMode: 'off' | 'all' | 'one' = 'off';
  private currentVolume: number = 0.8;
  private animationFrameId: number | null = null;
  private audioContext: AudioContext | null = null;
  private sourceNode: MediaElementAudioSourceNode | null = null;
  private analyserNode: AnalyserNode | null = null;
  private gainNode: GainNode | null = null;
  private eqBands: EqualizerBand[] = [];
  private isEqEnabled: boolean = false;
  private sleepTimer: number | null = null;
  private sleepTimerEndTime: number | null = null;
  private currentTheme: 'dark' | 'light' = 'dark';
  private searchQuery: string = '';

  constructor() {
    // Initialize DOM Elements
    this.audio = document.getElementById('audioPlayer') as HTMLAudioElement;
    this.playPauseBtn = document.getElementById('playPauseBtn')!;
    this.playPauseIcon = document.getElementById('playPauseIcon')!;
    this.prevBtn = document.getElementById('prevBtn')!;
    this.nextBtn = document.getElementById('nextBtn')!;
    this.shuffleBtn = document.getElementById('shuffleBtn')!;
    this.repeatBtn = document.getElementById('repeatBtn')!;
    this.repeatIcon = document.getElementById('repeatIcon')!;
    this.progressBarBg = document.getElementById('progressBarBg')!;
    this.progressFill = document.getElementById('progressFill')!;
    this.progressHandle = document.getElementById('progressHandle')!;
    this.progressBuffer = document.getElementById('progressBuffer')!;
    this.currentTimeEl = document.getElementById('currentTime')!;
    this.durationTimeEl = document.getElementById('durationTime')!;
    this.songTitleEl = document.getElementById('songTitle')!;
    this.artistNameEl = document.getElementById('artistName')!;
    this.albumCoverEl = document.getElementById('albumCover') as HTMLImageElement;
    this.vinylDisc = document.getElementById('vinylDisc')!;
    this.volumeSliderBg = document.getElementById('volumeSliderBg')!;
    this.volumeFill = document.getElementById('volumeFill')!;
    this.volumeHandle = document.getElementById('volumeHandle')!;
    this.volumeIcon = document.getElementById('volumeIcon')!;
    this.volumeValue = document.getElementById('volumeValue')!;
    this.visualizerCanvas = document.getElementById('audioVisualizer') as HTMLCanvasElement;
    this.visualizerCtx = this.visualizerCanvas.getContext('2d');
    this.queueListEl = document.getElementById('queueList')!;
    this.favoritesListEl = document.getElementById('favoritesList')!;
    this.queueCountEl = document.getElementById('queueCount')!;
    this.favoritesCountEl = document.getElementById('favoritesCount')!;
    this.toastMsg = document.getElementById('toastMsg')!;
    this.speedBtn = document.getElementById('speedBtn')!;
    this.speedMenu = document.getElementById('speedMenu')!;
    this.songGlowPulse = document.getElementById('songGlowPulse')!;
    this.npTitle = document.getElementById('npTitle')!;
    this.npArtist = document.getElementById('npArtist')!;
    this.npPlayPause = document.getElementById('npPlayPause')!;
    this.favoriteBtn = document.getElementById('favoriteBtn')!;
    this.playCountBadge = document.getElementById('playCountBadge')!;
    this.sleepTimerStatus = document.getElementById('sleepTimerStatus')!;

    // Initialize data
    this.playlist = [...DEFAULT_SONGS];
    this.queue = [...DEFAULT_SONGS];
    this.loadFavorites();
    this.loadTheme();
    this.initEqualizer();

    // Initialize event listeners
    this.initEventListeners();
    this.loadSong(0);
    this.setupAudioContext();
    this.startTimeUpdate();
    this.initParticleSystem();
  }

  // ============================================================================
  // INITIALIZATION METHODS
  // ============================================================================

  private initEventListeners(): void {
    this.playPauseBtn.addEventListener('click', () => this.togglePlayPause());
    this.prevBtn.addEventListener('click', () => this.previousSong());
    this.nextBtn.addEventListener('click', () => this.nextSong());
    this.shuffleBtn.addEventListener('click', () => this.toggleShuffle());
    this.repeatBtn.addEventListener('click', () => this.toggleRepeat());
    this.progressBarBg.addEventListener('click', (e) => this.seekProgress(e));
    this.volumeSliderBg.addEventListener('click', (e) => this.seekVolume(e));
    this.audio.addEventListener('timeupdate', () => this.updateProgress());
    this.audio.addEventListener('loadedmetadata', () => this.onMetadataLoaded());
    this.audio.addEventListener('ended', () => this.onSongEnded());
    this.audio.addEventListener('canplay', () => this.onCanPlay());
    this.volumeIcon.addEventListener('click', () => this.toggleMute());
    
    // Queue panel
    document.getElementById('queueToggleBtn')?.addEventListener('click', () => this.toggleQueuePanel());
    document.getElementById('closeQueueBtn')?.addEventListener('click', () => this.closeQueuePanel());
    document.getElementById('clearQueueBtn')?.addEventListener('click', () => this.clearQueue());
    document.getElementById('saveQueueBtn')?.addEventListener('click', () => this.saveQueue());
    document.getElementById('loadDefaultQueueBtn')?.addEventListener('click', () => this.resetQueue());
    document.getElementById('exportQueueBtn')?.addEventListener('click', () => this.exportQueue());
    
    // Search
    const searchInput = document.getElementById('queueSearchInput') as HTMLInputElement;
    searchInput?.addEventListener('input', (e) => {
      this.searchQuery = (e.target as HTMLInputElement).value.toLowerCase();
      this.renderQueue();
    });
    
    // Favorites panel
    document.getElementById('favoriteBtn')?.addEventListener('click', () => this.toggleFavorite());
    document.getElementById('closeFavoritesBtn')?.addEventListener('click', () => this.closeFavoritesPanel());
    
    // Speed control
    this.speedBtn.addEventListener('click', () => this.speedMenu.classList.toggle('show'));
    document.querySelectorAll('.speed-menu button').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const speed = parseFloat((e.target as HTMLElement).dataset.speed || '1');
        this.setPlaybackSpeed(speed);
        this.speedMenu.classList.remove('show');
      });
    });
    
    // Theme toggle
    document.getElementById('themeToggleBtn')?.addEventListener('click', () => this.toggleTheme());
    
    // Fullscreen
    document.getElementById('fullscreenBtn')?.addEventListener('click', () => this.toggleFullscreen());
    
    // Equalizer
    document.getElementById('toggleEqBtn')?.addEventListener('click', () => this.toggleEqPanel());
    document.getElementById('resetEqBtn')?.addEventListener('click', () => this.resetEqualizer());
    document.getElementById('closeEqBtn')?.addEventListener('click', () => this.closeEqPanel());
    
    // Sleep timer
    document.getElementById('sleepTimerBtn')?.addEventListener('click', () => this.showSleepTimer());
    document.getElementById('closeSleepTimerBtn')?.addEventListener('click', () => this.hideSleepTimer());
    document.querySelectorAll('.sleep-timer-options button').forEach(btn => {
      if (btn.id !== 'cancelSleepTimer') {
        btn.addEventListener('click', (e) => {
          const minutes = parseInt((e.target as HTMLElement).dataset.minutes || '0');
          this.setSleepTimer(minutes);
        });
      }
    });
    document.getElementById('cancelSleepTimer')?.addEventListener('click', () => this.cancelSleepTimer());
    
    // Context menu
    document.addEventListener('contextmenu', (e) => this.handleContextMenu(e));
    document.addEventListener('click', () => this.hideContextMenu());
    
    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => this.handleKeyboardShortcuts(e));
    
    // Now playing bar
    this.npPlayPause.addEventListener('click', () => this.togglePlayPause());
    document.getElementById('npPrev')?.addEventListener('click', () => this.previousSong());
    document.getElementById('npNext')?.addEventListener('click', () => this.nextSong());
    document.getElementById('npQueueToggle')?.addEventListener('click', () => this.toggleQueuePanel());
    
    // Close panels on outside click
    document.addEventListener('click', (e) => {
      const target = e.target as HTMLElement;
      if (!target.closest('.queue-panel') && !target.closest('#queueToggleBtn') && !target.closest('.np-queue-toggle')) {
        this.closeQueuePanel();
      }
      if (!target.closest('.favorites-panel') && !target.closest('#favoriteBtn')) {
        this.closeFavoritesPanel();
      }
      if (!target.closest('.eq-panel') && !target.closest('#toggleEqBtn')) {
        this.closeEqPanel();
      }
    });
  }

  private setupAudioContext(): void {
    try {
      this.audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      this.sourceNode = this.audioContext.createMediaElementSource(this.audio);
      this.analyserNode = this.audioContext.createAnalyser();
      this.gainNode = this.audioContext.createGain();
      
      this.analyserNode.fftSize = 256;
      this.sourceNode.connect(this.gainNode);
      this.gainNode.connect(this.analyserNode);
      this.analyserNode.connect(this.audioContext.destination);
      
      this.startVisualizer();
    } catch (error) {
      console.warn('Web Audio API not supported');
    }
  }

  private initEqualizer(): void {
    const frequencies = [32, 64, 125, 250, 500, 1000, 2000, 4000, 8000, 16000];
    this.eqBands = frequencies.map(freq => ({ frequency: freq, gain: 0 }));
    
    const eqSliders = document.querySelectorAll('.eq-band input');
    eqSliders.forEach((slider, index) => {
      slider.addEventListener('input', (e) => {
        const value = parseFloat((e.target as HTMLInputElement).value);
        this.eqBands[index].gain = value;
        if (this.isEqEnabled) {
          this.applyEqualizer();
        }
      });
    });
  }

  private applyEqualizer(): void {
    if (!this.gainNode) return;
    // Simple EQ implementation using multiple biquad filters would be ideal
    // For brevity, we're adjusting overall gain based on EQ settings
    const totalGain = this.eqBands.reduce((sum, band) => sum + band.gain, 0);
    const avgGain = totalGain / this.eqBands.length;
    const gainValue = Math.pow(10, avgGain / 20);
    this.gainNode.gain.value = gainValue * this.currentVolume;
  }

  private startVisualizer(): void {
    if (!this.analyserNode || !this.visualizerCtx) return;
    
    const dataArray = new Uint8Array(this.analyserNode.frequencyBinCount);
    
    const draw = () => {
      if (!this.isPlaying) {
        this.animationFrameId = requestAnimationFrame(draw);
        return;
      }
      
      this.analyserNode!.getByteFrequencyData(dataArray);
      this.visualizerCtx!.clearRect(0, 0, this.visualizerCanvas.width, this.visualizerCanvas.height);
      
      const barWidth = this.visualizerCanvas.width / dataArray.length;
      let x = 0;
      
      for (let i = 0; i < dataArray.length; i++) {
        const barHeight = dataArray[i] / 2;
        const gradient = this.visualizerCtx!.createLinearGradient(0, this.visualizerCanvas.height, 0, this.visualizerCanvas.height - barHeight);
        gradient.addColorStop(0, '#c084fc');
        gradient.addColorStop(1, '#a855f7');
        
        this.visualizerCtx!.fillStyle = gradient;
        this.visualizerCtx!.fillRect(x, this.visualizerCanvas.height - barHeight, barWidth - 1, barHeight);
        x += barWidth;
      }
      
      this.animationFrameId = requestAnimationFrame(draw);
    };
    
    draw();
  }

  private initParticleSystem(): void {
    const canvas = document.getElementById('particleCanvas') as HTMLCanvasElement;
    if (!canvas) return;
    
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    const particles: Array<{x: number; y: number; radius: number; alpha: number; vx: number; vy: number}> = [];
    
    for (let i = 0; i < 50; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 3 + 1,
        alpha: Math.random() * 0.5,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.3
      });
    }
    
    const animateParticles = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
        
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(192, 132, 252, ${p.alpha})`;
        ctx.fill();
      });
      
      requestAnimationFrame(animateParticles);
    };
    
    animateParticles();
    
    window.addEventListener('resize', () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    });
  }

  // ============================================================================
  // CORE PLAYER METHODS
  // ============================================================================

  private loadSong(index: number): void {
    if (index < 0) index = 0;
    if (index >= this.queue.length) index = 0;
    
    this.currentIndex = index;
    const song = this.queue[this.currentIndex];
    
    if (!song) return;
    
    this.songTitleEl.textContent = song.title;
    this.artistNameEl.textContent = song.artist;
    this.albumCoverEl.src = song.cover;
    this.npTitle.textContent = song.title;
    this.npArtist.textContent = song.artist;
    
    this.audio.src = song.url;
    this.audio.load();
    
    this.updatePlayCount(song.id);
    this.checkFavoriteStatus(song.id);
    
    this.showToast(`Now playing: ${song.title}`);
  }

  private togglePlayPause(): void {
    if (this.isPlaying) {
      this.audio.pause();
      this.isPlaying = false;
      this.playPauseIcon.className = 'fas fa-play';
      this.npPlayPause.innerHTML = '<i class="fas fa-play"></i>';
      this.vinylDisc.classList.remove('spinning');
      this.songGlowPulse.classList.remove('active');
    } else {
      this.audio.play();
      this.isPlaying = true;
      this.playPauseIcon.className = 'fas fa-pause';
      this.npPlayPause.innerHTML = '<i class="fas fa-pause"></i>';
      this.vinylDisc.classList.add('spinning');
      this.songGlowPulse.classList.add('active');
      
      if (this.audioContext?.state === 'suspended') {
        this.audioContext.resume();
      }
    }
  }

  private previousSong(): void {
    if (this.currentIndex > 0) {
      this.loadSong(this.currentIndex - 1);
    } else {
      this.loadSong(this.queue.length - 1);
    }
    if (this.isPlaying) {
      this.audio.play();
    }
  }

  private nextSong(): void {
    if (this.currentIndex < this.queue.length - 1) {
      this.loadSong(this.currentIndex + 1);
    } else if (this.repeatMode === 'all') {
      this.loadSong(0);
    } else {
      this.loadSong(0);
      this.togglePlayPause();
    }
    if (this.isPlaying) {
      this.audio.play();
    }
  }

  private onSongEnded(): void {
    if (this.repeatMode === 'one') {
      this.audio.currentTime = 0;
      this.audio.play();
    } else {
      this.nextSong();
    }
  }

  private seekProgress(e: MouseEvent): void {
    const rect = this.progressBarBg.getBoundingClientRect();
    const percent = (e.clientX - rect.left) / rect.width;
    this.audio.currentTime = percent * this.audio.duration;
  }

  private updateProgress(): void {
    if (this.audio.duration) {
      const percent = (this.audio.currentTime / this.audio.duration) * 100;
      this.progressFill.style.width = `${percent}%`;
      this.progressHandle.style.left = `${percent}%`;
      this.currentTimeEl.textContent = this.formatTime(this.audio.currentTime);
    }
  }

  private seekVolume(e: MouseEvent): void {
    const rect = this.volumeSliderBg.getBoundingClientRect();
    let percent = (e.clientX - rect.left) / rect.width;
    percent = Math.max(0, Math.min(1, percent));
    this.currentVolume = percent;
    this.audio.volume = this.currentVolume;
    this.updateVolumeUI();
  }

  private updateVolumeUI(): void {
    const percent = this.currentVolume * 100;
    this.volumeFill.style.width = `${percent}%`;
    this.volumeHandle.style.left = `${percent}%`;
    this.volumeValue.textContent = `${Math.round(percent)}%`;
    
    if (this.currentVolume === 0) {
      this.volumeIcon.className = 'fas fa-volume-mute';
    } else if (this.currentVolume < 0.5) {
      this.volumeIcon.className = 'fas fa-volume-down';
    } else {
      this.volumeIcon.className = 'fas fa-volume-up';
    }
    
    if (this.gainNode && !this.isEqEnabled) {
      this.gainNode.gain.value = this.currentVolume;
    }
  }

  private toggleMute(): void {
    if (this.audio.volume > 0) {
      this.audio.volume = 0;
      this.currentVolume = 0;
    } else {
      this.audio.volume = 0.8;
      this.currentVolume = 0.8;
    }
    this.updateVolumeUI();
  }

  private toggleShuffle(): void {
    this.isShuffled = !this.isShuffled;
    this.shuffleBtn.classList.toggle('active', this.isShuffled);
    if (this.isShuffled) {
      this.shuffleQueue();
      this.showToast('Shuffle mode ON');
    } else {
      this.restoreQueue();
      this.showToast('Shuffle mode OFF');
    }
  }

  private shuffleQueue(): void {
    const currentSong = this.queue[this.currentIndex];
    const shuffled = [...this.queue];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    const newIndex = shuffled.findIndex(s => s.id === currentSong.id);
    this.queue = shuffled;
    this.currentIndex = newIndex >= 0 ? newIndex : 0;
    this.renderQueue();
  }

  private restoreQueue(): void {
    this.queue = [...this.playlist];
    this.currentIndex = this.queue.findIndex(s => s.id === this.queue[this.currentIndex]?.id);
    if (this.currentIndex === -1) this.currentIndex = 0;
    this.renderQueue();
  }

  private toggleRepeat(): void {
    const modes: Array<'off' | 'all' | 'one'> = ['off', 'all', 'one'];
    const currentIdx = modes.indexOf(this.repeatMode);
    this.repeatMode = modes[(currentIdx + 1) % 3];
    
    this.repeatIcon.className = 'fas fa-repeat';
    if (this.repeatMode === 'one') {
      this.repeatIcon.classList.add('repeat-one');
      this.repeatIcon.style.transform = 'rotate(90deg)';
      this.showToast('Repeat: One song');
    } else if (this.repeatMode === 'all') {
      this.repeatIcon.classList.remove('repeat-one');
      this.repeatIcon.style.transform = 'none';
      this.showToast('Repeat: All songs');
    } else {
      this.repeatIcon.classList.remove('repeat-one');
      this.repeatIcon.style.transform = 'none';
      this.showToast('Repeat: Off');
    }
  }

  private setPlaybackSpeed(speed: number): void {
    this.audio.playbackRate = speed;
    this.speedBtn.textContent = `${speed}x`;
    this.showToast(`Playback speed: ${speed}x`);
  }

  private onMetadataLoaded(): void {
    this.durationTimeEl.textContent = this.formatTime(this.audio.duration);
  }

  private onCanPlay(): void {
    // Buffering indicator can be hidden here
  }

  private formatTime(seconds: number): string {
    if (isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  }

  private startTimeUpdate(): void {
    setInterval(() => {
      const now = new Date();
      const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      const timeDisplay = document.getElementById('currentTimeDisplay');
      if (timeDisplay) {
        timeDisplay.querySelector('span')!.textContent = timeStr;
      }
    }, 1000);
  }

  // ============================================================================
  // QUEUE MANAGEMENT
  // ============================================================================

  private renderQueue(): void {
    let filteredQueue = [...this.queue];
    if (this.searchQuery) {
      filteredQueue = filteredQueue.filter(song => 
        song.title.toLowerCase().includes(this.searchQuery) || 
        song.artist.toLowerCase().includes(this.searchQuery)
      );
    }
    
    this.queueListEl.innerHTML = '';
    filteredQueue.forEach((song, idx) => {
      const originalIdx = this.queue.findIndex(s => s.id === song.id);
      const item = document.createElement('div');
      item.className = `queue-item ${originalIdx === this.currentIndex ? 'active' : ''}`;
      item.innerHTML = `
        <div class="queue-item-art">
          <img src="${song.cover}" style="width:45px;height:45px;border-radius:8px;object-fit:cover;" alt="">
        </div>
        <div class="queue-item-info">
          <div class="queue-item-title">${song.title}</div>
          <div class="queue-item-artist">${song.artist}</div>
        </div>
        <div class="queue-item-actions">
          <button class="play-queue-item" data-idx="${originalIdx}"><i class="fas fa-play"></i></button>
          <button class="remove-queue-item" data-idx="${originalIdx}"><i class="fas fa-trash"></i></button>
        </div>
      `;
      
      item.querySelector('.play-queue-item')?.addEventListener('click', (e) => {
        e.stopPropagation();
        this.loadSong(originalIdx);
        if (!this.isPlaying) this.togglePlayPause();
      });
      
      item.querySelector('.remove-queue-item')?.addEventListener('click', (e) => {
        e.stopPropagation();
        this.removeFromQueue(originalIdx);
      });
      
      this.queueListEl.appendChild(item);
    });
    
    this.queueCountEl.textContent = this.queue.length.toString();
  }

  private removeFromQueue(index: number): void {
    if (index < this.currentIndex) {
      this.currentIndex--;
    } else if (index === this.currentIndex) {
      const wasPlaying = this.isPlaying;
      this.queue.splice(index, 1);
      if (this.queue.length === 0) {
        this.currentIndex = -1;
        this.togglePlayPause();
      } else {
        this.currentIndex = Math.min(this.currentIndex, this.queue.length - 1);
        this.loadSong(this.currentIndex);
        if (wasPlaying) this.audio.play();
      }
      this.renderQueue();
      return;
    }
    this.queue.splice(index, 1);
    this.renderQueue();
  }

  private clearQueue(): void {
    this.queue = [];
    this.currentIndex = -1;
    this.togglePlayPause();
    this.renderQueue();
    this.showToast('Queue cleared');
  }

  private saveQueue(): void {
    localStorage.setItem('ecliptica_queue', JSON.stringify(this.queue));
    this.showToast('Queue saved!');
  }

  private resetQueue(): void {
    this.queue = [...this.playlist];
    this.currentIndex = 0;
    this.loadSong(0);
    this.renderQueue();
    this.showToast('Queue reset to default');
  }

  private exportQueue(): void {
    const dataStr = JSON.stringify(this.queue, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ecliptica_queue_${new Date().toISOString()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    this.showToast('Queue exported!');
  }

  // ============================================================================
  // FAVORITES MANAGEMENT
  // ============================================================================

  private loadFavorites(): void {
    const saved = localStorage.getItem('ecliptica_favorites');
    if (saved) {
      this.favorites = JSON.parse(saved);
    }
    this.renderFavorites();
  }

  private saveFavorites(): void {
    localStorage.setItem('ecliptica_favorites', JSON.stringify(this.favorites));
    this.favoritesCountEl.textContent = this.favorites.length.toString();
  }

  private renderFavorites(): void {
    this.favoritesListEl.innerHTML = '';
    this.favorites.forEach(song => {
      const item = document.createElement('div');
      item.className = 'favorite-item';
      item.innerHTML = `
        <div class="queue-item-art">
          <img src="${song.cover}" style="width:45px;height:45px;border-radius:8px;object-fit:cover;" alt="">
        </div>
        <div class="queue-item-info">
          <div class="queue-item-title">${song.title}</div>
          <div class="queue-item-artist">${song.artist}</div>
        </div>
        <div class="queue-item-actions">
          <button class="play-favorite" data-id="${song.id}"><i class="fas fa-play"></i></button>
          <button class="remove-favorite" data-id="${song.id}"><i class="fas fa-heart-broken"></i></button>
        </div>
      `;
      
      item.querySelector('.play-favorite')?.addEventListener('click', () => {
        const queueIdx = this.queue.findIndex(s => s.id === song.id);
        if (queueIdx !== -1) {
          this.loadSong(queueIdx);
          if (!this.isPlaying) this.togglePlayPause();
        } else {
          this.queue.unshift(song);
          this.loadSong(0);
          this.renderQueue();
          if (!this.isPlaying) this.togglePlayPause();
        }
      });
      
      item.querySelector('.remove-favorite')?.addEventListener('click', () => {
        this.removeFavorite(song.id);
      });
      
      this.favoritesListEl.appendChild(item);
    });
    this.favoritesCountEl.textContent = this.favorites.length.toString();
  }

  private toggleFavorite(): void {
    const currentSong = this.queue[this.currentIndex];
    if (!currentSong) return;
    
    const exists = this.favorites.some(s => s.id === currentSong.id);
    if (exists) {
      this.removeFavorite(currentSong.id);
      this.showToast(`Removed from favorites: ${currentSong.title}`);
    } else {
      this.favorites.push(currentSong);
      this.saveFavorites();
      this.renderFavorites();
      this.favoriteBtn.innerHTML = '<i class="fas fa-heart"></i>';
      this.showToast(`Added to favorites: ${currentSong.title}`);
    }
  }

  private removeFavorite(songId: string): void {
    this.favorites = this.favorites.filter(s => s.id !== songId);
    this.saveFavorites();
    this.renderFavorites();
    this.checkFavoriteStatus(songId);
  }

  private checkFavoriteStatus(songId: string): void {
    const isFavorite = this.favorites.some(s => s.id === songId);
    this.favoriteBtn.innerHTML = isFavorite ? '<i class="fas fa-heart"></i>' : '<i class="far fa-heart"></i>';
  }

  private updatePlayCount(songId: string): void {
    const song = this.playlist.find(s => s.id === songId);
    if (song) {
      song.playCount++;
      const totalPlays = this.playlist.reduce((sum, s) => sum + s.playCount, 0);
      this.playCountBadge.innerHTML = `<i class="fas fa-play"></i> ${totalPlays}`;
    }
  }

  // ============================================================================
  // UI PANEL CONTROLS
  // ============================================================================

  private toggleQueuePanel(): void {
    document.getElementById('queuePanel')?.classList.toggle('open');
    this.closeFavoritesPanel();
    this.closeEqPanel();
  }

  private closeQueuePanel(): void {
    document.getElementById('queuePanel')?.classList.remove('open');
  }

  private toggleFavoritesPanel(): void {
    document.getElementById('favoritesPanel')?.classList.toggle('open');
    this.closeQueuePanel();
    this.closeEqPanel();
  }

  private closeFavoritesPanel(): void {
    document.getElementById('favoritesPanel')?.classList.remove('open');
  }

  private toggleEqPanel(): void {
    document.getElementById('eqPanel')?.classList.toggle('open');
    this.closeQueuePanel();
    this.closeFavoritesPanel();
  }

  private closeEqPanel(): void {
    document.getElementById('eqPanel')?.classList.remove('open');
  }

  private resetEqualizer(): void {
    const sliders = document.querySelectorAll('.eq-band input');
    sliders.forEach(slider => {
      (slider as HTMLInputElement).value = '0';
    });
    this.eqBands.forEach(band => band.gain = 0);
    if (this.isEqEnabled) {
      this.applyEqualizer();
    }
    this.showToast('Equalizer reset');
  }

  // ============================================================================
  // THEME & UI
  // ============================================================================

  private toggleTheme(): void {
    this.currentTheme = this.currentTheme === 'dark' ? 'light' : 'dark';
    document.body.setAttribute('data-theme', this.currentTheme);
    localStorage.setItem('ecliptica_theme', this.currentTheme);
    const themeBtn = document.getElementById('themeToggleBtn')?.querySelector('i');
    if (themeBtn) {
      themeBtn.className = this.currentTheme === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
    }
    this.showToast(`${this.currentTheme === 'dark' ? 'Dark' : 'Light'} mode activated`);
  }

  private loadTheme(): void {
    const saved = localStorage.getItem('ecliptica_theme') as 'dark' | 'light' | null;
    if (saved) {
      this.currentTheme = saved;
      document.body.setAttribute('data-theme', saved);
    }
  }

  private toggleFullscreen(): void {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      this.showToast('Fullscreen mode');
    } else {
      document.exitFullscreen();
    }
  }

  // ============================================================================
  // SLEEP TIMER
  // ============================================================================

  private showSleepTimer(): void {
    document.getElementById('sleepTimerPanel')!.style.display = 'block';
  }

  private hideSleepTimer(): void {
    document.getElementById('sleepTimerPanel')!.style.display = 'none';
  }

  private setSleepTimer(minutes: number): void {
    if (this.sleepTimer) {
      clearTimeout(this.sleepTimer);
    }
    
    this.sleepTimerEndTime = Date.now() + minutes * 60 * 1000;
    this.sleepTimer = window.setTimeout(() => {
      this.togglePlayPause();
      this.showToast('Sleep timer: Player paused');
      this.sleepTimerStatus.textContent = '';
      this.sleepTimer = null;
      this.sleepTimerEndTime = null;
    }, minutes * 60 * 1000);
    
    this.showToast(`Sleep timer set for ${minutes} minutes`);
    this.updateSleepTimerDisplay();
    this.hideSleepTimer();
  }

  private updateSleepTimerDisplay(): void {
    if (!this.sleepTimerEndTime) {
      this.sleepTimerStatus.textContent = '';
      return;
    }
    
    const interval = setInterval(() => {
      if (!this.sleepTimerEndTime) {
        clearInterval(interval);
        return;
      }
      const remaining = Math.max(0, this.sleepTimerEndTime - Date.now());
      const minutes = Math.floor(remaining / 60000);
      const seconds = Math.floor((remaining % 60000) / 1000);
      this.sleepTimerStatus.textContent = `Sleeping in: ${minutes}:${seconds.toString().padStart(2, '0')}`;
      
      if (remaining <= 0) {
        clearInterval(interval);
      }
    }, 1000);
  }

  private cancelSleepTimer(): void {
    if (this.sleepTimer) {
      clearTimeout(this.sleepTimer);
      this.sleepTimer = null;
      this.sleepTimerEndTime = null;
      this.sleepTimerStatus.textContent = '';
      this.showToast('Sleep timer cancelled');
    }
    this.hideSleepTimer();
  }

  // ============================================================================
  // CONTEXT MENU & KEYBOARD
  // ============================================================================

  private handleContextMenu(e: MouseEvent): void {
    const target = e.target as HTMLElement;
    const queueItem = target.closest('.queue-item');
    if (queueItem) {
      e.preventDefault();
      const contextMenu = document.getElementById('contextMenu')!;
      contextMenu.style.display = 'block';
      contextMenu.style.left = `${e.clientX}px`;
      contextMenu.style.top = `${e.clientY}px`;
      
      const index = parseInt((queueItem.querySelector('.play-queue-item') as HTMLElement)?.dataset.idx || '-1');
      
      document.getElementById('contextPlayNext')!.onclick = () => {
        if (index > -1 && index !== this.currentIndex) {
          const song = this.queue[index];
          this.queue.splice(index, 1);
          this.queue.splice(this.currentIndex + 1, 0, song);
          this.renderQueue();
          this.showToast('Added to play next');
        }
        this.hideContextMenu();
      };
      
      document.getElementById('contextAddToQueue')!.onclick = () => {
        if (index > -1) {
          const song = this.queue[index];
          if (!this.favorites.some(s => s.id === song.id)) {
            this.favorites.push(song);
            this.saveFavorites();
            this.renderFavorites();
            this.showToast('Added to favorites');
          }
        }
        this.hideContextMenu();
      };
      
      document.getElementById('contextRemoveFromQueue')!.onclick = () => {
        if (index > -1) {
          this.removeFromQueue(index);
        }
        this.hideContextMenu();
      };
    } else {
      this.hideContextMenu();
    }
  }

  private hideContextMenu(): void {
    const contextMenu = document.getElementById('contextMenu')!;
    contextMenu.style.display = 'none';
  }

  private handleKeyboardShortcuts(e: KeyboardEvent): void {
    switch(e.code) {
      case 'Space':
        e.preventDefault();
        this.togglePlayPause();
        break;
      case 'ArrowRight':
        e.preventDefault();
        this.nextSong();
        break;
      case 'ArrowLeft':
        e.preventDefault();
        this.previousSong();
        break;
      case 'ArrowUp':
        e.preventDefault();
        this.currentVolume = Math.min(1, this.currentVolume + 0.05);
        this.audio.volume = this.currentVolume;
        this.updateVolumeUI();
        break;
      case 'ArrowDown':
        e.preventDefault();
        this.currentVolume = Math.max(0, this.currentVolume - 0.05);
        this.audio.volume = this.currentVolume;
        this.updateVolumeUI();
        break;
      case 'KeyF':
        this.toggleFavorite();
        break;
      case 'KeyE':
        this.toggleEqPanel();
        break;
      case 'KeyQ':
        this.toggleQueuePanel();
        break;
      case 'KeyS':
        this.toggleShuffle();
        break;
      case 'KeyR':
        this.toggleRepeat();
        break;
    }
  }

  // ============================================================================
  // UTILITIES
  // ============================================================================

  private showToast(message: string, duration: number = 2000): void {
    this.toastMsg.textContent = message;
    this.toastMsg.classList.add('show');
    setTimeout(() => {
      this.toastMsg.classList.remove('show');
    }, duration);
  }
}

// Initialize the application when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  new MusicPlayer();
});