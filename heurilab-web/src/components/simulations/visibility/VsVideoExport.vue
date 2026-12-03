<script setup>
/**
 * VsVideoExport.vue — Simulasi Interaktif H1_01 (Heuristik #01: Visibility of System Status)
 * Tema: Aplikasi Render & Export Video "CutLab Studio"
 * Cacat: Tombol Export diklik tapi tidak ada indikator progres sama sekali (progress bar, %)
 */
import { ref, watch } from 'vue'
import { Video, Download, Folder, Play, Pause, Clock } from 'lucide-vue-next'
import SimBrowserChrome from '@/components/simulations/SimBrowserChrome.vue'
import { useSimulationFlag } from '@/composables/useSimulationFlag'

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
const isPreviewPlaying = ref(false)
const selectedFormat = ref('MP4 · 1080p')
const selectedQuality = ref('High Quality')

const formats = ['MP4 · 1080p', 'MP4 · 4K', 'MOV · ProRes', 'WebM · VP9']
const qualities = ['Draft (cepat)', 'Standard', 'High Quality']

function resetSimulation() {
  exportClicked.value = false
  isPreviewPlaying.value = false
  selectedFormat.value = 'MP4 · 1080p'
  selectedQuality.value = 'High Quality'
}
watch(() => props.resetTrigger, resetSimulation)

function handlePreviewClick(event) {
  if (props.isFlagMode) {
    handleFlagClick('preview-area', 'Area Pratinjau Video', event)
    return
  }
  isPreviewPlaying.value = !isPreviewPlaying.value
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
      <!-- Preview Area -->
      <div
        class="relative overflow-hidden rounded-xl border border-zinc-200 bg-zinc-900 transition-shadow cursor-pointer"
        :class="flagRingClass('preview-area')"
        @click="handlePreviewClick($event)"
      >
        <div class="flex h-36 items-center justify-center">
          <div class="text-center">
            <span class="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-violet-500/20 text-violet-300 transition-transform hover:scale-105">
              <Pause v-if="isPreviewPlaying && !isFlagMode" class="h-6 w-6" />
              <Play v-else class="h-6 w-6 ml-0.5" />
            </span>
            <p class="mt-2 text-xs text-zinc-300">
              {{ isPreviewPlaying && !isFlagMode ? '00:00:18 / 00:02:34 · Memutar Pratinjau' : '00:02:34 · Promo Produk Q4' }}
            </p>
          </div>
        </div>
        <div class="h-1 w-full bg-zinc-800">
          <div
            class="h-full bg-violet-500 transition-all duration-300"
            :style="{ width: isPreviewPlaying && !isFlagMode ? '28%' : '0%' }"
          />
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
