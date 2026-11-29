<script setup>
/**
 * CsDashboard.vue — Simulasi Interaktif H4_01 (Heuristik #04: Consistency and Standards)
 * Tema: Dashboard Monitoring Multi-Panel "InsightBoard"
 * Cacat: Tombol aksi yang sama diberi label berbeda di panel yang berbeda
 *        ("Simpan Filter" di panel kiri vs "Rekam Preferensi" di panel kanan),
 *        dan ikon "Tambah Widget" di satu panel berbeda dari panel lain.
 */
import { ref, watch } from 'vue'
import { BarChart2, PlusSquare, PlusCircle, Save, Bookmark, RefreshCw, LayoutDashboard } from 'lucide-vue-next'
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

const leftSaved = ref(false)
const rightSaved = ref(false)
const statusMsg = ref('')

const metrics = [
  { label: 'Total Pengguna', value: '12,480', trend: '+5.2%', color: 'text-emerald-600' },
  { label: 'Sesi Aktif', value: '843', trend: '+1.8%', color: 'text-emerald-600' },
  { label: 'Tingkat Pentalan', value: '34.1%', trend: '-2.3%', color: 'text-rose-600' },
]

function resetSimulation() {
  leftSaved.value = false
  rightSaved.value = false
  statusMsg.value = ''
}
watch(() => props.resetTrigger, resetSimulation)

function handleLeftSave(event) {
  if (props.isFlagMode) {
    handleFlagClick('inconsistent-action-labels', 'Pasangan Tombol Aksi Tidak Konsisten', event)
    return
  }
  leftSaved.value = true
  statusMsg.value = 'Filter disimpan via tombol "Simpan Filter".'
}

function handleRightSave(event) {
  if (props.isFlagMode) {
    handleFlagClick('inconsistent-action-labels', 'Pasangan Tombol Aksi Tidak Konsisten', event)
    return
  }
  rightSaved.value = true
  statusMsg.value = 'Preferensi disimpan via tombol "Rekam Preferensi" — aksi yang sama, label berbeda!'
}

function handleAddWidgetLeft(event) {
  if (props.isFlagMode) {
    handleFlagClick('inconsistent-add-icons', 'Ikon Tambah Widget Tidak Konsisten Antar Panel', event)
    return
  }
  statusMsg.value = 'Tombol tambah widget (PlusSquare) di panel kiri ditekan.'
}

function handleAddWidgetRight(event) {
  if (props.isFlagMode) {
    handleFlagClick('inconsistent-add-icons', 'Ikon Tambah Widget Tidak Konsisten Antar Panel', event)
    return
  }
  statusMsg.value = 'Tombol tambah widget (PlusCircle) di panel kanan ditekan — ikon berbeda untuk aksi sama!'
}

function handleRefresh(event) {
  if (props.isFlagMode) {
    handleFlagClick('refresh-btn', 'Tombol Refresh Data', event)
    return
  }
  statusMsg.value = 'Data dashboard diperbarui.'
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
          <p class="text-[11px] text-slate-500">Dashboard Analitik Real-Time</p>
        </div>
      </div>
      <button
        type="button"
        class="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 transition-colors"
        :class="flagRingClass('refresh-btn')"
        @click="handleRefresh($event)"
      >
        <RefreshCw class="h-3.5 w-3.5" />
        Perbarui
      </button>
    </div>

    <div class="p-4 space-y-3">
      <!-- Metric Cards -->
      <div class="grid grid-cols-3 gap-3">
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
            <!-- CACAT: ikon PlusSquare di panel kiri -->
            <button
              type="button"
              class="flex h-6 w-6 items-center justify-center rounded text-slate-400 hover:text-cyan-600 transition-colors"
              :class="[flagRingClass('inconsistent-add-icons'), { 'pointer-events-none': isFlagMode }]"
              @click="handleAddWidgetLeft($event)"
            >
              <PlusSquare class="h-4 w-4" />
            </button>
          </div>
          <div class="space-y-2">
            <label v-for="opt in ['Semua Pengguna', 'Pengguna Baru', 'Pengguna Aktif']" :key="opt"
              class="flex items-center gap-2 text-xs text-slate-600">
              <input type="checkbox" class="rounded" :disabled="isFlagMode" checked /> {{ opt }}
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
            {{ leftSaved ? '✓ Tersimpan' : 'Simpan Filter' }}
          </button>
        </div>

        <!-- Panel Kanan: label berbeda untuk aksi sama -->
        <div class="rounded-xl border border-slate-200 bg-white p-4 space-y-3">
          <div class="flex items-center justify-between">
            <p class="text-xs font-bold text-slate-700">Preferensi Grafik</p>
            <!-- CACAT: ikon PlusCircle di panel kanan (berbeda dari kiri) -->
            <button
              type="button"
              class="flex h-6 w-6 items-center justify-center rounded text-slate-400 hover:text-cyan-600 transition-colors"
              :class="[flagRingClass('inconsistent-add-icons'), { 'pointer-events-none': isFlagMode }]"
              @click="handleAddWidgetRight($event)"
            >
              <PlusCircle class="h-4 w-4" />
            </button>
          </div>
          <div class="space-y-2">
            <label v-for="opt in ['Tampilkan Legenda', 'Animasi Grafik', 'Mode Kompak']" :key="opt"
              class="flex items-center gap-2 text-xs text-slate-600">
              <input type="checkbox" class="rounded" :disabled="isFlagMode" checked /> {{ opt }}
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
            {{ rightSaved ? '✓ Terekam' : 'Rekam Preferensi' }}
          </button>
        </div>
      </div>

      <p v-if="statusMsg && !isFlagMode" class="rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-xs text-slate-700">
        {{ statusMsg }}
      </p>
    </div>
  </SimBrowserChrome>
</template>
