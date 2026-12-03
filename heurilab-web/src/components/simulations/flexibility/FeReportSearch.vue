<script setup>
/**
 * FeReportSearch.vue — Simulasi Interaktif H7_02 (Heuristik #07: Flexibility and Efficiency of Use)
 * Tema: Dashboard Laporan Penjualan "SalesHub"
 * Cacat: Tidak ada tombol preset filter cepat ("Hari ini", "Minggu ini", "Bulan lalu") —
 *        pengguna harus mengisi tanggal mulai dan akhir secara manual setiap saat,
 *        tidak ada shortcut untuk operasi yang paling sering digunakan.
 */
import { ref, watch } from 'vue'
import { TrendingUp, Calendar, Download, Filter, BarChart } from 'lucide-vue-next'
import SimBrowserChrome from '@/components/simulations/SimBrowserChrome.vue'
import { useSimulationFlag } from '@/composables/useSimulationFlag'

const props = defineProps({
  isFlagMode: { type: Boolean, default: false },
  resetTrigger: { type: Number, default: 0 },
  selectedElementId: { type: String, default: '' },
})

const emit = defineEmits(['flag-element'])
const { handleFlagClick, flagRingClass } = useSimulationFlag(props, emit, {
  ringColor: 'ring-fuchsia-600',
  hoverRingColor: 'hover:ring-fuchsia-400',
  selectedBg: 'bg-fuchsia-50',
})

const dateFrom = ref('')
const dateTo = ref('')
const validationError = ref('')
const exportedCsv = ref(false)
const reportData = ref(null)
let exportTimer = null

function resetSimulation() {
  dateFrom.value = ''
  dateTo.value = ''
  validationError.value = ''
  exportedCsv.value = false
  reportData.value = null
  if (exportTimer) clearTimeout(exportTimer)
}
watch(() => props.resetTrigger, resetSimulation)

function handleDateInput(event) {
  if (props.isFlagMode) {
    handleFlagClick('no-preset-filter', 'Panel Filter Periode Laporan', event)
    return
  }
  validationError.value = ''
}

function handleApplyFilter(event) {
  if (props.isFlagMode) {
    handleFlagClick('no-preset-filter', 'Panel Filter Periode Laporan', event)
    return
  }
  if (!dateFrom.value || !dateTo.value) {
    validationError.value = 'Harap isi tanggal mulai dan tanggal akhir terlebih dahulu.'
    return
  }
  validationError.value = ''
  const diffDays = Math.max(
    1,
    Math.abs(Math.round((new Date(dateTo.value) - new Date(dateFrom.value)) / 86400000)) + 1,
  )
  const orders = diffDays * 18 + 12
  const revenue = `Rp${(orders * 155000).toLocaleString('id-ID')}`
  reportData.value = { from: dateFrom.value, to: dateTo.value, revenue, orders }
}

function handleExport(event) {
  if (props.isFlagMode) {
    handleFlagClick('export-btn', 'Tombol Ekspor Laporan', event)
    return
  }
  exportedCsv.value = true
  if (exportTimer) clearTimeout(exportTimer)
  exportTimer = setTimeout(() => {
    exportedCsv.value = false
  }, 2400)
}

function handleChartArea(event) {
  if (props.isFlagMode) {
    handleFlagClick('chart-preview', 'Area Pratinjau Grafik Penjualan', event)
  }
}
</script>

<template>
  <SimBrowserChrome
    url="https://app.saleshub.io/reports/sales"
    app-name="SalesHub Reports"
    chrome-class="bg-fuchsia-950 border-fuchsia-900 text-fuchsia-200"
    url-pill-class="bg-fuchsia-900 border-fuchsia-800 text-fuchsia-100"
    surface-class="bg-slate-50 text-slate-900"
  >
    <!-- Header -->
    <div class="flex items-center justify-between gap-3 border-b border-slate-200 bg-white px-5 py-3.5">
      <div class="flex items-center gap-2.5">
        <span class="flex h-9 w-9 items-center justify-center rounded-lg bg-fuchsia-600 text-white">
          <TrendingUp class="h-4 w-4" />
        </span>
        <div>
          <p class="text-sm font-extrabold text-slate-900">SalesHub</p>
          <p class="text-[11px] text-slate-500">Laporan &amp; Analitik Penjualan</p>
        </div>
      </div>
      <button
        type="button"
        class="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors"
        :class="[
          exportedCsv && !isFlagMode
            ? 'border-emerald-300 bg-emerald-50 text-emerald-700'
            : 'border-slate-200 bg-white text-slate-600 hover:bg-fuchsia-50 hover:text-fuchsia-700',
          flagRingClass('export-btn'),
        ]"
        @click="handleExport($event)"
      >
        <Download class="h-3.5 w-3.5" />
        {{ exportedCsv && !isFlagMode ? 'CSV Diekspor ✓' : 'Ekspor' }}
      </button>
    </div>

    <div class="p-5 space-y-4">
      <!-- TARGET CACAT: Filter tanpa preset -->
      <div
        class="rounded-xl border border-slate-200 bg-white p-4 transition-shadow"
        :class="flagRingClass('no-preset-filter')"
        @click="isFlagMode && handleFlagClick('no-preset-filter', 'Panel Filter Periode Laporan', $event)"
      >
        <div class="mb-3 flex items-center gap-1.5">
          <Filter class="h-3.5 w-3.5 text-fuchsia-500" />
          <p class="text-xs font-bold text-slate-700">Filter Periode Laporan</p>
        </div>
        <!-- CACAT: tidak ada tombol preset "Hari ini / Minggu ini / Bulan lalu" -->
        <!-- Pengguna harus selalu mengisi tanggal manual setiap saat -->
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="mb-1 block text-[11px] font-semibold text-slate-600">Tanggal Mulai</label>
            <input
              v-model="dateFrom"
              type="date"
              :disabled="isFlagMode"
              class="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs focus:border-fuchsia-400 focus:outline-none"
              @change="handleDateInput($event)"
              @click.stop
            />
          </div>
          <div>
            <label class="mb-1 block text-[11px] font-semibold text-slate-600">Tanggal Akhir</label>
            <input
              v-model="dateTo"
              type="date"
              :disabled="isFlagMode"
              class="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs focus:border-fuchsia-400 focus:outline-none"
              @change="handleDateInput($event)"
              @click.stop
            />
          </div>
        </div>
        <p v-if="validationError && !isFlagMode" class="mt-2.5 text-[11px] font-medium text-rose-600">
          {{ validationError }}
        </p>
        <button
          type="button"
          class="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-fuchsia-600 py-2 text-xs font-bold text-white hover:bg-fuchsia-700 transition-colors"
          :class="{ 'pointer-events-none': isFlagMode }"
          @click.stop="handleApplyFilter($event)"
        >
          <BarChart class="h-3.5 w-3.5" />
          Tampilkan Laporan
        </button>
      </div>

      <!-- Chart Area Decoy -->
      <div
        class="rounded-xl border border-slate-200 bg-white p-4 transition-shadow"
        :class="flagRingClass('chart-preview')"
        @click="handleChartArea($event)"
      >
        <div v-if="reportData" class="space-y-3">
          <div class="grid grid-cols-2 gap-3">
            <div class="rounded-lg bg-fuchsia-50 px-3 py-2.5 text-center">
              <p class="text-[11px] text-fuchsia-600">Total Pendapatan</p>
              <p class="text-base font-extrabold text-fuchsia-800">{{ reportData.revenue }}</p>
            </div>
            <div class="rounded-lg bg-slate-50 px-3 py-2.5 text-center">
              <p class="text-[11px] text-slate-500">Total Pesanan</p>
              <p class="text-base font-extrabold text-slate-800">{{ reportData.orders }}</p>
            </div>
          </div>
          <p class="text-[11px] text-slate-400 text-center">{{ reportData.from }} s/d {{ reportData.to }}</p>
        </div>
        <div v-else class="flex flex-col items-center justify-center py-8 text-slate-400">
          <Calendar class="h-8 w-8 opacity-40" />
          <p class="mt-2 text-xs">Pilih rentang tanggal dan klik "Tampilkan Laporan"</p>
        </div>
      </div>
    </div>
  </SimBrowserChrome>
</template>
