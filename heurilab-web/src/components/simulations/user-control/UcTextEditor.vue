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
  X,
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
const docTitle = ref("");
const docContent = ref(
  'Ini adalah draf dokumen pertama Kamu. Klik tombol "Buat Dokumen Baru" di toolbar untuk mencoba alur pembuatan dokumen.',
);
const statusMsg = ref("");

function resetSimulation() {
  showModal.value = false;
  docTitle.value = "";
  docContent.value =
    'Ini adalah draf dokumen pertama Kamu. Klik tombol "Buat Dokumen Baru" di toolbar untuk mencoba alur pembuatan dokumen.';
  statusMsg.value = "";
}
watch(() => props.resetTrigger, resetSimulation);

watch(
  () => props.isFlagMode,
  (flag) => {
    if (flag && showModal.value) {
      // restore modal for flagging
    }
  },
);

function handleNewDocClick(event) {
  if (props.isFlagMode) {
    handleFlagClick("toolbar-new-doc-btn", 'Tombol "Buat Dokumen Baru"', event);
    return;
  }
  showModal.value = true;
  statusMsg.value = "";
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
  showModal.value = false;
  statusMsg.value = "Dokumen baru berhasil dibuat.";
}

/* CACAT UTAMA: tidak ada handler untuk menutup modal tanpa melanjutkan */
function handleToolbarAction(action, event) {
  if (props.isFlagMode) {
    handleFlagClick("editor-toolbar", "Bilah Alat Pemformatan Editor", event);
    return;
  }
  statusMsg.value = `Aksi "${action}" diterapkan ke seleksi teks.`;
}

function handleContentArea(event) {
  if (props.isFlagMode) {
    handleFlagClick("editor-content-area", "Area Konten Dokumen", event);
    return;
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
      <div class="flex items-center gap-1">
        <span
          class="flex h-7 w-7 items-center justify-center rounded bg-rose-600 text-white"
        >
          <FileText class="h-3.5 w-3.5" />
        </span>
        <span class="ml-1 text-sm font-bold text-slate-800">NoteFlow</span>
      </div>
      <div class="flex items-center gap-1">
        <button
          v-for="(action, label) in { Bold: Bold, Italic: Italic, List: List }"
          :key="label"
          type="button"
          class="flex h-7 w-7 items-center justify-center rounded text-slate-600 hover:bg-slate-200"
          :class="{ 'pointer-events-none': isFlagMode }"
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

    <!-- Editor Area -->
    <div
      class="min-h-48 cursor-text p-5 transition-shadow"
      :class="flagRingClass('editor-content-area')"
      @click="handleContentArea($event)"
    >
      <p class="text-xs leading-relaxed text-slate-700">{{ docContent }}</p>
    </div>

    <!-- Modal Tanpa Tombol Batal — CACAT UTAMA -->
    <Transition name="fade">
      <div
        v-if="showModal || isFlagMode"
        class="absolute inset-0 flex items-center justify-center bg-black/40 p-4"
        style="position: absolute; top: 0; left: 0; right: 0; bottom: 0"
      >
        <div
          class="w-full max-w-sm rounded-xl bg-white shadow-xl overflow-hidden"
        >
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
                handleFlagClick(
                  'modal-title-input',
                  'Kolom Input Judul Dokumen',
                  $event,
                )
              "
            >
              <label class="mb-1 block text-xs font-semibold text-slate-700"
                >Judul Dokumen</label
              >
              <input
                v-model="docTitle"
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
                handleFlagClick(
                  'modal-warning-box',
                  'Kotak Peringatan Timpa Draf',
                  $event,
                )
              "
            >
              <AlertTriangle
                class="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600"
              />
              <p class="text-[11px] text-amber-800">
                Dokumen baru akan menimpa draf yang sedang terbuka. Pastikan
                Kamu sudah menyimpan perubahan.
              </p>
            </div>
          </div>
          <!-- CACAT UTAMA: footer hanya berisi tombol Lanjut, tidak ada Batal/Tutup/Kembali -->
          <div
            class="flex justify-end border-t border-slate-100 bg-slate-50 px-5 py-3.5 transition-shadow"
            :class="flagRingClass('modal-locked-footer')"
            @click="
              isFlagMode &&
              handleFlagClick(
                'modal-locked-footer',
                'Footer Modal Buat Dokumen Baru',
                $event,
              )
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
    <div class="border-t border-slate-100 bg-slate-50 px-5 py-2">
      <p v-if="statusMsg" class="text-[11px] text-slate-500">{{ statusMsg }}</p>
      <p v-else class="text-[11px] text-slate-400">Draf tersimpan otomatis</p>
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
