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
const statusMsg = ref('')
const reportData = ref(null)
const manualFillCount = ref(0)

function resetSimulation() {
  dateFrom.value = ''
  dateTo.value = ''
  statusMsg.value = ''
  reportData.value = null
  manualFillCount.value = 0
}
watch(() => props.resetTrigger, resetSimulation)

function handleDateInput(field, event) {
  if (props.isFlagMode) {
    handleFlagClick('no-preset-filter', 'Area Filter Tanpa Tombol Preset Cepat', event)
    return
  }
  manualFillCount.value++
  statusMsg.value = `Field "${field}" diisi manual. Sudah ${manualFillCount.value} kali isi manual — tidak ada tombol preset "Hari ini" atau "Bulan ini".`
}

function handleApplyFilter(event) {
  if (props.isFlagMode) {
    handleFlagClick('no-preset-filter', 'Area Filter Tanpa Tombol Preset Cepat', event)
    return
  }
  if (!dateFrom.value || !dateTo.value) {
    statusMsg.value = 'Isi tanggal mulai dan akhir terlebih dahulu. Tidak ada shortcut preset tersedia!'
    return
  }
  reportData.value = { from: dateFrom.value, to: dateTo.value, revenue: 'Rp48.750.000', orders: 312 }
  statusMsg.value = 'Laporan berhasil dimuat.'
}

function handleExport(event) {
  if (props.isFlagMode) {
    handleFlagClick('export-btn', 'Tombol Ekspor Laporan', event)
    return
  }
  statusMsg.value = 'Laporan diekspor ke CSV.'
}

function handleChartArea(event) {
  if (props.isFlagMode) {
    handleFlagClick('chart-preview', 'Area Pratinjau Grafik Penjualan', event)
    return
  }
  statusMsg.value = 'Grafik penjualan dipilih.'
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
        class="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-fuchsia-50 hover:text-fuchsia-700 transition-colors"
        :class="flagRingClass('export-btn')"
        @click="handleExport($event)"
      >
        <Download class="h-3.5 w-3.5" />
        Ekspor
      </button>
    </div>

    <div class="p-5 space-y-4">
      <!-- TARGET CACAT: Filter tanpa preset -->
      <div
        class="rounded-xl border border-slate-200 bg-white p-4 transition-shadow"
        :class="flagRingClass('no-preset-filter')"
        @click="isFlagMode && handleFlagClick('no-preset-filter', 'Area Filter Tanpa Tombol Preset Cepat', $event)"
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
              @change="handleDateInput('Tanggal Mulai', $event)"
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
              @change="handleDateInput('Tanggal Akhir', $event)"
              @click.stop
            />
          </div>
        </div>
        <p class="mt-2 text-[11px] text-slate-400">
          ⚠ Tidak tersedia tombol preset (Hari ini / 7 Hari / Bulan ini). Isi tanggal manual setiap saat.
        </p>
        <button
          type="button"
          class="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-fuchsia-600 py-2 text-xs font-bold text-white hover:bg-fuchsia-700 transition-colors"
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

      <p v-if="statusMsg && !isFlagMode" class="rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-xs text-slate-700">
        {{ statusMsg }}
      </p>
    </div>
  </SimBrowserChrome>
</template>
