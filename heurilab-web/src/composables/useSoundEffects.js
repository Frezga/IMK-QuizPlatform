import { ref } from 'vue'

const MUTE_STORAGE_KEY = 'heurilab_sfx_muted'

function readInitialMuted() {
  try {
    return localStorage.getItem(MUTE_STORAGE_KEY) === 'true'
  } catch {
    return false
  }
}

const isMuted = ref(readInitialMuted())
let audioCtx = null
let userInteracted = false
let unlockListenersAttached = false

function attachUnlockListeners() {
  if (unlockListenersAttached || typeof window === 'undefined') return
  unlockListenersAttached = true

  const markInteracted = () => {
    userInteracted = true
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {})
    }
    window.removeEventListener('pointerdown', markInteracted)
    window.removeEventListener('keydown', markInteracted)
  }

  window.addEventListener('pointerdown', markInteracted, { once: true, passive: true })
  window.addEventListener('keydown', markInteracted, { once: true, passive: true })
}

function getAudioContext() {
  if (typeof window === 'undefined') return null
  attachUnlockListeners()

  if (!userInteracted && !navigator.userActivation?.hasBeenActive) {
    return null
  }

  if (!audioCtx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext
    if (!AudioCtx) return null
    audioCtx = new AudioCtx()
  }

  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {})
  }

  return audioCtx
}

function playTone({
  freqStart,
  freqEnd = freqStart,
  duration = 0.12,
  delay = 0,
  type = 'sine',
  peakGain = 0.14,
}) {
  if (isMuted.value) return
  const ctx = getAudioContext()
  if (!ctx) return

  const now = ctx.currentTime + delay
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()

  osc.type = type
  osc.frequency.setValueAtTime(freqStart, now)
  if (freqEnd !== freqStart) {
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), now + duration)
  }

  // Envelope lembut agar bebas bunyi klik/pop
  gain.gain.setValueAtTime(0.0001, now)
  gain.gain.linearRampToValueAtTime(peakGain, now + 0.012)
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration)

  osc.connect(gain)
  gain.connect(ctx.destination)

  osc.start(now)
  osc.stop(now + duration + 0.02)
}

export function useSoundEffects() {
  attachUnlockListeners()

  function toggleMute() {
    userInteracted = true
    isMuted.value = !isMuted.value
    try {
      localStorage.setItem(MUTE_STORAGE_KEY, String(isMuted.value))
    } catch {
      // Abaikan error storage
    }
    if (!isMuted.value) {
      playClick()
    }
  }

  function playClick() {
    userInteracted = true
    playTone({
      freqStart: 440,
      duration: 0.045,
      type: 'sine',
      peakGain: 0.24,
    })
  }

  function playCorrect() {
    playTone({ freqStart: 523.25, duration: 0.13, delay: 0, type: 'triangle', peakGain: 0.34 })
    playTone({ freqStart: 659.25, duration: 0.22, delay: 0.09, type: 'sine', peakGain: 0.38 })
  }

  function playWrong() {
    playTone({
      freqStart: 329.63,
      freqEnd: 311.13,
      duration: 0.11,
      delay: 0,
      type: 'triangle',
      peakGain: 0.34,
    })
    playTone({
      freqStart: 261.63,
      freqEnd: 233.08,
      duration: 0.22,
      delay: 0.1,
      type: 'triangle',
      peakGain: 0.36,
    })
  }

  function playBadge() {
    playTone({ freqStart: 523.25, duration: 0.12, delay: 0, type: 'sine', peakGain: 0.32 })
    playTone({ freqStart: 659.25, duration: 0.12, delay: 0.075, type: 'sine', peakGain: 0.34 })
    playTone({ freqStart: 783.99, duration: 0.22, delay: 0.15, type: 'triangle', peakGain: 0.38 })
  }

  function playVictory() {
    playTone({ freqStart: 523.25, duration: 0.12, delay: 0, type: 'triangle', peakGain: 0.34 })
    playTone({ freqStart: 659.25, duration: 0.12, delay: 0.1, type: 'triangle', peakGain: 0.34 })
    playTone({ freqStart: 783.99, duration: 0.13, delay: 0.2, type: 'triangle', peakGain: 0.36 })
    playTone({ freqStart: 1046.5, duration: 0.36, delay: 0.31, type: 'sine', peakGain: 0.4 })
    playTone({ freqStart: 783.99, duration: 0.34, delay: 0.31, type: 'sine', peakGain: 0.22 })
  }

  function playCountdownTick() {
    playTone({
      freqStart: 523.25,
      duration: 0.09,
      type: 'sine',
      peakGain: 0.28,
    })
  }

  function playCountdownGo() {
    playTone({ freqStart: 783.99, duration: 0.12, delay: 0, type: 'triangle', peakGain: 0.32 })
    playTone({ freqStart: 1046.5, duration: 0.26, delay: 0.08, type: 'sine', peakGain: 0.36 })
  }

  return {
    isMuted,
    toggleMute,
    playClick,
    playCorrect,
    playWrong,
    playBadge,
    playVictory,
    playCountdownTick,
    playCountdownGo,
  }
}
