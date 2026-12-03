<script setup>
/**
 * CsDashboard.vue — Simulasi Interaktif H4_01 (Heuristik #04: Consistency and Standards)
 * Tema: Dashboard Monitoring Multi-Panel "InsightBoard"
 * Cacat: Tombol aksi yang sama diberi label berbeda di panel yang berbeda
 *        ("Simpan Filter" di panel kiri vs "Rekam Preferensi" di panel kanan).
 */
import { ref, watch } from 'vue'
import { PlusSquare, Save, Bookmark, RefreshCw, LayoutDashboard } from 'lucide-vue-next'
import SimBrowserChrome from '@/components/simulations/SimBrowserChrome.vue'
import { useSimulationFlag } from '@/composables/useSimulationFlag'

const props = defineProps({
  isFlagMode: { type: Boolean, default: false },
  resetTrigger: { type: Number, default: 0 },
  selectedElementId: { type: String, default: '' },
})

const emit = defineEmits(['flag-element'])
const { handleFlagClick, flagRingClass } = useSimulationFlag(props, emit, {
  ringColor: 'ring-cyan-600',
  hoverRingColor: 'hover:ring-cyan-400',
  selectedBg: 'bg-cyan-50',
})

const leftOptions = ref([
  { id: 'all', label: 'Semua Pengguna', checked: true },
  { id: 'new', label: 'Pengguna Baru', checked: true },
  { id: 'active', label: 'Pengguna Aktif', checked: true },
])
const rightOptions = ref([
  { id: 'legend', label: 'Tampilkan Legenda', checked: true },
  { id: 'anim', label: 'Animasi Grafik', checked: true },
  { id: 'compact', label: 'Mode Kompak', checked: true },
])

const leftSaved = ref(false)
const rightSaved = ref(false)
const isRefreshing = ref(false)
const lastUpdatedAt = ref('')
const activeSessions = ref(843)
let refreshTimer = null
let leftTimer = null
let rightTimer = null

const metrics = ref([
  { label: 'Total Pengguna', value: '12,480', trend: '+5.2%', color: 'text-emerald-600' },
  { label: 'Sesi Aktif', value: '843', trend: '+1.8%', color: 'text-emerald-600' },
  { label: 'Tingkat Pentalan', value: '34.1%', trend: '-2.3%', color: 'text-rose-600' },
])

function resetSimulation() {
  leftOptions.value = [
    { id: 'all', label: 'Semua Pengguna', checked: true },
    { id: 'new', label: 'Pengguna Baru', checked: true },
    { id: 'active', label: 'Pengguna Aktif', checked: true },
  ]
  rightOptions.value = [
    { id: 'legend', label: 'Tampilkan Legenda', checked: true },
    { id: 'anim', label: 'Animasi Grafik', checked: true },
    { id: 'compact', label: 'Mode Kompak', checked: true },
  ]
  leftSaved.value = false
  rightSaved.value = false
  isRefreshing.value = false
  lastUpdatedAt.value = ''
  activeSessions.value = 843
  metrics.value[1].value = '843'
  if (refreshTimer) clearTimeout(refreshTimer)
  if (leftTimer) clearTimeout(leftTimer)
  if (rightTimer) clearTimeout(rightTimer)
}
watch(() => props.resetTrigger, resetSimulation)

function handleLeftSave(event) {
  if (props.isFlagMode) {
    handleFlagClick('inconsistent-action-labels', 'Tombol Aksi Panel ("Simpan Filter" & "Rekam Preferensi")', event)
    return
  }
  leftSaved.value = true
  if (leftTimer) clearTimeout(leftTimer)
  leftTimer = setTimeout(() => {
    leftSaved.value = false
  }, 1800)
}

function handleRightSave(event) {
  if (props.isFlagMode) {
    handleFlagClick('inconsistent-action-labels', 'Tombol Aksi Panel ("Simpan Filter" & "Rekam Preferensi")', event)
    return
  }
  rightSaved.value = true
  if (rightTimer) clearTimeout(rightTimer)
  rightTimer = setTimeout(() => {
    rightSaved.value = false
  }, 1800)
}

function handleAddWidgetLeft(event) {
  if (props.isFlagMode) {
    handleFlagClick('consistent-add-icons', 'Tombol Ikon Tambah Widget (+)', event)
    return
  }
  if (leftOptions.value.length < 5) {
    const idx = leftOptions.value.length - 2
    leftOptions.value.push({ id: `extra-l-${idx}`, label: `Segmen Kustom #${idx}`, checked: true })
    leftSaved.value = false
  }
}

function handleAddWidgetRight(event) {
  if (props.isFlagMode) {
    handleFlagClick('consistent-add-icons', 'Tombol Ikon Tambah Widget (+)', event)
    return
  }
  if (rightOptions.value.length < 5) {
    const idx = rightOptions.value.length - 2
    rightOptions.value.push({ id: `extra-r-${idx}`, label: `Metrik Tambahan #${idx}`, checked: true })
    rightSaved.value = false
  }
}

function handleRefresh(event) {
  if (props.isFlagMode) {
    handleFlagClick('refresh-btn', 'Tombol Refresh Data', event)
    return
  }
  if (isRefreshing.value) return
  isRefreshing.value = true
  if (refreshTimer) clearTimeout(refreshTimer)
  refreshTimer = setTimeout(() => {
    isRefreshing.value = false
    activeSessions.value += 4
    metrics.value[1].value = String(activeSessions.value)
    lastUpdatedAt.value = new Date().toLocaleTimeString('id-ID', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    })
  }, 500)
}
</script>

<template>
  <SimBrowserChrome
    url="https://app.insightboard.io/dashboard/overview"
    app-name="InsightBoard"
    chrome-class="bg-cyan-950 border-cyan-900 text-cyan-200"
    url-pill-class="bg-cyan-900 border-cyan-800 text-cyan-100"
    surface-class="bg-slate-100 text-slate-900"
  >
    <!-- Header -->
    <div class="flex items-center justify-between gap-3 border-b border-slate-200 bg-white px-5 py-3.5">
      <div class="flex items-center gap-2.5">
        <span class="flex h-9 w-9 items-center justify-center rounded-lg bg-cyan-600 text-white">
          <LayoutDashboard class="h-4 w-4" />
        </span>
        <div>
          <p class="text-sm font-extrabold text-slate-900">InsightBoard</p>
          <p class="text-[11px] text-slate-500">
            {{ lastUpdatedAt && !isFlagMode ? `Diperbarui pukul ${lastUpdatedAt}` : 'Dashboard Analitik Real-Time' }}
          </p>
        </div>
      </div>
      <button
        type="button"
        :disabled="isRefreshing && !isFlagMode"
        class="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 transition-colors disabled:opacity-70"
        :class="flagRingClass('refresh-btn')"
        @click="handleRefresh($event)"
      >
        <RefreshCw class="h-3.5 w-3.5" :class="{ 'animate-spin': isRefreshing && !isFlagMode }" />
        {{ isRefreshing && !isFlagMode ? 'Memperbarui...' : 'Perbarui' }}
      </button>
    </div>

    <div class="p-4 space-y-3">
      <!-- Metric Cards -->
      <div
        class="grid grid-cols-3 gap-3 transition-opacity duration-200"
        :class="{ 'opacity-45': isRefreshing && !isFlagMode }"
      >
        <div
          v-for="m in metrics"
          :key="m.label"
          class="rounded-xl border border-slate-200 bg-white px-3.5 py-3 transition-shadow"
          :class="flagRingClass('metric-cards')"
          @click="isFlagMode && handleFlagClick('metric-cards', 'Kartu Metrik KPI', $event)"
        >
          <p class="text-[11px] text-slate-500">{{ m.label }}</p>
          <p class="mt-0.5 text-lg font-extrabold text-slate-900 tabular-nums">{{ m.value }}</p>
          <p class="text-[11px] font-semibold" :class="m.color">{{ m.trend }}</p>
        </div>
      </div>

      <!-- Two Panel Row — CACAT UTAMA: inconsistency antara dua panel -->
      <div class="grid gap-3 sm:grid-cols-2">
        <!-- Panel Kiri: Simpan Filter -->
        <div class="rounded-xl border border-slate-200 bg-white p-4 space-y-3">
          <div class="flex items-center justify-between">
            <p class="text-xs font-bold text-slate-700">Filter Tampilan</p>
            <button
              type="button"
              class="flex h-6 w-6 items-center justify-center rounded text-slate-400 hover:text-cyan-600 transition-colors"
              :class="flagRingClass('consistent-add-icons')"
              @click="handleAddWidgetLeft($event)"
            >
              <PlusSquare class="h-4 w-4" />
            </button>
          </div>
          <div class="space-y-2">
            <label
              v-for="opt in leftOptions"
              :key="opt.id"
              class="flex items-center gap-2 text-xs text-slate-600 cursor-pointer"
            >
              <input
                v-model="opt.checked"
                type="checkbox"
                class="rounded accent-cyan-600"
                :disabled="isFlagMode"
                @change="leftSaved = false"
              />
              {{ opt.label }}
            </label>
          </div>
          <!-- CACAT: label "Simpan Filter" di panel kiri -->
          <button
            type="button"
            class="flex w-full items-center justify-center gap-1.5 rounded-lg border border-cyan-200 bg-cyan-50 py-2 text-xs font-semibold text-cyan-700 hover:bg-cyan-100 transition-colors"
            :class="flagRingClass('inconsistent-action-labels')"
            @click="handleLeftSave($event)"
          >
            <Save class="h-3.5 w-3.5" />
            {{ leftSaved && !isFlagMode ? '✓ Tersimpan' : 'Simpan Filter' }}
          </button>
        </div>

        <!-- Panel Kanan: label berbeda untuk aksi sama -->
        <div class="rounded-xl border border-slate-200 bg-white p-4 space-y-3">
          <div class="flex items-center justify-between">
            <p class="text-xs font-bold text-slate-700">Preferensi Grafik</p>
            <button
              type="button"
              class="flex h-6 w-6 items-center justify-center rounded text-slate-400 hover:text-cyan-600 transition-colors"
              :class="flagRingClass('consistent-add-icons')"
              @click="handleAddWidgetRight($event)"
            >
              <PlusSquare class="h-4 w-4" />
            </button>
          </div>
          <div class="space-y-2">
            <label
              v-for="opt in rightOptions"
              :key="opt.id"
              class="flex items-center gap-2 text-xs text-slate-600 cursor-pointer"
            >
              <input
                v-model="opt.checked"
                type="checkbox"
                class="rounded accent-cyan-600"
                :disabled="isFlagMode"
                @change="rightSaved = false"
              />
              {{ opt.label }}
            </label>
          </div>
          <!-- CACAT: label "Rekam Preferensi" — aksi sama tapi nama berbeda -->
          <button
            type="button"
            class="flex w-full items-center justify-center gap-1.5 rounded-lg border border-cyan-200 bg-cyan-50 py-2 text-xs font-semibold text-cyan-700 hover:bg-cyan-100 transition-colors"
            :class="flagRingClass('inconsistent-action-labels')"
            @click="handleRightSave($event)"
          >
            <Bookmark class="h-3.5 w-3.5" />
            {{ rightSaved && !isFlagMode ? '✓ Terekam' : 'Rekam Preferensi' }}
          </button>
        </div>
      </div>
    </div>
  </SimBrowserChrome>
</template>
