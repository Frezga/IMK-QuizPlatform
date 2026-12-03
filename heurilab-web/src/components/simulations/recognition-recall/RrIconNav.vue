<script setup>
/**
 * RrIconNav.vue — Simulasi Interaktif #1 (Heuristik #06: Recognition Rather than Recall)
 * Gaya Web: Cloud Docs Workspace "DocsCraft" (Cobalt Blue & Clean Notion Aesthetic)
 */
import { computed, ref, watch } from 'vue'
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
  Check,
  Copy,
  X,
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

const DOC_SECTIONS = [
  {
    id: 'sec-1',
    heading: '1. Ringkasan Eksekutif',
    body: 'Dokumen ini merangkum standar antarmuka DocsCraft v2.4 untuk seluruh modul web dan mobile.',
  },
  {
    id: 'sec-2',
    heading: '2. Tipografi & Hierarki Visual',
    body: 'Judul halaman memakai bobot Bold 20px, sedangkan teks isi menggunakan ukuran 14px dengan spasi baris 1.6.',
  },
  {
    id: 'sec-3',
    heading: '3. Komponen Tombol & Aksi',
    body: 'Tombol aksi utama memakai warna Cobalt Blue dengan label kata kerja spesifik agar mudah dikenali.',
  },
]

const searchQuery = ref('')
const docTitle = ref('Spec Antarmuka v2.4')
const lastSavedLabel = ref('Diedit barusan')
const savedFlash = ref(false)
const activeToolbarPanel = ref(null)
const showBlockOutlines = ref(false)
const isBookmarked = ref(false)
const compactDensity = ref(false)
const showCollabList = ref(false)
const linkCopied = ref(false)

let savedTimer = null

function resetSimulation() {
  searchQuery.value = ''
  docTitle.value = 'Spec Antarmuka v2.4'
  lastSavedLabel.value = 'Diedit barusan'
  savedFlash.value = false
  activeToolbarPanel.value = null
  showBlockOutlines.value = false
  isBookmarked.value = false
  compactDensity.value = false
  showCollabList.value = false
  linkCopied.value = false
  if (savedTimer) clearTimeout(savedTimer)
}

watch(() => props.resetTrigger, resetSimulation)

const filteredSections = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  if (!q) return DOC_SECTIONS
  return DOC_SECTIONS.filter(
    (s) => s.heading.toLowerCase().includes(q) || s.body.toLowerCase().includes(q),
  )
})

// Sengaja tanpa label maupun tooltip pada tombol agar cacat #06 tetap otentik
const abstractIcons = [
  { id: 'display', icon: SlidersHorizontal },
  { id: 'history', icon: GitBranch },
  { id: 'blocks', icon: Layers },
  { id: 'bookmark', icon: Bookmark },
  { id: 'share', icon: Share2 },
  { id: 'ai', icon: Cpu },
]

function isIconActive(id) {
  if (id === 'blocks') return showBlockOutlines.value
  if (id === 'bookmark') return isBookmarked.value
  return activeToolbarPanel.value === id
}

function handleIconClick(item) {
  if (props.isFlagMode) return
  showCollabList.value = false
  if (item.id === 'blocks') {
    showBlockOutlines.value = !showBlockOutlines.value
    return
  }
  if (item.id === 'bookmark') {
    isBookmarked.value = !isBookmarked.value
    return
  }
  activeToolbarPanel.value = activeToolbarPanel.value === item.id ? null : item.id
  linkCopied.value = false
}

function handleSaveClick(event) {
  if (props.isFlagMode) {
    handleFlagClick('doc-save-btn', 'Tombol "Simpan Draf"', event)
    return
  }
  savedFlash.value = true
  lastSavedLabel.value = 'Tersimpan barusan'
  if (savedTimer) clearTimeout(savedTimer)
  savedTimer = setTimeout(() => {
    savedFlash.value = false
  }, 2200)
}

function handleCollabClick(event) {
  if (props.isFlagMode) {
    handleFlagClick('doc-collab-pill', 'Indikator Anggota Kolaborator Online', event)
    return
  }
  showCollabList.value = !showCollabList.value
}

function copyShareLink() {
  linkCopied.value = true
  try {
    navigator.clipboard?.writeText('https://app.docscraft.io/docs/spec-v24')
  } catch {
    // Abaikan jika clipboard API dibatasi browser
  }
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
          <div class="flex items-center gap-2">
            <p class="text-sm font-bold text-slate-900">{{ docTitle }}</p>
            <span
              v-if="isBookmarked && !isFlagMode"
              class="inline-flex items-center gap-1 rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold text-amber-800"
            >
              <Bookmark class="h-2.5 w-2.5 fill-current" />
              Ditandai
            </span>
          </div>
          <p class="text-[11px] text-slate-500">Folder Tim Produk · {{ lastSavedLabel }}</p>
        </div>
      </div>

      <!-- Toolbar Ikon (TARGET CACAT #06: 6 ikon abstrak tanpa label maupun tooltip) -->
      <div
        class="inline-flex flex-wrap items-center gap-1 rounded-lg border border-slate-200 bg-white p-1 shadow-2xs transition-shadow"
        :class="flagRingClass('icon-only-toolbar')"
        @click="isFlagMode && handleFlagClick('icon-only-toolbar', 'Bilah Alat Ikon (Toolbar Atas)', $event)"
      >
        <button
          v-for="item in abstractIcons"
          :key="item.id"
          type="button"
          class="flex h-8 w-8 items-center justify-center rounded-md transition-colors"
          :class="[
            isIconActive(item.id) && !isFlagMode
              ? 'bg-blue-50 text-blue-600 ring-1 ring-blue-200'
              : 'text-slate-600 hover:bg-slate-100 hover:text-blue-600',
            { 'pointer-events-none': isFlagMode },
          ]"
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
          class="relative flex-1 rounded-lg border border-slate-200 bg-slate-50 transition-shadow focus-within:border-blue-500 focus-within:bg-white"
          :class="flagRingClass('doc-search-bar')"
          @click="isFlagMode && handleFlagClick('doc-search-bar', 'Kolom Pencarian Isi Dokumen', $event)"
        >
          <Search class="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            v-model="searchQuery"
            type="text"
            :disabled="isFlagMode"
            placeholder="Cari subjudul atau kata kunci di dokumen..."
            class="w-full rounded-lg bg-transparent py-2 pl-9 pr-8 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none"
          />
          <button
            v-if="searchQuery && !isFlagMode"
            type="button"
            class="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
            aria-label="Bersihkan pencarian"
            @click.stop="searchQuery = ''"
          >
            <X class="h-3.5 w-3.5" />
          </button>
        </div>

        <div class="relative flex items-center gap-2">
          <!-- Decoy 3: Kolaborator -->
          <button
            type="button"
            class="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50"
            :class="flagRingClass('doc-collab-pill')"
            @click="handleCollabClick($event)"
          >
            <Users class="h-3.5 w-3.5 text-blue-600" />
            <span>3 Online</span>
          </button>

          <!-- Popover daftar kolaborator -->
          <div
            v-if="showCollabList && !isFlagMode"
            class="absolute right-0 top-full z-10 mt-1.5 w-48 rounded-lg border border-slate-200 bg-white p-2.5 shadow-md text-[11px]"
          >
            <p class="font-bold text-slate-800 mb-1.5">Aktif di Dokumen</p>
            <ul class="space-y-1 text-slate-600">
              <li class="flex items-center gap-1.5"><span class="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Rina Putri (Editor)</li>
              <li class="flex items-center gap-1.5"><span class="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Bima Pratama (Reviewer)</li>
              <li class="flex items-center gap-1.5"><span class="h-1.5 w-1.5 rounded-full bg-blue-500" /> Kamu (Pemilik)</li>
            </ul>
          </div>

          <!-- Decoy 4: Tombol Simpan Berlabel -->
          <button
            type="button"
            class="inline-flex items-center justify-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold text-white transition-colors"
            :class="[
              savedFlash && !isFlagMode ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-blue-600 hover:bg-blue-700',
              flagRingClass('doc-save-btn'),
            ]"
            @click="handleSaveClick($event)"
          >
            <Check v-if="savedFlash && !isFlagMode" class="h-3.5 w-3.5" />
            <Save v-else class="h-3.5 w-3.5" />
            <span>{{ savedFlash && !isFlagMode ? 'Tersimpan' : 'Simpan Draf' }}</span>
          </button>
        </div>
      </div>

      <!-- Panel Interaktif Nyata dari Toolbar Atas -->
      <div
        v-if="activeToolbarPanel && !isFlagMode"
        class="rounded-xl border border-blue-200 bg-blue-50/60 p-3 text-xs text-slate-700"
      >
        <div v-if="activeToolbarPanel === 'display'" class="flex flex-wrap items-center justify-between gap-2">
          <span class="font-semibold text-slate-800">Kepadatan Tampilan Kanvas:</span>
          <div class="inline-flex rounded-lg border border-slate-200 bg-white p-0.5 text-[11px]">
            <button
              type="button"
              class="rounded px-2.5 py-1 font-semibold"
              :class="!compactDensity ? 'bg-blue-600 text-white' : 'text-slate-600'"
              @click="compactDensity = false"
            >
              Nyaman
            </button>
            <button
              type="button"
              class="rounded px-2.5 py-1 font-semibold"
              :class="compactDensity ? 'bg-blue-600 text-white' : 'text-slate-600'"
              @click="compactDensity = true"
            >
              Padat
            </button>
          </div>
        </div>

        <div v-else-if="activeToolbarPanel === 'history'" class="space-y-1.5">
          <p class="font-bold text-slate-800">Riwayat Revisi Dokumen</p>
          <div class="flex items-center justify-between rounded bg-white px-2.5 py-1.5 text-[11px] border border-slate-200">
            <span><strong>v2.4</strong> (Versi aktif saat ini) · Rina Putri</span>
            <span class="text-blue-600 font-semibold">Baru saja</span>
          </div>
          <div class="flex items-center justify-between rounded bg-white px-2.5 py-1.5 text-[11px] border border-slate-200">
            <span><strong>v2.3</strong> · Penyesuaian margin tombol</span>
            <span class="text-slate-400">Kemarin</span>
          </div>
        </div>

        <div v-else-if="activeToolbarPanel === 'share'" class="flex flex-wrap items-center justify-between gap-2">
          <span class="font-mono text-[11px] text-slate-700">https://app.docscraft.io/docs/spec-v24</span>
          <button
            type="button"
            class="inline-flex items-center gap-1 rounded-md bg-blue-600 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-blue-700"
            @click="copyShareLink"
          >
            <Check v-if="linkCopied" class="h-3 w-3" />
            <Copy v-else class="h-3 w-3" />
            <span>{{ linkCopied ? 'Tautan Disalin' : 'Salin Tautan' }}</span>
          </button>
        </div>

        <div v-else-if="activeToolbarPanel === 'ai'" class="text-[11px] leading-relaxed">
          <strong class="text-slate-900">Ringkasan Otomatis:</strong> Dokumen ini berisi 3 bagian utama panduan antarmuka v2.4 (estimasi baca 2 menit).
        </div>
      </div>

      <!-- Decoy 5: Kanvas Isi Dokumen -->
      <div
        class="rounded-xl border border-slate-200 bg-slate-50/70 transition-all"
        :class="[
          compactDensity && !isFlagMode ? 'p-3 space-y-2' : 'p-4 space-y-3',
          flagRingClass('doc-preview-canvas'),
        ]"
        @click="isFlagMode && handleFlagClick('doc-preview-canvas', 'Area Kanvas & Isi Dokumen', $event)"
      >
        <div class="flex items-center justify-between">
          <p class="text-[11px] font-bold uppercase tracking-wider text-blue-700">Isi Dokumen</p>
          <span v-if="showBlockOutlines && !isFlagMode" class="text-[10px] font-mono text-blue-600">
            Mode Kerangka Blok Aktif
          </span>
        </div>

        <div v-if="filteredSections.length === 0 && !isFlagMode" class="rounded-lg border border-dashed border-slate-300 bg-white px-4 py-5 text-center text-xs text-slate-500">
          Tidak ada subjudul atau kata yang cocok dengan "<strong>{{ searchQuery }}</strong>".
        </div>

        <div
          v-for="sec in filteredSections"
          :key="sec.id"
          class="rounded-lg bg-white transition-all"
          :class="[
            compactDensity && !isFlagMode ? 'p-2.5' : 'p-3.5',
            showBlockOutlines && !isFlagMode ? 'border-2 border-dashed border-blue-300' : 'border border-slate-200/80',
          ]"
        >
          <p class="text-xs font-bold text-slate-900">{{ sec.heading }}</p>
          <p class="mt-1 text-xs leading-relaxed text-slate-600">{{ sec.body }}</p>
        </div>
      </div>
    </div>
  </SimBrowserChrome>
</template>
