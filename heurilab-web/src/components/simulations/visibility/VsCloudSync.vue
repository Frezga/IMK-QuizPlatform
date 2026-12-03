<script setup>
/**
 * VsCloudSync.vue — Simulasi Interaktif H1_02 (Heuristik #01: Visibility of System Status)
 * Tema: Aplikasi Sinkronisasi File Cloud "SyncVault"
 * Cacat: Tombol Sinkronkan diklik tapi status berubah langsung tanpa animasi/progres,
 *        tidak ada feedback apakah proses berhasil atau gagal di tengah jalan.
 */
import { ref, watch } from 'vue'
import { Cloud, RefreshCw, HardDrive, FileText, Image, Archive } from 'lucide-vue-next'
import SimBrowserChrome from '@/components/simulations/SimBrowserChrome.vue'
import { useSimulationFlag } from '@/composables/useSimulationFlag'

const props = defineProps({
  isFlagMode: { type: Boolean, default: false },
  resetTrigger: { type: Number, default: 0 },
  selectedElementId: { type: String, default: '' },
})

const emit = defineEmits(['flag-element'])
const { handleFlagClick, flagRingClass } = useSimulationFlag(props, emit, {
  ringColor: 'ring-sky-600',
  hoverRingColor: 'hover:ring-sky-400',
  selectedBg: 'bg-sky-50',
})

const syncDone = ref(false)
const selectedFileId = ref(null)
const showStorageBreakdown = ref(false)

const files = ref([
  { id: 'f1', name: 'Laporan_Keuangan_Q4.xlsx', size: '2.4 MB', updated: 'Diubah 10 menit lalu', icon: FileText, color: 'text-emerald-600' },
  { id: 'f2', name: 'Desain_UI_Final.fig', size: '18.1 MB', updated: 'Diubah 1 jam lalu', icon: Image, color: 'text-violet-600' },
  { id: 'f3', name: 'Backup_Database_Nov.zip', size: '340 MB', updated: 'Diubah 2 hari lalu', icon: Archive, color: 'text-amber-600' },
])

function resetSimulation() {
  syncDone.value = false
  selectedFileId.value = null
  showStorageBreakdown.value = false
}
watch(() => props.resetTrigger, resetSimulation)

function handleFileRowClick(fileId, event) {
  if (props.isFlagMode) {
    handleFlagClick('file-list-panel', 'Panel Daftar File', event)
    return
  }
  selectedFileId.value = selectedFileId.value === fileId ? null : fileId
}

function handleStorageClick(event) {
  if (props.isFlagMode) {
    handleFlagClick('storage-info-bar', 'Bilah Informasi Penyimpanan', event)
    return
  }
  showStorageBreakdown.value = !showStorageBreakdown.value
}

function handleSyncClick(event) {
  if (props.isFlagMode) {
    handleFlagClick('sync-now-btn', 'Tombol "Sinkronkan Sekarang"', event)
    return
  }
  /* CACAT UTAMA: status langsung berubah ke "Tersinkronkan" tanpa indikator proses
     Pengguna tidak tahu apakah 340MB sudah benar-benar selesai diunggah atau belum */
  syncDone.value = true
}
</script>

<template>
  <SimBrowserChrome
    url="https://app.syncvault.io/dashboard"
    app-name="SyncVault"
    chrome-class="bg-slate-800 border-slate-700 text-slate-300"
    url-pill-class="bg-slate-700 border-slate-600 text-sky-200"
    surface-class="bg-slate-50 text-slate-900"
  >
    <!-- Header -->
    <div class="flex items-center justify-between gap-3 border-b border-slate-200 bg-white px-5 py-3.5">
      <div class="flex items-center gap-2.5">
        <span class="flex h-9 w-9 items-center justify-center rounded-lg bg-sky-500 text-white">
          <Cloud class="h-4 w-4" />
        </span>
        <div>
          <p class="text-sm font-extrabold text-slate-900">SyncVault</p>
          <p class="text-[11px] text-slate-500">Cloud Storage & Backup Otomatis</p>
        </div>
      </div>
      <!-- Decoy: status badge -->
      <span
        class="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-shadow"
        :class="[
          syncDone
            ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
            : 'border-amber-200 bg-amber-50 text-amber-700',
          flagRingClass('status-badge'),
        ]"
        @click="isFlagMode && handleFlagClick('status-badge', 'Badge Status Sinkronisasi', $event)"
      >
        <span class="h-1.5 w-1.5 rounded-full" :class="syncDone ? 'bg-emerald-500' : 'bg-amber-400'" />
        {{ syncDone ? 'Tersinkronkan' : 'Menunggu Sinkronisasi' }}
      </span>
    </div>

    <div class="p-5 space-y-4">
      <!-- Storage Bar Decoy -->
      <div
        class="rounded-xl border border-slate-200 bg-white p-3.5 transition-shadow cursor-pointer"
        :class="flagRingClass('storage-info-bar')"
        @click="handleStorageClick($event)"
      >
        <div class="mb-2 flex items-center justify-between text-xs">
          <div class="flex items-center gap-1.5 font-semibold text-slate-700">
            <HardDrive class="h-3.5 w-3.5 text-sky-500" />
            Kapasitas Tersimpan
          </div>
          <span class="text-slate-500">68.5 GB / 100 GB</span>
        </div>
        <div class="h-2 w-full overflow-hidden rounded-full bg-slate-100">
          <div class="h-full rounded-full bg-sky-500" style="width: 68.5%" />
        </div>
        <div
          v-if="showStorageBreakdown && !isFlagMode"
          class="mt-2.5 flex flex-wrap gap-3 border-t border-slate-100 pt-2 text-[11px] text-slate-500"
        >
          <span><strong class="text-slate-700">38.0 GB</strong> Desain</span>
          <span><strong class="text-slate-700">22.5 GB</strong> Backup</span>
          <span><strong class="text-slate-700">8.0 GB</strong> Dokumen</span>
        </div>
      </div>

      <!-- File List Decoy -->
      <div
        class="rounded-xl border border-slate-200 bg-white transition-shadow"
        :class="flagRingClass('file-list-panel')"
        @click="isFlagMode && handleFlagClick('file-list-panel', 'Panel Daftar File', $event)"
      >
        <div class="border-b border-slate-100 px-4 py-2.5">
          <p class="text-xs font-bold text-slate-700">Antrian Sinkronisasi ({{ files.length }} file)</p>
        </div>
        <div class="divide-y divide-slate-100">
          <div
            v-for="file in files"
            :key="file.id"
            class="flex items-center gap-3 px-4 py-3 cursor-pointer transition-colors"
            :class="[
              selectedFileId === file.id && !isFlagMode ? 'bg-sky-50/70' : 'hover:bg-slate-50',
              { 'pointer-events-none': isFlagMode },
            ]"
            @click.stop="handleFileRowClick(file.id, $event)"
          >
            <component :is="file.icon" class="h-4 w-4 shrink-0" :class="file.color" />
            <div class="min-w-0 flex-1">
              <p class="truncate text-xs font-semibold text-slate-800">{{ file.name }}</p>
              <p class="text-[11px] text-slate-400">
                {{ file.size }}<template v-if="selectedFileId === file.id && !isFlagMode"> · {{ file.updated }}</template>
              </p>
            </div>
            <span
              class="rounded-full px-2 py-0.5 text-[11px] font-medium"
              :class="syncDone ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'"
            >
              {{ syncDone ? 'Selesai' : 'Menunggu' }}
            </span>
          </div>
        </div>
      </div>

      <!-- ACTION ROW -->
      <div class="flex flex-wrap items-center justify-between gap-3">
        <!-- TARGET CACAT UTAMA -->
        <button
          type="button"
          class="inline-flex items-center gap-2 rounded-lg bg-sky-600 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-sky-700"
          :class="flagRingClass('sync-now-btn')"
          @click="handleSyncClick($event)"
        >
          <RefreshCw class="h-3.5 w-3.5" />
          {{ syncDone && !isFlagMode ? 'Tersinkronkan' : 'Sinkronkan Sekarang' }}
        </button>
        <p class="text-[11px] text-slate-400">
          {{ syncDone ? 'Terakhir disinkronkan: Baru saja' : 'Terakhir disinkronkan: 2 hari lalu' }}
        </p>
      </div>
    </div>
  </SimBrowserChrome>
</template>
