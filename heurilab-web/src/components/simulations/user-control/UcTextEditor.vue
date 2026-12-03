<script setup>
/**
 * UcTextEditor.vue — Simulasi Interaktif H3_01 (Heuristik #03: User Control and Freedom)
 * Tema: Editor Teks Online "NoteFlow"
 * Cacat: Modal "Buat Dokumen Baru" tidak bisa ditutup — tidak ada tombol Batal/Tutup/Esc hint,
 *        hanya ada tombol "Lanjut" yang memaksa pengguna melanjutkan proses.
 */
import { ref, watch } from "vue";
import {
  FileText,
  Plus,
  Bold,
  Italic,
  List,
  AlertTriangle,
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
  ringColor: "ring-rose-600",
  hoverRingColor: "hover:ring-rose-400",
  selectedBg: "bg-rose-50",
});

const showModal = ref(false);
const activeDocTitle = ref("Draf Rancangan Antarmuka");
const docTitleInput = ref("");
const docContent = ref(
  'Ini adalah draf dokumen pertama Kamu. Coba ketik di sini, atau klik "Buat Dokumen Baru" di toolbar untuk melihat alur pembuatan dokumen.',
);
const isBold = ref(false);
const isItalic = ref(false);

function resetSimulation() {
  showModal.value = false;
  activeDocTitle.value = "Draf Rancangan Antarmuka";
  docTitleInput.value = "";
  docContent.value =
    'Ini adalah draf dokumen pertama Kamu. Coba ketik di sini, atau klik "Buat Dokumen Baru" di toolbar untuk melihat alur pembuatan dokumen.';
  isBold.value = false;
  isItalic.value = false;
}
watch(() => props.resetTrigger, resetSimulation);

function handleNewDocClick(event) {
  if (props.isFlagMode) {
    handleFlagClick("toolbar-new-doc-btn", 'Tombol "Buat Dokumen Baru"', event);
    return;
  }
  docTitleInput.value = "";
  showModal.value = true;
}

function handleModalContinue(event) {
  if (props.isFlagMode) {
    handleFlagClick(
      "modal-locked-footer",
      'Footer Modal "Buat Dokumen Baru"',
      event,
    );
    return;
  }
  activeDocTitle.value = docTitleInput.value.trim() || "Dokumen Tanpa Judul";
  docContent.value = `${activeDocTitle.value}\n\nMulai menulis isi dokumen di sini...`;
  showModal.value = false;
}

/* CACAT UTAMA: tidak ada handler untuk menutup modal tanpa melanjutkan */
function handleToolbarAction(action, event) {
  if (props.isFlagMode) {
    handleFlagClick("editor-toolbar", "Bilah Alat Pemformatan Editor", event);
    return;
  }
  if (action === "Bold") {
    isBold.value = !isBold.value;
  } else if (action === "Italic") {
    isItalic.value = !isItalic.value;
  } else if (action === "List") {
    docContent.value = docContent.value.endsWith("\n") || !docContent.value
      ? `${docContent.value}• Poin baru`
      : `${docContent.value}\n• Poin baru`;
  }
}

function handleContentArea(event) {
  if (props.isFlagMode) {
    handleFlagClick("editor-content-area", "Area Konten Dokumen", event);
  }
}
</script>

<template>
  <SimBrowserChrome
    url="https://app.noteflow.io/editor/draft-001"
    app-name="NoteFlow Editor"
    chrome-class="bg-slate-100 border-slate-300 text-slate-600"
    url-pill-class="bg-white border-slate-300 text-slate-600"
    surface-class="relative bg-white text-slate-900"
  >
    <!-- Toolbar -->
    <div
      class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-4 py-2.5 transition-shadow"
      :class="flagRingClass('editor-toolbar')"
      @click="
        isFlagMode &&
        handleFlagClick(
          'editor-toolbar',
          'Bilah Alat Pemformatan Editor',
          $event,
        )
      "
    >
      <div class="flex items-center gap-1.5">
        <span class="flex h-7 w-7 items-center justify-center rounded bg-rose-600 text-white">
          <FileText class="h-3.5 w-3.5" />
        </span>
        <div>
          <p class="text-xs font-bold text-slate-800">{{ activeDocTitle }}</p>
          <p class="text-[10px] text-slate-400">NoteFlow Editor</p>
        </div>
      </div>
      <div class="flex items-center gap-1">
        <button
          v-for="(action, label) in { Bold: Bold, Italic: Italic, List: List }"
          :key="label"
          type="button"
          class="flex h-7 w-7 items-center justify-center rounded transition-colors"
          :class="[
            ((label === 'Bold' && isBold) || (label === 'Italic' && isItalic)) && !isFlagMode
              ? 'bg-rose-100 text-rose-700'
              : 'text-slate-600 hover:bg-slate-200',
            { 'pointer-events-none': isFlagMode },
          ]"
          @click.stop="handleToolbarAction(label, $event)"
        >
          <component :is="action" class="h-3.5 w-3.5" />
        </button>
        <div class="mx-1 h-4 w-px bg-slate-300" />
        <!-- Decoy: Tombol Buat Dokumen Baru -->
        <button
          type="button"
          class="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-rose-50 hover:text-rose-700 hover:border-rose-200 transition-colors"
          :class="flagRingClass('toolbar-new-doc-btn')"
          @click="handleNewDocClick($event)"
        >
          <Plus class="h-3 w-3" />
          Buat Dokumen Baru
        </button>
      </div>
    </div>

    <!-- Editor Area (bisa langsung diketik!) -->
    <div
      class="min-h-48 p-5 transition-shadow"
      :class="flagRingClass('editor-content-area')"
      @click="handleContentArea($event)"
    >
      <textarea
        v-model="docContent"
        rows="6"
        :disabled="isFlagMode"
        class="w-full resize-none bg-transparent text-xs leading-relaxed text-slate-700 focus:outline-none"
        :class="{
          'font-bold': isBold,
          italic: isItalic,
          'pointer-events-none': isFlagMode,
        }"
        @click.stop
      />
    </div>

    <!-- Modal Tanpa Tombol Batal — CACAT UTAMA -->
    <Transition name="fade">
      <div
        v-if="showModal || isFlagMode"
        class="absolute inset-0 flex items-center justify-center bg-black/40 p-4"
        style="position: absolute; top: 0; left: 0; right: 0; bottom: 0"
      >
        <div class="w-full max-w-sm rounded-xl bg-white shadow-xl overflow-hidden">
          <!-- Decoy Modal Header -->
          <div
            class="flex items-center justify-between border-b border-slate-200 bg-rose-600 px-5 py-3.5 transition-shadow"
            :class="flagRingClass('modal-header-bar')"
            @click="
              isFlagMode &&
              handleFlagClick('modal-header-bar', 'Header Judul Modal', $event)
            "
          >
            <p class="text-sm font-bold text-white">Buat Dokumen Baru</p>
          </div>
          <div class="p-5 space-y-3">
            <!-- Decoy Input Judul -->
            <div
              class="rounded-lg p-1.5 transition-shadow"
              :class="flagRingClass('modal-title-input')"
              @click="
                isFlagMode &&
                handleFlagClick('modal-title-input', 'Kolom Input Judul Dokumen', $event)
              "
            >
              <label class="mb-1 block text-xs font-semibold text-slate-700">Judul Dokumen</label>
              <input
                v-model="docTitleInput"
                type="text"
                :disabled="isFlagMode"
                placeholder="Contoh: Laporan Mingguan"
                class="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs focus:border-rose-400 focus:outline-none"
                :class="{ 'pointer-events-none': isFlagMode }"
              />
            </div>
            <!-- Decoy Box Peringatan -->
            <div
              class="flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 p-3 transition-shadow"
              :class="flagRingClass('modal-warning-box')"
              @click="
                isFlagMode &&
                handleFlagClick('modal-warning-box', 'Kotak Peringatan Timpa Draf', $event)
              "
            >
              <AlertTriangle class="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600" />
              <p class="text-[11px] text-amber-800">
                Dokumen baru akan menimpa draf yang sedang terbuka. Pastikan Kamu sudah menyimpan perubahan.
              </p>
            </div>
          </div>
          <!-- CACAT UTAMA: footer hanya berisi tombol Lanjut, tidak ada Batal/Tutup/Kembali -->
          <div
            class="flex justify-end border-t border-slate-100 bg-slate-50 px-5 py-3.5 transition-shadow"
            :class="flagRingClass('modal-locked-footer')"
            @click="
              isFlagMode &&
              handleFlagClick('modal-locked-footer', 'Footer Modal Buat Dokumen Baru', $event)
            "
          >
            <button
              type="button"
              class="rounded-lg bg-rose-600 px-4 py-2 text-xs font-bold text-white hover:bg-rose-700 transition-colors"
              :class="{ 'pointer-events-none': isFlagMode }"
              @click.stop="handleModalContinue($event)"
            >
              Lanjut &amp; Buat Dokumen
            </button>
          </div>
        </div>
      </div>
    </Transition>

    <!-- Footer status -->
    <div class="border-t border-slate-100 bg-slate-50 px-5 py-2 flex items-center justify-between text-[11px] text-slate-400">
      <span>Draf tersimpan otomatis</span>
      <span>{{ docContent.length }} karakter</span>
    </div>
  </SimBrowserChrome>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.15s;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
