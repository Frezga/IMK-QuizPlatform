<script setup>
/**
 * HdHelpCenter.vue — Simulasi Interaktif H10_02 (Heuristik #10: Help and Documentation)
 * Tema: Pusat Bantuan Aplikasi Produktivitas "FlowDesk"
 * Cacat: Pusat bantuan tidak memiliki kolom pencarian dan tidak terstruktur —
 *        pengguna harus scroll dan membaca seluruh artikel untuk menemukan jawaban.
 */
import { computed, ref, watch } from "vue";
import {
  LifeBuoy,
  ChevronDown,
  ChevronRight,
  MessageCircle,
  BookOpen,
} from "lucide-vue-next";
import SimBrowserChrome from "@/components/simulations/SimBrowserChrome.vue";
import { useSimulationFlag } from "@/composables/useSimulationFlag";

const props = defineProps({
  isFlagMode: { type: Boolean, default: false },
  resetTrigger: { type: Number, default: 0 },
  selectedElementId: { type: String, default: "" },
});

const emit = defineEmits(["flag-element"]);
const { handleFlagClick, flagRingClass } = useSimulationFlag(props, emit, {
  ringColor: "ring-sky-600",
  hoverRingColor: "hover:ring-sky-400",
  selectedBg: "bg-sky-50",
});

const expandedId = ref(null);
const selectedCategory = ref("Semua");
const showSupportDrawer = ref(false);
const supportMessage = ref("");
const ticketSent = ref(false);

const categories = ["Semua", "Memulai & Akun", "Integrasi & Tim", "Laporan"];

const articles = [
  {
    id: 1,
    category: "Memulai & Akun",
    title: "Cara menggunakan FlowDesk untuk pertama kali",
    content:
      "Selamat datang di FlowDesk. Aplikasi ini dirancang untuk membantu tim Kamu berkolaborasi...",
  },
  {
    id: 2,
    category: "Memulai & Akun",
    title: "Pengaturan notifikasi dan preferensi akun",
    content:
      "Kamu dapat mengatur preferensi notifikasi melalui menu Pengaturan > Notifikasi...",
  },
  {
    id: 3,
    category: "Integrasi & Tim",
    title: "Integrasi dengan aplikasi pihak ketiga",
    content:
      "FlowDesk mendukung integrasi dengan Slack, Google Workspace, dan Zapier...",
  },
  {
    id: 4,
    category: "Integrasi & Tim",
    title: "Mengelola anggota tim dan izin akses",
    content:
      "Admin workspace dapat mengundang anggota baru melalui menu Tim...",
  },
  {
    id: 5,
    category: "Laporan",
    title: "Cara mengekspor data dan laporan",
    content:
      "Data dapat diekspor ke format CSV, PDF, dan Excel melalui menu Laporan...",
  },
];

const visibleArticles = computed(() => {
  if (selectedCategory.value === "Semua") return articles;
  return articles.filter((a) => a.category === selectedCategory.value);
});

function resetSimulation() {
  expandedId.value = null;
  selectedCategory.value = "Semua";
  showSupportDrawer.value = false;
  supportMessage.value = "";
  ticketSent.value = false;
}
watch(() => props.resetTrigger, resetSimulation);

function handleArticleExpand(id, event) {
  if (props.isFlagMode) {
    handleFlagClick(
      "unstructured-article-list",
      "Daftar Artikel Bantuan",
      event,
    );
    return;
  }
  event.stopPropagation();
  expandedId.value = expandedId.value === id ? null : id;
}

function handleContactSupport(event) {
  if (props.isFlagMode) {
    handleFlagClick("contact-support-btn", "Tombol Hubungi Dukungan", event);
    return;
  }
  showSupportDrawer.value = !showSupportDrawer.value;
  ticketSent.value = false;
}

function submitSupportTicket() {
  if (!supportMessage.value.trim()) return;
  ticketSent.value = true;
  supportMessage.value = "";
}

function handleSearchAreaClick(event) {
  if (props.isFlagMode) {
    handleFlagClick("missing-search-bar", "Header Pusat Bantuan", event);
    return;
  }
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
        <span
          class="flex h-9 w-9 items-center justify-center rounded-lg bg-sky-500 text-white"
        >
          <LifeBuoy class="h-4 w-4" />
        </span>
      </div>
      <p class="text-sm font-extrabold text-slate-900">
        Pusat Bantuan FlowDesk
      </p>
      <p class="mt-0.5 text-xs text-slate-500">
        Temukan jawaban atas pertanyaan Kamu
      </p>
    </div>

    <div class="p-5 space-y-3">
      <!-- Daftar Artikel -->
      <div
        class="rounded-xl border border-slate-200 bg-white overflow-hidden transition-shadow"
        :class="flagRingClass('unstructured-article-list')"
        @click="
          isFlagMode &&
          handleFlagClick(
            'unstructured-article-list',
            'Daftar Artikel Bantuan',
            $event,
          )
        "
      >
        <div
          class="border-b border-slate-100 bg-slate-50 px-4 py-2.5 space-y-2"
        >
          <div class="flex items-center gap-1.5">
            <BookOpen class="h-3.5 w-3.5 text-sky-500" />
            <p class="text-xs font-bold text-slate-700">
              Artikel Berdasarkan Kategori ({{ visibleArticles.length }})
            </p>
          </div>
          <div class="flex flex-wrap gap-1.5">
            <button
              v-for="cat in categories"
              :key="cat"
              type="button"
              class="rounded-full px-2.5 py-0.5 text-[11px] font-semibold transition-colors"
              :class="[
                selectedCategory === cat
                  ? 'bg-sky-600 text-white'
                  : 'border border-slate-200 bg-white text-slate-600 hover:bg-sky-50',
                { 'pointer-events-none': isFlagMode },
              ]"
              @click.stop="selectedCategory = cat"
            >
              {{ cat }}
            </button>
          </div>
        </div>
        <div class="divide-y divide-slate-100">
          <div
            v-for="article in visibleArticles"
            :key="article.id"
            class="cursor-pointer"
            :class="{ 'pointer-events-none': isFlagMode }"
          >
            <div
              class="flex items-center justify-between gap-3 px-4 py-3 hover:bg-sky-50 transition-colors"
              @click.stop="handleArticleExpand(article.id, $event)"
            >
              <div class="min-w-0 flex-1">
                <span
                  class="inline-block rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-slate-500"
                >
                  {{ article.category }}
                </span>
                <p class="mt-1 text-xs font-semibold text-slate-800">
                  {{ article.title }}
                </p>
              </div>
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

      <div
        v-if="showSupportDrawer && !isFlagMode"
        class="rounded-xl border border-sky-200 bg-white p-3.5 space-y-2"
      >
        <p class="text-xs font-bold text-slate-800">Kirim Pesan ke Tim Dukungan FlowDesk</p>
        <p v-if="ticketSent" class="rounded-lg bg-emerald-50 px-3 py-2 text-xs text-emerald-700">
          ✓ Tiket bantuan #FD-402 terkirim. Balasan akan dikirim ke email akun Kamu.
        </p>
        <div v-else class="flex gap-2">
          <input
            v-model="supportMessage"
            type="text"
            placeholder="Jelaskan kendala Kamu secara singkat..."
            class="flex-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs focus:border-sky-500 focus:outline-none"
            @keyup.enter="submitSupportTicket"
          />
          <button
            type="button"
            class="rounded-lg bg-sky-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-sky-700"
            @click="submitSupportTicket"
          >
            Kirim
          </button>
        </div>
      </div>
    </div>
  </SimBrowserChrome>
</template>
