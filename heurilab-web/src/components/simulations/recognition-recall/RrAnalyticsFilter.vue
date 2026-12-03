<script setup>
/**
 * RrAnalyticsFilter.vue — Simulasi Interaktif #3 (Heuristik #06: Recognition Rather than Recall)
 * Gaya Web: Business Intelligence Dashboard "PulseMetrics" (Indigo & Ice Blue)
 */
import { computed, ref, watch } from 'vue'
import { BarChart3, Download, Search, Calendar } from 'lucide-vue-next'
import SimBrowserChrome from '@/components/simulations/SimBrowserChrome.vue'
import { useSimulationFlag } from '@/composables/useSimulationFlag'

const props = defineProps({
  isFlagMode: { type: Boolean, default: false },
  resetTrigger: { type: Number, default: 0 },
  selectedElementId: { type: String, default: '' },
})

const emit = defineEmits(['flag-element'])
const { handleFlagClick, flagRingClass } = useSimulationFlag(props, emit, {
  ringColor: 'ring-indigo-600',
  hoverRingColor: 'hover:ring-sky-400',
  selectedBg: 'bg-indigo-50',
})

const TRANSACTIONS = [
  { id: 'INV-1041', customer: 'PT Karya Digital', status: 'Lunas', region: 'Jakarta', amount: 'Rp12.400.000' },
  { id: 'INV-1042', customer: 'Studio Grafis Nusa', status: 'Tertunda', region: 'Bandung', amount: 'Rp4.250.000' },
  { id: 'INV-1043', customer: 'Klinik Sehat Sentosa', status: 'Lunas', region: 'Surabaya', amount: 'Rp8.900.000' },
]

const RANGE_METRICS = {
  '7D': { volume: 'Rp6.850.000', count: '38 Transaksi', rate: '94,7%' },
  '30D': { volume: 'Rp25.550.000', count: '142 Transaksi', rate: '91,4%' },
  '90D': { volume: 'Rp74.120.000', count: '419 Transaksi', rate: '89,8%' },
}

const dateRange = ref('30D')
const querySyntax = ref('')
const queryMessage = ref('Menampilkan 3 dari 3 transaksi terbaru.')
const exportNotice = ref('')
let exportTimer = null

const currentMetrics = computed(() => RANGE_METRICS[dateRange.value] || RANGE_METRICS['30D'])

function resetSimulation() {
  dateRange.value = '30D'
  querySyntax.value = ''
  queryMessage.value = 'Menampilkan 3 dari 3 transaksi terbaru.'
  exportNotice.value = ''
  if (exportTimer) clearTimeout(exportTimer)
}

watch(() => props.resetTrigger, resetSimulation)

const filteredRows = computed(() => {
  const q = querySyntax.value.trim().toLowerCase()
  if (!q) return TRANSACTIONS
  if (q === 'st:paid' || q === 'loc:jkt') {
    return q === 'st:paid'
      ? TRANSACTIONS.filter((t) => t.status === 'Lunas')
      : TRANSACTIONS.filter((t) => t.region === 'Jakarta')
  }
  return []
})

function runFilterQuery() {
  if (props.isFlagMode) return
  const q = querySyntax.value.trim()
  if (!q) {
    queryMessage.value = 'Menampilkan seluruh data. Ketik kueri filter lalu tekan Terapkan.'
    return
  }
  if (q.toLowerCase() === 'st:paid' || q.toLowerCase() === 'loc:jkt') {
    queryMessage.value = 'Filter berhasil diterapkan.'
  } else {
    queryMessage.value = `Error: Sintaks filter "${q}" tidak valid.`
  }
}

function handleExportCsv(event) {
  if (props.isFlagMode) {
    handleFlagClick('export-csv-btn', 'Tombol "Ekspor CSV"', event)
    return
  }
  exportNotice.value = `pulsemetrics-${dateRange.value.toLowerCase()}.csv siap diunduh`
  if (exportTimer) clearTimeout(exportTimer)
  exportTimer = setTimeout(() => {
    exportNotice.value = ''
  }, 2600)
}
</script>

<template>
  <SimBrowserChrome
    url="https://bi.pulsemetrics.co/reports/transactions"
    app-name="PulseMetrics BI"
    chrome-class="bg-indigo-950 border-indigo-900 text-indigo-200"
    url-pill-class="bg-indigo-900/70 border-indigo-800 text-sky-200"
    surface-class="bg-slate-50 text-slate-900"
  >
    <!-- Header Bar -->
    <div class="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-5 py-3.5">
      <div class="flex items-center gap-2.5">
        <span class="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white">
          <BarChart3 class="h-4 w-4" />
        </span>
        <div>
          <h3 class="text-sm font-extrabold text-slate-900">PulseMetrics Analitik</h3>
          <p class="text-[11px] text-slate-500">Laporan Transaksi Perusahaan</p>
        </div>
      </div>

      <div class="flex flex-wrap items-center gap-2">
        <!-- Decoy 1: Date Range Pills -->
        <div
          class="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 p-1 transition-shadow"
          :class="flagRingClass('date-range-pills')"
          @click="isFlagMode && handleFlagClick('date-range-pills', 'Pilihan Rentang Waktu Laporan (7H / 30H / 90H)', $event)"
        >
          <Calendar class="ml-1.5 h-3.5 w-3.5 text-slate-400" />
          <button
            v-for="range in ['7D', '30D', '90D']"
            :key="range"
            type="button"
            class="rounded px-2 py-1 text-[11px] font-bold transition-colors"
            :class="[
              dateRange === range ? 'bg-indigo-600 text-white' : 'text-slate-600 hover:bg-white',
              { 'pointer-events-none': isFlagMode },
            ]"
            @click.stop="dateRange = range"
          >
            {{ range }}
          </button>
        </div>

        <!-- Decoy 2: Export Button -->
        <button
          type="button"
          class="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors"
          :class="[
            exportNotice && !isFlagMode
              ? 'border-emerald-300 bg-emerald-50 text-emerald-700'
              : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50',
            flagRingClass('export-csv-btn'),
          ]"
          @click="handleExportCsv($event)"
        >
          <Download class="h-3.5 w-3.5 text-indigo-600" />
          <span>{{ exportNotice && !isFlagMode ? 'CSV Diekspor ✓' : 'Ekspor CSV' }}</span>
        </button>
      </div>
    </div>

    <div class="space-y-4 p-5">
      <div
        v-if="exportNotice && !isFlagMode"
        class="rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs font-medium text-emerald-800"
      >
        Berkas <strong>{{ exportNotice }}</strong> berhasil dibuat dari tampilan saat ini.
      </div>

      <!-- Decoy 3: KPI Summary Cards -->
      <div
        class="grid gap-3 rounded-xl border border-slate-200 bg-white p-3.5 transition-shadow sm:grid-cols-3"
        :class="flagRingClass('kpi-summary-cards')"
        @click="isFlagMode && handleFlagClick('kpi-summary-cards', 'Kartu Ringkasan KPI Pendapatan', $event)"
      >
        <div class="rounded-lg bg-indigo-50/70 p-3">
          <p class="text-[11px] font-medium text-indigo-700">Volume ({{ dateRange }})</p>
          <p class="mt-0.5 text-base font-extrabold text-slate-900 tabular-nums">{{ currentMetrics.volume }}</p>
        </div>
        <div class="rounded-lg bg-slate-50 p-3">
          <p class="text-[11px] font-medium text-slate-500">Total Faktur</p>
          <p class="mt-0.5 text-base font-extrabold text-slate-900 tabular-nums">{{ currentMetrics.count }}</p>
        </div>
        <div class="rounded-lg bg-slate-50 p-3">
          <p class="text-[11px] font-medium text-slate-500">Tingkat Pelunasan</p>
          <p class="mt-0.5 text-base font-extrabold text-emerald-600 tabular-nums">{{ currentMetrics.rate }}</p>
        </div>
      </div>

      <!-- CACAT DESAIN INTI (#06): Kotak filter teks kosong memaksa user hafal sintaks kueri tanpa dropdown/chip pilihan -->
      <div
        class="flex flex-col gap-2 rounded-xl border border-slate-200 bg-white p-3 transition-shadow sm:flex-row sm:items-center"
        :class="flagRingClass('command-filter-input')"
        @click="isFlagMode && handleFlagClick('command-filter-input', 'Kolom Filter Pencarian Tabel', $event)"
      >
        <div class="relative flex-1">
          <Search class="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
          <input
            v-model="querySyntax"
            type="text"
            :disabled="isFlagMode"
            placeholder="Ketik perintah filter..."
            class="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 font-mono text-xs text-slate-900 placeholder:font-sans placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none"
            @click.stop
            @keyup.enter="runFilterQuery"
          />
        </div>
        <button
          type="button"
          class="shrink-0 rounded-lg bg-indigo-600 px-4 py-2 text-xs font-bold text-white hover:bg-indigo-700"
          :class="{ 'pointer-events-none': isFlagMode }"
          @click.stop="runFilterQuery"
        >
          Terapkan Filter
        </button>
      </div>

      <p
        v-if="!isFlagMode"
        class="rounded-lg border border-indigo-200 bg-indigo-50/70 px-3.5 py-2 text-xs text-indigo-950"
      >
        {{ queryMessage }}
      </p>

      <!-- Decoy 4: Data Table -->
      <div
        class="overflow-hidden rounded-xl border border-slate-200 bg-white transition-shadow"
        :class="flagRingClass('data-table-preview')"
        @click="isFlagMode && handleFlagClick('data-table-preview', 'Tabel Daftar Transaksi Pelanggan', $event)"
      >
        <table class="w-full text-left text-xs">
          <thead class="border-b border-slate-200 bg-slate-50 text-[11px] font-bold text-slate-500">
            <tr>
              <th class="px-4 py-2.5">Faktur</th>
              <th class="px-4 py-2.5">Pelanggan</th>
              <th class="px-4 py-2.5">Status</th>
              <th class="px-4 py-2.5">Wilayah</th>
              <th class="px-4 py-2.5 text-right">Nominal</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            <tr v-if="filteredRows.length === 0">
              <td colspan="5" class="px-4 py-5 text-center text-slate-500">
                Tidak ada hasil untuk kueri tersebut.
              </td>
            </tr>
            <tr v-for="row in filteredRows" :key="row.id">
              <td class="px-4 py-2.5 font-mono font-semibold text-slate-700">{{ row.id }}</td>
              <td class="px-4 py-2.5 font-medium text-slate-900">{{ row.customer }}</td>
              <td class="px-4 py-2.5">
                <span
                  class="rounded-full px-2 py-0.5 text-[10px] font-bold"
                  :class="row.status === 'Lunas' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-800'"
                >
                  {{ row.status }}
                </span>
              </td>
              <td class="px-4 py-2.5 text-slate-600">{{ row.region }}</td>
              <td class="px-4 py-2.5 text-right font-bold tabular-nums">{{ row.amount }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </SimBrowserChrome>
</template>
