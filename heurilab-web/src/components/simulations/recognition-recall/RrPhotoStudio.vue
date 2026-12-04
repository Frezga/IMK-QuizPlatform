<script setup>
/**
 * RrPhotoStudio.vue — Simulasi Interaktif #4 (Heuristik #06: Recognition Rather than Recall)
 * Gaya Web: Dark Creative Media Studio "PixelCanvas Studio" (Zinc Dark & Rose Pink)
 */
import { computed, ref, watch } from 'vue'
import { Sparkles, ZoomIn, Download, Image as ImageIcon } from 'lucide-vue-next'
import SimBrowserChrome from '@/components/simulations/SimBrowserChrome.vue'
import { useSimulationFlag } from '@/composables/useSimulationFlag'

const props = defineProps({
  isFlagMode: { type: Boolean, default: false },
  resetTrigger: { type: Number, default: 0 },
  selectedElementId: { type: String, default: '' },
})

const emit = defineEmits(['flag-element'])
const { handleFlagClick, flagRingClass } = useSimulationFlag(props, emit, {
  ringColor: 'ring-rose-500',
  hoverRingColor: 'hover:ring-pink-400',
  selectedBg: 'bg-rose-500/15',
})

const activePreset = ref('P-01')
const lumVal = ref(100)
const chrVal = ref(100)
const aspectRatio = ref('16:9')
const zoomLevel = ref('100%')
const exportReady = ref(false)
let exportTimer = null

function resetSimulation() {
  activePreset.value = 'P-01'
  lumVal.value = 100
  chrVal.value = 100
  aspectRatio.value = '16:9'
  zoomLevel.value = '100%'
  exportReady.value = false
  if (exportTimer) clearTimeout(exportTimer)
}

watch(() => props.resetTrigger, resetSimulation)

const PRESETS = [
  { code: 'P-01', filter: 'none' },
  { code: 'P-02', filter: 'grayscale(100%)' },
  { code: 'P-03', filter: 'sepia(80%) contrast(110%)' },
  { code: 'P-04', filter: 'hue-rotate(90deg) saturate(140%)' },
]

const ZOOM_SCALE_MAP = {
  '50%': 0.6,
  '100%': 0.92,
  Fit: 1.08,
}

const canvasStyle = computed(() => {
  const presetFilter = PRESETS.find((p) => p.code === activePreset.value)?.filter || 'none'
  const baseFilter = presetFilter === 'none' ? '' : presetFilter
  const scale = ZOOM_SCALE_MAP[zoomLevel.value] ?? 1
  return {
    filter: `${baseFilter} brightness(${lumVal.value}%) saturate(${chrVal.value}%)`.trim(),
    transform: `scale(${scale})`,
  }
})

function selectPreset(preset) {
  if (props.isFlagMode) return
  activePreset.value = preset.code
}

function handleExport(event) {
  if (props.isFlagMode) {
    handleFlagClick('download-artwork-btn', 'Tombol Utama "Unduh Hasil Desain"', event)
    return
  }
  exportReady.value = true
  if (exportTimer) clearTimeout(exportTimer)
  exportTimer = setTimeout(() => {
    exportReady.value = false
  }, 2600)
}
</script>

<template>
  <SimBrowserChrome
    url="https://studio.pixelcanvas.app/project/banner-kampus"
    app-name="PixelCanvas Studio"
    chrome-class="bg-zinc-950 border-zinc-800 text-zinc-400"
    url-pill-class="bg-zinc-900 border-zinc-800 text-rose-300"
    surface-class="bg-zinc-900 text-zinc-100"
  >
    <!-- Studio Top Bar -->
    <div class="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800 bg-zinc-950/60 px-4 py-3">
      <div class="flex items-center gap-2">
        <span class="flex h-7 w-7 items-center justify-center rounded-md bg-rose-600 text-white">
          <Sparkles class="h-3.5 w-3.5" />
        </span>
        <span class="text-xs font-bold text-white">PixelCanvas Studio</span>
      </div>

      <div class="flex flex-wrap items-center gap-2">
        <!-- Decoy 1: Zoom Controls -->
        <div
          class="inline-flex items-center gap-1 rounded-md border border-zinc-700 bg-zinc-900 px-2 py-1 text-[11px] transition-shadow"
          :class="flagRingClass('zoom-controls-bar')"
          @click="isFlagMode && handleFlagClick('zoom-controls-bar', 'Kontrol Tingkat Zoom Kanvas', $event)"
        >
          <ZoomIn class="h-3 w-3 text-zinc-400" />
          <button
            v-for="z in ['50%', '100%', 'Fit']"
            :key="z"
            type="button"
            class="rounded px-1.5 py-0.5 font-mono"
            :class="[
              zoomLevel === z ? 'bg-zinc-700 text-white' : 'text-zinc-400 hover:text-white',
              { 'pointer-events-none': isFlagMode },
            ]"
            @click.stop="zoomLevel = z"
          >
            {{ z }}
          </button>
        </div>

        <!-- Decoy 2: Export Button -->
        <button
          type="button"
          class="inline-flex items-center gap-1.5 rounded-md bg-rose-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-rose-700"
          :class="flagRingClass('download-artwork-btn')"
          @click="handleExport($event)"
        >
          <Download class="h-3.5 w-3.5" />
          <span>Unduh Desain</span>
        </button>
      </div>
    </div>

    <div class="grid gap-4 p-4 lg:grid-cols-12">
      <!-- Kanvas Utama -->
      <div class="space-y-3 lg:col-span-7">
        <!-- Decoy 3: Canvas Preview Stage -->
        <div
          class="flex flex-col overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950 transition-shadow"
          :class="flagRingClass('canvas-preview-stage')"
          @click="isFlagMode && handleFlagClick('canvas-preview-stage', 'Area Kanvas Pratinjau Foto', $event)"
        >
          <!-- Viewport Foto (checkerboard dark editor background) -->
          <div class="flex h-56 sm:h-60 items-center justify-center overflow-hidden bg-[radial-gradient(#27272a_1px,transparent_1px)] [background-size:12px_12px] p-3">
            <!-- Foto Pratinjau Bersih (tanpa teks UI di tengah foto) -->
            <div
              class="relative overflow-hidden rounded-md bg-gradient-to-b from-amber-300 via-rose-500 to-indigo-700 shadow-xl transition-all duration-200"
              :class="aspectRatio === '1:1' ? 'h-44 w-44' : 'h-40 w-72 sm:w-80 max-w-full'"
              :style="canvasStyle"
            >
              <!-- Matahari & Siluet Bukit agar efek filter/brightness/saturate terlihat nyata -->
              <div class="absolute right-7 top-6 h-10 w-10 rounded-full bg-amber-100/90 blur-[1px]" />
              <div class="absolute -bottom-6 -left-6 h-24 w-48 rotate-6 rounded-t-[100%] bg-indigo-950/65" />
              <div class="absolute -bottom-8 -right-4 h-28 w-56 -rotate-3 rounded-t-[100%] bg-zinc-950/80" />
            </div>
          </div>

          <!-- Bar Info Kanvas di bagian bawah box kanvas (bukan di dalam foto) -->
          <div class="flex items-center justify-between border-t border-zinc-800 bg-zinc-900/90 px-3.5 py-1.5 text-[11px] text-zinc-400">
            <span class="flex items-center gap-1.5 font-semibold text-zinc-200">
              <ImageIcon class="h-3.5 w-3.5 text-rose-400" />
              FESTIVAL KAMPUS
            </span>
            <span class="font-mono text-xs font-bold text-zinc-200">
              {{ aspectRatio }} · {{ zoomLevel }}
            </span>
          </div>
        </div>

        <!-- Decoy 4: Aspect Ratio Switcher (Berlabel Jelas) -->
        <div
          class="flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-950/60 px-3.5 py-2.5 text-xs transition-shadow"
          :class="flagRingClass('aspect-ratio-switcher')"
          @click="isFlagMode && handleFlagClick('aspect-ratio-switcher', 'Pemilih Rasio Kanvas', $event)"
        >
          <span class="font-medium text-zinc-400">Rasio Kanvas</span>
          <div class="flex gap-1.5">
            <button
              v-for="r in ['1:1', '16:9']"
              :key="r"
              type="button"
              class="rounded border px-2.5 py-1 text-[11px] font-semibold"
              :class="[
                aspectRatio === r
                  ? 'border-rose-500 bg-rose-500/20 text-rose-200'
                  : 'border-zinc-700 bg-zinc-900 text-zinc-400',
                { 'pointer-events-none': isFlagMode },
              ]"
              @click.stop="aspectRatio = r"
            >
              {{ r === '1:1' ? '1:1 Persegi' : '16:9 Layar Lebar' }}
            </button>
          </div>
        </div>
      </div>

      <!-- CACAT DESAIN INTI (#06): Panel Preset & Slider berkode abstrak tanpa nama jelas maupun thumbnail -->
      <div
        class="flex flex-col justify-between rounded-xl border border-zinc-800 bg-zinc-950 p-4 transition-shadow lg:col-span-5"
        :class="flagRingClass('cryptic-sliders-panel')"
        @click="isFlagMode && handleFlagClick('cryptic-sliders-panel', 'Panel Efek & Penyesuaian', $event)"
      >
        <div>
          <p class="text-xs font-bold text-zinc-200">Efek &amp; Penyesuaian</p>

          <!-- Kode Preset Abstrak -->
          <div class="mt-3 grid grid-cols-2 gap-2">
            <button
              v-for="preset in PRESETS"
              :key="preset.code"
              type="button"
              class="rounded-lg border py-2.5 font-mono text-xs font-bold transition-colors"
              :class="[
                activePreset === preset.code
                  ? 'border-rose-500 bg-rose-600/20 text-rose-200'
                  : 'border-zinc-800 bg-zinc-900 text-zinc-300 hover:border-zinc-600',
                { 'pointer-events-none': isFlagMode },
              ]"
              @click.stop="selectPreset(preset)"
            >
              {{ preset.code }}
            </button>
          </div>

          <!-- Slider Bersingkatan Internal -->
          <div class="mt-4 space-y-3 border-t border-zinc-800 pt-3.5">
            <div>
              <div class="flex justify-between font-mono text-[11px] text-zinc-400">
                <span>LUM</span>
                <span>{{ lumVal }}</span>
              </div>
              <input
                v-model="lumVal"
                type="range"
                min="50"
                max="150"
                :disabled="isFlagMode"
                class="mt-1 w-full accent-rose-500"
                @click.stop
              />
            </div>

            <div>
              <div class="flex justify-between font-mono text-[11px] text-zinc-400">
                <span>CHR</span>
                <span>{{ chrVal }}</span>
              </div>
              <input
                v-model="chrVal"
                type="range"
                min="0"
                max="200"
                :disabled="isFlagMode"
                class="mt-1 w-full accent-rose-500"
                @click.stop
              />
            </div>
          </div>
        </div>

        <p v-if="exportReady && !isFlagMode" class="mt-4 rounded-md border border-emerald-700/50 bg-emerald-950/60 px-3 py-2 text-[11px] leading-relaxed text-emerald-300">
          ✓ Karya rasio {{ aspectRatio }} ({{ activePreset }}) disiapkan sebagai PNG untuk diunduh.
        </p>
        <p v-else-if="!isFlagMode" class="mt-4 rounded-md bg-zinc-900 px-3 py-2 text-[11px] leading-relaxed text-zinc-400">
          Aktif: {{ activePreset }} · Rasio {{ aspectRatio }}
        </p>
      </div>
    </div>
  </SimBrowserChrome>
</template>
