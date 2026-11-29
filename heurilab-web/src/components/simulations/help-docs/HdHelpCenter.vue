<script setup>
/**
 * HdHelpCenter.vue — Simulasi Interaktif H10_02 (Heuristik #10: Help and Documentation)
 * Tema: Pusat Bantuan Aplikasi Produktivitas "FlowDesk"
 * Cacat: Pusat bantuan tidak memiliki kolom pencarian dan tidak terstruktur —
 *        pengguna harus scroll dan membaca seluruh artikel untuk menemukan jawaban.
 */
import { ref, watch } from 'vue'
import { LifeBuoy, ChevronDown, ChevronRight, MessageCircle, BookOpen } from 'lucide-vue-next'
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

const expandedId = ref(null)
const statusMsg = ref('')

const articles = [
  {
    id: 1,
    title: 'Cara menggunakan FlowDesk untuk pertama kali',
    content: 'Selamat datang di FlowDesk. Aplikasi ini dirancang untuk membantu tim Anda berkolaborasi...',
  },
  {
    id: 2,
    title: 'Pengaturan notifikasi dan preferensi akun',
    content: 'Anda dapat mengatur preferensi notifikasi melalui menu Pengaturan > Notifikasi...',
  },
  {
    id: 3,
    title: 'Integrasi dengan aplikasi pihak ketiga',
    content: 'FlowDesk mendukung integrasi dengan Slack, Google Workspace, dan Zapier...',
  },
  {
    id: 4,
    title: 'Mengelola anggota tim dan izin akses',
    content: 'Admin workspace dapat mengundang anggota baru melalui menu Tim...',
  },
  {
    id: 5,
    title: 'Cara mengekspor data dan laporan',
    content: 'Data dapat diekspor ke format CSV, PDF, dan Excel melalui menu Laporan...',
  },
]

function resetSimulation() {
  expandedId.value = null
  statusMsg.value = ''
}
watch(() => props.resetTrigger, resetSimulation)

function handleArticleExpand(id, event) {
  if (props.isFlagMode) {
    handleFlagClick('unstructured-article-list', 'Daftar Artikel Tanpa Pencarian & Struktur', event)
    return
  }
  event.stopPropagation()
  expandedId.value = expandedId.value === id ? null : id
  statusMsg.value = `Artikel ${id} dibuka. Tanpa kolom pencarian, pengguna harus buka satu per satu.`
}

function handleContactSupport(event) {
  if (props.isFlagMode) {
    handleFlagClick('contact-support-btn', 'Tombol Hubungi Dukungan', event)
    return
  }
  statusMsg.value = 'Formulir kontak dukungan dibuka. Ini jadi fallback karena tidak ada pencarian di pusat bantuan.'
}

function handleSearchAreaClick(event) {
  if (props.isFlagMode) {
    handleFlagClick('missing-search-bar', 'Area Tanpa Kolom Pencarian', event)
    return
  }
  statusMsg.value = 'Area header diklik — tidak ada kolom pencarian di sini!'
}
</script>

<template>
  <SimBrowserChrome
    url="https://help.flowdesk.app/"
    app-name="FlowDesk Help"
    chrome-class="bg-sky-950 border-sky-900 text-sky-200"
    url-pill-class="bg-sky-900 border-sky-800 text-sky-100"
    surface-class="bg-slate-50 text-slate-900"
  >
    <!-- Header: TARGET CACAT — tidak ada search bar di sini -->
    <div
      class="border-b border-slate-200 bg-white px-5 py-4 text-center transition-shadow"
      :class="flagRingClass('missing-search-bar')"
      @click="handleSearchAreaClick($event)"
    >
      <div class="flex justify-center mb-2">
        <span class="flex h-9 w-9 items-center justify-center rounded-lg bg-sky-500 text-white">
          <LifeBuoy class="h-4 w-4" />
        </span>
      </div>
      <p class="text-sm font-extrabold text-slate-900">Pusat Bantuan FlowDesk</p>
      <p class="mt-0.5 text-xs text-slate-500">Temukan jawaban atas pertanyaan Anda</p>
      <!-- CACAT: tidak ada kolom pencarian padahal ini adalah pusat bantuan -->
      <p class="mt-2 text-[11px] text-slate-300 italic">[ Kolom pencarian tidak tersedia ]</p>
    </div>

    <div class="p-5 space-y-3">
      <!-- TARGET CACAT UTAMA: daftar artikel tanpa struktur/kategori -->
      <div
        class="rounded-xl border border-slate-200 bg-white overflow-hidden transition-shadow"
        :class="flagRingClass('unstructured-article-list')"
        @click="isFlagMode && handleFlagClick('unstructured-article-list', 'Daftar Artikel Tanpa Pencarian & Struktur', $event)"
      >
        <div class="border-b border-slate-100 bg-slate-50 px-4 py-2.5">
          <div class="flex items-center gap-1.5">
            <BookOpen class="h-3.5 w-3.5 text-sky-500" />
            <p class="text-xs font-bold text-slate-700">Semua Artikel ({{ articles.length }})</p>
          </div>
          <!-- CACAT: tidak ada filter kategori, tidak ada sort, tidak ada pencarian -->
        </div>
        <div class="divide-y divide-slate-100">
          <div
            v-for="article in articles"
            :key="article.id"
            class="cursor-pointer"
            :class="{ 'pointer-events-none': isFlagMode }"
          >
            <div
              class="flex items-center justify-between gap-3 px-4 py-3 hover:bg-sky-50 transition-colors"
              @click.stop="handleArticleExpand(article.id, $event)"
            >
              <p class="flex-1 text-xs font-semibold text-slate-800">{{ article.title }}</p>
              <component
                :is="expandedId === article.id ? ChevronDown : ChevronRight"
                class="h-3.5 w-3.5 shrink-0 text-slate-400"
              />
            </div>
            <div
              v-if="expandedId === article.id"
              class="border-t border-slate-100 bg-slate-50 px-4 py-3 text-xs leading-relaxed text-slate-600"
            >
              {{ article.content }}
            </div>
          </div>
        </div>
      </div>

      <!-- Contact Support Decoy -->
      <button
        type="button"
        class="flex w-full items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white py-3 text-xs font-semibold text-slate-600 hover:bg-sky-50 hover:text-sky-700 transition-colors"
        :class="flagRingClass('contact-support-btn')"
        @click="handleContactSupport($event)"
      >
        <MessageCircle class="h-4 w-4" />
        Hubungi Dukungan Langsung
      </button>

      <p v-if="statusMsg && !isFlagMode" class="rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-xs text-slate-700">
        {{ statusMsg }}
      </p>
    </div>
  </SimBrowserChrome>
</template>
