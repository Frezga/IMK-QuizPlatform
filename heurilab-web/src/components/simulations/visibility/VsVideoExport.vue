<script setup>
/**
 * VsVideoExport.vue — Simulasi Interaktif H1_01 (Heuristik #01: Visibility of System Status)
 * Gaya Web: Aplikasi Render & Export Video "CutLab Studio"
 * Cacat: Tombol Export diklik tapi tidak ada indikator progres sama sekali (progress bar, %)
 */
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { Video, Download, Folder, Play, Pause, Clock, Volume2, VolumeX } from 'lucide-vue-next'
import SimBrowserChrome from '@/components/simulations/SimBrowserChrome.vue'
import { useSimulationFlag } from '@/composables/useSimulationFlag'

const YOUTUBE_VIDEO_ID = 'naz0-szzYXk'
const START_SECONDS = 88

const props = defineProps({
  isFlagMode: { type: Boolean, default: false },
  resetTrigger: { type: Number, default: 0 },
  selectedElementId: { type: String, default: '' },
})

const emit = defineEmits(['flag-element'])
const { handleFlagClick, flagRingClass } = useSimulationFlag(props, emit, {
  ringColor: 'ring-violet-600',
  hoverRingColor: 'hover:ring-violet-400',
  selectedBg: 'bg-violet-50',
})

const exportClicked = ref(false)
const selectedFormat = ref('MP4 · 1080p')
const selectedQuality = ref('High Quality')

const playerMountEl = ref(null)
const isPlayerReady = ref(false)
const isPreviewPlaying = ref(false)
const isMuted = ref(true)
const currentTime = ref(START_SECONDS)
const totalDuration = ref(0)

let ytPlayer = null
let timePollTimer = null

const formats = ['MP4 · 1080p', 'MP4 · 4K', 'MOV · ProRes', 'WebM · VP9']
const qualities = ['Draft (cepat)', 'Standard', 'High Quality']

function formatTime(sec) {
  const safe = Math.max(0, Math.floor(Number(sec) || 0))
  const m = Math.floor(safe / 60)
  const s = safe % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

const progressPercent = computed(() => {
  if (!totalDuration.value || totalDuration.value <= 0) return 0
  return Math.min(100, Math.max(0, (currentTime.value / totalDuration.value) * 100))
})

function startTimePolling() {
  stopTimePolling()
  timePollTimer = setInterval(() => {
    if (!ytPlayer || typeof ytPlayer.getCurrentTime !== 'function') return
    currentTime.value = ytPlayer.getCurrentTime() || 0
    const dur = ytPlayer.getDuration?.() || 0
    if (dur > 0) totalDuration.value = dur
  }, 250)
}

function stopTimePolling() {
  if (timePollTimer) {
    clearInterval(timePollTimer)
    timePollTimer = null
  }
}

function loadYouTubeApi() {
  return new Promise((resolve) => {
    if (window.YT && window.YT.Player) {
      resolve(window.YT)
      return
    }
    const prevCallback = window.onYouTubeIframeAPIReady
    window.onYouTubeIframeAPIReady = () => {
      if (typeof prevCallback === 'function') prevCallback()
      resolve(window.YT)
    }
    if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
      const tag = document.createElement('script')
      tag.src = 'https://www.youtube.com/iframe_api'
      document.head.appendChild(tag)
    }
  })
}

async function initPlayer() {
  const YT = await loadYouTubeApi()
  if (!playerMountEl.value) return

  ytPlayer = new YT.Player(playerMountEl.value, {
    videoId: YOUTUBE_VIDEO_ID,
    playerVars: {
      start: START_SECONDS,
      controls: 0,
      rel: 0,
      modestbranding: 1,
      playsinline: 1,
      disablekb: 1,
      fs: 0,
      mute: 1,
    },
    events: {
      onReady: (event) => {
        isPlayerReady.value = true
        event.target.mute?.()
        const dur = event.target.getDuration?.() || 0
        if (dur > 0) totalDuration.value = dur
      },
      onStateChange: (event) => {
        if (event.data === YT.PlayerState.PLAYING) {
          isPreviewPlaying.value = true
          startTimePolling()
        } else if (
          event.data === YT.PlayerState.PAUSED ||
          event.data === YT.PlayerState.ENDED
        ) {
          isPreviewPlaying.value = false
          stopTimePolling()
          if (typeof ytPlayer?.getCurrentTime === 'function') {
            currentTime.value = ytPlayer.getCurrentTime() || 0
          }
        }
      },
    },
  })
}

onMounted(() => {
  initPlayer()
})

onUnmounted(() => {
  stopTimePolling()
  if (ytPlayer && typeof ytPlayer.destroy === 'function') {
    ytPlayer.destroy()
    ytPlayer = null
  }
})

function resetSimulation() {
  exportClicked.value = false
  isPreviewPlaying.value = false
  isMuted.value = true
  selectedFormat.value = 'MP4 · 1080p'
  selectedQuality.value = 'High Quality'
  currentTime.value = START_SECONDS
  stopTimePolling()
  if (ytPlayer && isPlayerReady.value) {
    ytPlayer.pauseVideo?.()
    ytPlayer.mute?.()
    ytPlayer.seekTo?.(START_SECONDS, true)
  }
}

watch(() => props.resetTrigger, resetSimulation)

watch(
  () => props.isFlagMode,
  (flagActive) => {
    if (flagActive && ytPlayer && isPlayerReady.value) {
      ytPlayer.pauseVideo?.()
    }
  }
)

function handlePreviewClick(event) {
  if (props.isFlagMode) {
    handleFlagClick('preview-area', 'Area Pratinjau Video', event)
    return
  }
  if (!ytPlayer || !isPlayerReady.value) return
  if (isPreviewPlaying.value) {
    ytPlayer.pauseVideo()
  } else {
    ytPlayer.playVideo()
  }
}

function handleSeek(event) {
  if (props.isFlagMode || !ytPlayer || !isPlayerReady.value || !totalDuration.value) return
  const rect = event.currentTarget.getBoundingClientRect()
  const ratio = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width))
  const targetSec = ratio * totalDuration.value
  currentTime.value = targetSec
  ytPlayer.seekTo(targetSec, true)
}

function toggleMute() {
  if (props.isFlagMode || !ytPlayer || !isPlayerReady.value) return
  if (isMuted.value) {
    ytPlayer.unMute()
    isMuted.value = false
  } else {
    ytPlayer.mute()
    isMuted.value = true
  }
}

function handleFormatChange(fmt) {
  if (props.isFlagMode) return
  selectedFormat.value = fmt
}

function handleQualityChange(q) {
  if (props.isFlagMode) return
  selectedQuality.value = q
}

function handleExportClick(event) {
  if (props.isFlagMode) {
    handleFlagClick('export-btn', 'Tombol "Mulai Export"', event)
    return
  }
  exportClicked.value = true
  /* CACAT: tidak ada indikator progres, spinner, atau persentase — layar tampak beku */
}
</script>

<template>
  <SimBrowserChrome
    url="https://app.cutlab.io/project/promo-video"
    app-name="CutLab Studio"
    chrome-class="bg-zinc-900 border-zinc-700 text-zinc-300"
    url-pill-class="bg-zinc-800 border-zinc-700 text-violet-200"
    surface-class="bg-zinc-50 text-zinc-900"
  >
    <!-- Header -->
    <div class="flex items-center justify-between gap-3 border-b border-zinc-200 bg-white px-5 py-3.5">
      <div class="flex items-center gap-2.5">
        <span class="flex h-9 w-9 items-center justify-center rounded-lg bg-violet-600 text-white">
          <Video class="h-4 w-4" />
        </span>
        <div>
          <p class="text-sm font-extrabold text-zinc-900">CutLab Studio</p>
          <p class="text-[11px] text-zinc-500">Video Editor Profesional</p>
        </div>
      </div>
      <div
        class="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs text-zinc-600 transition-shadow"
        :class="flagRingClass('project-title-pill')"
        @click="isFlagMode && handleFlagClick('project-title-pill', 'Judul Proyek Aktif', $event)"
      >
        <Folder class="h-3.5 w-3.5" />
        promo-video-final.clp
      </div>
    </div>

    <div class="p-5 space-y-4">
      <!-- Preview Area dengan Video YouTube Nyata + Kontrol Play/Pause & Timestamp Live -->
      <div
        class="relative overflow-hidden rounded-xl border border-zinc-200 bg-zinc-950 transition-shadow cursor-pointer"
        :class="flagRingClass('preview-area')"
        @click="handlePreviewClick($event)"
      >
        <div class="relative aspect-video w-full max-h-56 overflow-hidden bg-black">
          <div ref="playerMountEl" class="pointer-events-none h-full w-full" />

          <!-- Overlay klik Play/Pause saat jeda -->
          <div
            v-if="!isPreviewPlaying || isFlagMode"
            class="absolute inset-0 flex items-center justify-center bg-black/25 transition-opacity"
          >
            <span class="flex h-12 w-12 items-center justify-center rounded-full bg-violet-600/90 text-white shadow-lg">
              <Play class="h-5 w-5 ml-0.5" />
            </span>
          </div>
        </div>

        <!-- Bar Kontrol Timeline CutLab -->
        <div
          class="flex items-center gap-2.5 border-t border-zinc-800 bg-zinc-900 px-3.5 py-2 text-[11px] text-zinc-200"
          :class="{ 'pointer-events-none': isFlagMode }"
          @click.stop
        >
          <button
            type="button"
            class="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-zinc-800 text-white hover:bg-violet-600 transition-colors"
            @click="handlePreviewClick($event)"
          >
            <Pause v-if="isPreviewPlaying && !isFlagMode" class="h-3.5 w-3.5" />
            <Play v-else class="h-3.5 w-3.5 ml-0.5" />
          </button>

          <div
            class="h-1.5 flex-1 cursor-pointer overflow-hidden rounded-full bg-zinc-700"
            @click="handleSeek($event)"
          >
            <div
              class="h-full rounded-full bg-violet-500 transition-all duration-150"
              :style="{ width: `${progressPercent}%` }"
            />
          </div>

          <span class="font-mono text-[10px] text-zinc-300 tabular-nums shrink-0">
            {{ formatTime(currentTime) }} / {{ totalDuration > 0 ? formatTime(totalDuration) : '--:--' }}
          </span>

          <button
            type="button"
            class="flex h-6 w-6 shrink-0 items-center justify-center rounded text-zinc-400 hover:text-white transition-colors"
            @click="toggleMute"
          >
            <VolumeX v-if="isMuted" class="h-3.5 w-3.5" />
            <Volume2 v-else class="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <!-- Export Settings -->
      <div class="grid gap-3 sm:grid-cols-2">
        <!-- Decoy: Format -->
        <div
          class="rounded-xl border border-zinc-200 bg-white p-3.5 transition-shadow"
          :class="flagRingClass('format-selector')"
          @click="isFlagMode && handleFlagClick('format-selector', 'Panel Pemilih Format Output', $event)"
        >
          <p class="mb-2 text-xs font-bold text-zinc-700">Format Output</p>
          <div class="space-y-1">
            <button
              v-for="fmt in formats"
              :key="fmt"
              type="button"
              class="flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs transition-colors"
              :class="[
                selectedFormat === fmt
                  ? 'bg-violet-50 font-semibold text-violet-700'
                  : 'text-zinc-600 hover:bg-zinc-50',
                { 'pointer-events-none': isFlagMode },
              ]"
              @click.stop="handleFormatChange(fmt)"
            >
              <span class="h-1.5 w-1.5 rounded-full" :class="selectedFormat === fmt ? 'bg-violet-500' : 'bg-zinc-300'" />
              {{ fmt }}
            </button>
          </div>
        </div>

        <!-- Decoy: Quality -->
        <div
          class="rounded-xl border border-zinc-200 bg-white p-3.5 transition-shadow"
          :class="flagRingClass('quality-selector')"
          @click="isFlagMode && handleFlagClick('quality-selector', 'Panel Pemilih Kualitas Render', $event)"
        >
          <p class="mb-2 text-xs font-bold text-zinc-700">Kualitas Render</p>
          <div class="space-y-1">
            <button
              v-for="q in qualities"
              :key="q"
              type="button"
              class="flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs transition-colors"
              :class="[
                selectedQuality === q
                  ? 'bg-violet-50 font-semibold text-violet-700'
                  : 'text-zinc-600 hover:bg-zinc-50',
                { 'pointer-events-none': isFlagMode },
              ]"
              @click.stop="handleQualityChange(q)"
            >
              <span class="h-1.5 w-1.5 rounded-full" :class="selectedQuality === q ? 'bg-violet-500' : 'bg-zinc-300'" />
              {{ q }}
            </button>
          </div>
        </div>
      </div>

      <!-- Footer Action -->
      <div class="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-zinc-200 bg-white px-4 py-3">
        <div class="flex items-center gap-2 text-xs text-zinc-500">
          <Clock class="h-3.5 w-3.5" />
          <span>{{ selectedFormat }} · {{ selectedQuality }}</span>
        </div>
        <!-- TARGET CACAT UTAMA: hanya teks statis "Memproses..." tanpa progress bar, %, atau estimasi sisa waktu -->
        <button
          type="button"
          class="inline-flex items-center gap-2 rounded-lg bg-violet-600 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-violet-700"
          :class="flagRingClass('export-btn')"
          @click="handleExportClick($event)"
        >
          <Download v-if="!exportClicked || isFlagMode" class="h-3.5 w-3.5" />
          {{ exportClicked && !isFlagMode ? 'Memproses...' : 'Mulai Export' }}
        </button>
      </div>
    </div>
  </SimBrowserChrome>
</template>
