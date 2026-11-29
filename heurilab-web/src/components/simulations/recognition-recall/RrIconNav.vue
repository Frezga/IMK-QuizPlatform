<script setup>
/**
 * RrIconNav.vue — Simulasi Interaktif #1 (Heuristik #06: Recognition Rather than Recall)
 * Gaya Web: Cloud Docs Workspace "DocsCraft" (Cobalt Blue & Clean Notion Aesthetic)
 */
import { ref, watch } from 'vue'
import {
  FileText,
  SlidersHorizontal,
  GitBranch,
  Layers,
  Bookmark,
  Share2,
  Cpu,
  Search,
  Save,
  Users,
} from 'lucide-vue-next'
import SimBrowserChrome from '@/components/simulations/SimBrowserChrome.vue'
import { useSimulationFlag } from '@/composables/useSimulationFlag'

const props = defineProps({
  isFlagMode: { type: Boolean, default: false },
  resetTrigger: { type: Number, default: 0 },
  selectedElementId: { type: String, default: '' },
})

const emit = defineEmits(['flag-element'])
const { handleFlagClick, flagRingClass } = useSimulationFlag(props, emit, {
  ringColor: 'ring-blue-600',
  hoverRingColor: 'hover:ring-sky-400',
  selectedBg: 'bg-blue-50',
})

const searchQuery = ref('')
const docTitle = ref('Spec Antarmuka v2.4')
const actionNotice = ref('Dokumen siap. Pilih perintah di bilah atas atau gunakan pencarian untuk menavigasi isi.')

watch(
  () => props.resetTrigger,
  () => {
    searchQuery.value = ''
    docTitle.value = 'Spec Antarmuka v2.4'
    actionNotice.value = 'Dokumen siap. Pilih perintah di bilah atas atau gunakan pencarian untuk menavigasi isi.'
  }
)

const abstractIcons = [
  { id: 'act-1', icon: SlidersHorizontal, feedback: 'Perintah #1 (Panel Pengaturan Tampilan) aktif.' },
  { id: 'act-2', icon: GitBranch, feedback: 'Perintah #2 (Cabang Revisi) aktif.' },
  { id: 'act-3', icon: Layers, feedback: 'Perintah #3 (Susunan Blok) aktif.' },
  { id: 'act-4', icon: Bookmark, feedback: 'Perintah #4 (Tandai Bagian) aktif.' },
  { id: 'act-5', icon: Share2, feedback: 'Perintah #5 (Tautan Berbagi) aktif.' },
  { id: 'act-6', icon: Cpu, feedback: 'Perintah #6 (Otomasi Dokumen) aktif.' },
]

function handleIconClick(item) {
  if (props.isFlagMode) return
  actionNotice.value = item.feedback
}

function handleSaveClick(event) {
  if (props.isFlagMode) {
    handleFlagClick('doc-save-btn', 'Tombol "Simpan Draf"', event)
    return
  }
  actionNotice.value = 'Draf dokumen berhasil disimpan secara otomatis.'
}
</script>

<template>
  <SimBrowserChrome
    url="https://app.docscraft.io/docs/spec-v24"
    app-name="DocsCraft Cloud"
    chrome-class="bg-slate-100 border-slate-200 text-slate-600"
    url-pill-class="bg-white border-slate-200 text-slate-600"
    surface-class="bg-white text-slate-900"
  >
    <!-- Top Workspace App Header -->
    <div class="flex flex-col gap-3 border-b border-slate-200 bg-slate-50/70 px-5 py-3.5 lg:flex-row lg:items-center lg:justify-between">
      <!-- Decoy 1: Judul Dokumen -->
      <div
        class="flex items-center gap-2.5 rounded-lg p-1.5 transition-shadow"
        :class="flagRingClass('doc-title-header')"
        @click="isFlagMode && handleFlagClick('doc-title-header', 'Header Judul & Lokasi Dokumen', $event)"
      >
        <span class="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white">
          <FileText class="h-4 w-4" :stroke-width="2" />
        </span>
        <div>
          <p class="text-sm font-bold text-slate-900">{{ docTitle }}</p>
          <p class="text-[11px] text-slate-500">Folder Tim Produk · Diedit barusan</p>
        </div>
      </div>

      <!-- Toolbar Ikon -->
      <div
        class="inline-flex flex-wrap items-center gap-1 rounded-lg border border-slate-200 bg-white p-1 shadow-2xs transition-shadow"
        :class="flagRingClass('icon-only-toolbar')"
        @click="isFlagMode && handleFlagClick('icon-only-toolbar', 'Bilah Alat Ikon (Toolbar Atas)', $event)"
      >
        <button
          v-for="item in abstractIcons"
          :key="item.id"
          type="button"
          class="flex h-8 w-8 items-center justify-center rounded-md text-slate-600 transition-colors hover:bg-slate-100 hover:text-blue-600"
          :class="{ 'pointer-events-none': isFlagMode }"
          @click.stop="handleIconClick(item)"
        >
          <component :is="item.icon" class="h-4 w-4" :stroke-width="1.75" />
        </button>
      </div>
    </div>

    <div class="p-5 space-y-4">
      <!-- Action & Search Row -->
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <!-- Decoy 2: Kolom Pencarian -->
        <div
          class="relative flex-1 rounded-lg border border-slate-200 bg-slate-50 transition-shadow"
          :class="flagRingClass('doc-search-bar')"
          @click="isFlagMode && handleFlagClick('doc-search-bar', 'Kolom Pencarian Isi Dokumen', $event)"
        >
          <Search class="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            v-model="searchQuery"
            type="text"
            :disabled="isFlagMode"
            placeholder="Cari subjudul atau kata kunci di dokumen..."
            class="w-full rounded-lg bg-transparent py-2 pl-9 pr-3 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none"
          />
        </div>

        <div class="flex items-center gap-2">
          <!-- Decoy 3: Kolaborator -->
          <div
            class="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 transition-shadow"
            :class="flagRingClass('doc-collab-pill')"
            @click="isFlagMode && handleFlagClick('doc-collab-pill', 'Indikator Anggota Kolaborator Online', $event)"
          >
            <Users class="h-3.5 w-3.5 text-blue-600" />
            <span>3 Online</span>
          </div>

          <!-- Decoy 4: Tombol Simpan Berlabel -->
          <button
            type="button"
            class="inline-flex items-center justify-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
            :class="flagRingClass('doc-save-btn')"
            @click="handleSaveClick($event)"
          >
            <Save class="h-3.5 w-3.5" />
            <span>Simpan Draf</span>
          </button>
        </div>
      </div>

      <!-- Decoy 5: Kanvas Dokumen -->
      <div
        class="rounded-xl border border-slate-200 bg-slate-50/70 p-4 transition-shadow"
        :class="flagRingClass('doc-preview-canvas')"
        @click="isFlagMode && handleFlagClick('doc-preview-canvas', 'Area Kanvas & Catatan Aktivitas Dokumen', $event)"
      >
        <p class="text-[11px] font-bold uppercase tracking-wider text-blue-700">Log Aktivitas Bilah Alat</p>
        <p class="mt-1.5 text-xs leading-relaxed text-slate-700">
          {{ actionNotice }}
        </p>
      </div>
    </div>
  </SimBrowserChrome>
</template>
