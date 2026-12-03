<script setup>
/**
 * EpWorkspaceDelete.vue — Simulasi Interaktif #5 (Heuristik #05: Error Prevention)
 * Gaya Web: Pengaturan Workspace SaaS "TaskFlow Pro" (Violet/Indigo & Crisp Slate)
 * Cacat: Tombol "Hapus Workspace Permanen" langsung menghapus seluruh workspace & 28 proyek
 *        dalam 1 klik tanpa dialog konfirmasi maupun verifikasi ketik ulang nama/password.
 */
import { ref, watch } from 'vue'
import { Building2, Users, Download, ShieldAlert, Trash2, Check, RotateCcw, UserCog } from 'lucide-vue-next'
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

const workspaceName = ref('Tim Produk Nusantara')
const selectedOwner = ref('Rina Putri (Admin)')
const nameSaved = ref(false)
const archiveExported = ref(false)
const workspaceDeleted = ref(false)
let saveTimer = null
let exportTimer = null

function resetSimulation() {
  workspaceName.value = 'Tim Produk Nusantara'
  selectedOwner.value = 'Rina Putri (Admin)'
  nameSaved.value = false
  archiveExported.value = false
  workspaceDeleted.value = false
  if (saveTimer) clearTimeout(saveTimer)
  if (exportTimer) clearTimeout(exportTimer)
}

watch(() => props.resetTrigger, resetSimulation)

watch(
  () => props.isFlagMode,
  (flagActive) => {
    if (flagActive && workspaceDeleted.value) {
      workspaceDeleted.value = false
    }
  }
)

function handleSaveWorkspace() {
  if (props.isFlagMode) return
  nameSaved.value = true
  if (saveTimer) clearTimeout(saveTimer)
  saveTimer = setTimeout(() => {
    nameSaved.value = false
  }, 1800)
}

function handleExportArchive(event) {
  if (props.isFlagMode) {
    handleFlagClick('export-data-btn', 'Tombol "Ekspor Arsip Proyek"', event)
    return
  }
  archiveExported.value = true
  if (exportTimer) clearTimeout(exportTimer)
  exportTimer = setTimeout(() => {
    archiveExported.value = false
  }, 2400)
}

/**
 * CACAT DESAIN INTI (#05):
 * Menghapus seluruh workspace & data proyek secara permanen dalam 1 klik
 * tanpa dialog konfirmasi maupun verifikasi ketik ulang nama/password.
 */
function handleDeleteWorkspace(event) {
  if (props.isFlagMode) {
    handleFlagClick('delete-workspace-btn', 'Tombol "Hapus Workspace Permanen"', event)
    return
  }
  workspaceDeleted.value = true
}
</script>

<template>
  <SimBrowserChrome
    url="https://app.taskflow.io/settings/workspace"
    app-name="TaskFlow Pro"
    chrome-class="bg-indigo-950 border-indigo-900 text-indigo-200"
    url-pill-class="bg-indigo-900/70 border-indigo-800 text-indigo-100"
    surface-class="relative bg-slate-100 text-slate-900"
  >
    <!-- Header -->
    <div class="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-5 py-3.5">
      <div class="flex items-center gap-2.5">
        <span class="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-600 text-white">
          <Building2 class="h-4 w-4" />
        </span>
        <div>
          <p class="text-sm font-extrabold text-slate-900">Pengaturan Workspace</p>
          <p class="text-[11px] text-slate-500">TaskFlow Pro · {{ workspaceName }}</p>
        </div>
      </div>

      <!-- Decoy 1: Ekspor Arsip -->
      <button
        type="button"
        class="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors"
        :class="[
          archiveExported && !isFlagMode
            ? 'border-emerald-300 bg-emerald-50 text-emerald-700'
            : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50',
          flagRingClass('export-data-btn'),
        ]"
        @click="handleExportArchive($event)"
      >
        <Check v-if="archiveExported && !isFlagMode" class="h-3.5 w-3.5" />
        <Download v-else class="h-3.5 w-3.5 text-violet-600" />
        <span>{{ archiveExported && !isFlagMode ? 'Arsip ZIP Siap ✓' : 'Ekspor Arsip Proyek' }}</span>
      </button>
    </div>

    <!-- Deleted Workspace Screen (setelah 1 klik tanpa konfirmasi) -->
    <div v-if="workspaceDeleted && !isFlagMode" class="p-6">
      <div class="rounded-xl border border-rose-200 bg-white p-6 text-center shadow-xs space-y-2.5">
        <Trash2 class="mx-auto h-9 w-9 text-rose-500" />
        <p class="text-sm font-extrabold text-rose-700">
          Workspace "{{ workspaceName }}" Telah Dihapus Permanen
        </p>
        <p class="text-xs text-slate-600">
          Seluruh 28 proyek, riwayat tugas, dan akses 14 anggota tim telah dihapus dari server TaskFlow Pro.
        </p>
        <button
          type="button"
          class="mt-2 inline-flex items-center gap-1.5 rounded-lg bg-violet-600 px-4 py-2 text-xs font-bold text-white hover:bg-violet-700"
          @click="resetSimulation"
        >
          <RotateCcw class="h-3.5 w-3.5" />
          Pulihkan Simulasi
        </button>
      </div>
    </div>

    <!-- Main Settings Body -->
    <div v-else class="p-4 sm:p-5 space-y-3.5">
      <!-- Decoy 2: Info Anggota & Paket -->
      <div
        class="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 transition-shadow"
        :class="flagRingClass('member-count-card')"
        @click="isFlagMode && handleFlagClick('member-count-card', 'Kartu Status Anggota & Proyek', $event)"
      >
        <div class="flex items-center gap-2.5">
          <Users class="h-4 w-4 text-violet-600" />
          <div>
            <p class="text-xs font-bold text-slate-800">14 Anggota Aktif · 28 Proyek Berjalan</p>
            <p class="text-[11px] text-slate-500">Paket Pro Tahunan · Aktif hingga Des 2027</p>
          </div>
        </div>
        <span class="rounded-full bg-violet-50 px-2.5 py-0.5 text-[11px] font-bold text-violet-700">Pro Plan</span>
      </div>

      <!-- Decoy 3: Ubah Nama Workspace -->
      <div
        class="rounded-xl border border-slate-200 bg-white p-4 space-y-2 transition-shadow"
        :class="flagRingClass('workspace-info-card')"
        @click="isFlagMode && handleFlagClick('workspace-info-card', 'Kolom Nama Workspace', $event)"
      >
        <label class="block text-xs font-bold text-slate-800">Nama Workspace</label>
        <div class="flex gap-2">
          <input
            v-model="workspaceName"
            type="text"
            :disabled="isFlagMode"
            class="flex-1 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs text-slate-900 focus:border-violet-500 focus:bg-white focus:outline-none"
            @click.stop
          />
          <button
            type="button"
            class="rounded-lg px-3.5 py-1.5 text-xs font-bold text-white transition-colors"
            :class="[nameSaved && !isFlagMode ? 'bg-emerald-600' : 'bg-violet-600 hover:bg-violet-700', { 'pointer-events-none': isFlagMode }]"
            @click.stop="handleSaveWorkspace"
          >
            {{ nameSaved && !isFlagMode ? 'Tersimpan ✓' : 'Simpan' }}
          </button>
        </div>
      </div>

      <!-- Decoy 4: Transfer Kepemilikan -->
      <div
        class="flex flex-col gap-2 rounded-xl border border-slate-200 bg-white p-4 transition-shadow sm:flex-row sm:items-center sm:justify-between"
        :class="flagRingClass('transfer-owner-card')"
        @click="isFlagMode && handleFlagClick('transfer-owner-card', 'Pengaturan Alih Kepemilikan Workspace', $event)"
      >
        <div class="flex items-center gap-2">
          <UserCog class="h-4 w-4 text-slate-500" />
          <div>
            <p class="text-xs font-bold text-slate-800">Pemilik Utama Workspace</p>
            <p class="text-[11px] text-slate-500">Pilih admin pengganti jika ingin mengalihkan hak pemilik</p>
          </div>
        </div>
        <select
          v-model="selectedOwner"
          :disabled="isFlagMode"
          class="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs text-slate-700 focus:outline-none"
          @click.stop
        >
          <option>Rina Putri (Admin)</option>
          <option>Bima Pratama (Admin)</option>
        </select>
      </div>

      <!-- Zona Berbahaya: CACAT DESAIN INTI (#05) -->
      <div class="flex flex-col gap-3 rounded-xl border border-rose-200 bg-rose-50/70 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div class="flex items-start gap-2">
          <ShieldAlert class="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
          <div>
            <p class="text-xs font-bold text-rose-900">Hapus Workspace</p>
            <p class="text-[11px] text-rose-700">Seluruh 28 proyek dan data anggota akan terhapus permanen.</p>
          </div>
        </div>

        <button
          type="button"
          class="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg bg-rose-600 px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-rose-700"
          :class="flagRingClass('delete-workspace-btn')"
          @click="handleDeleteWorkspace($event)"
        >
          <Trash2 class="h-3.5 w-3.5" />
          <span>Hapus Workspace Permanen</span>
        </button>
      </div>
    </div>
  </SimBrowserChrome>
</template>
