<script setup>
/**
 * HdOnboarding.vue — Simulasi Interaktif H10_01 (Heuristik #10: Help and Documentation)
 * Tema: Fitur Onboarding Aplikasi Manajemen Inventori "StockWise"
 * Cacat: Fitur "Impor Stok Massal" tidak menyediakan dokumentasi, tooltip, atau contoh format —
 *        pengguna dipaksa mencoba-coba sendiri tanpa panduan kontekstual.
 */
import { ref, watch } from "vue";
import {
  Package,
  Upload,
  HelpCircle,
  FileSpreadsheet,
  AlertCircle,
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
  ringColor: "ring-teal-600",
  hoverRingColor: "hover:ring-teal-400",
  selectedBg: "bg-teal-50",
});

const fileName = ref("");
const uploadAttempted = ref(false);
const showEmptyHelpPopover = ref(false);
const templateMissingNotice = ref(false);

function resetSimulation() {
  fileName.value = "";
  uploadAttempted.value = false;
  showEmptyHelpPopover.value = false;
  templateMissingNotice.value = false;
}
watch(() => props.resetTrigger, resetSimulation);

function handleHelpClick(event) {
  if (props.isFlagMode) {
    handleFlagClick(
      "no-help-panel",
      "Panel Panduan Format & Tombol Bantuan",
      event,
    );
    return;
  }
  showEmptyHelpPopover.value = !showEmptyHelpPopover.value;
}

function handleUploadClick(event) {
  if (props.isFlagMode) {
    handleFlagClick("upload-area", "Area Unggah File", event);
    return;
  }
  fileName.value = "stok-gudang-des.csv";
  uploadAttempted.value = true;
}

function handleTemplateClick(event) {
  if (props.isFlagMode) {
    handleFlagClick(
      "no-help-panel",
      "Panel Panduan Format & Tombol Bantuan",
      event,
    );
    return;
  }
  templateMissingNotice.value = true;
}
</script>

<template>
  <SimBrowserChrome
    url="https://app.stockwise.id/inventory/import"
    app-name="StockWise"
    chrome-class="bg-teal-950 border-teal-900 text-teal-200"
    url-pill-class="bg-teal-900 border-teal-800 text-teal-100"
    surface-class="bg-slate-50 text-slate-900"
  >
    <!-- Header -->
    <div
      class="flex items-center justify-between gap-3 border-b border-slate-200 bg-white px-5 py-3.5"
    >
      <div class="flex items-center gap-2.5">
        <span
          class="flex h-9 w-9 items-center justify-center rounded-lg bg-teal-600 text-white"
        >
          <Package class="h-4 w-4" />
        </span>
        <div>
          <p class="text-sm font-extrabold text-slate-900">StockWise</p>
          <p class="text-[11px] text-slate-500">
            Manajemen Inventori &amp; Stok
          </p>
        </div>
      </div>
      <!-- CACAT: ikon ? ada tapi tidak berfungsi -->
      <button
        type="button"
        class="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-400 hover:text-teal-600 transition-colors"
        :class="flagRingClass('no-help-panel')"
        @click="handleHelpClick($event)"
      >
        <HelpCircle class="h-4 w-4" />
      </button>
    </div>

    <div class="p-5 space-y-4">
      <div
        v-if="showEmptyHelpPopover && !isFlagMode"
        class="rounded-lg border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-xs text-amber-800"
      >
        Dokumentasi bantuan belum tersedia untuk halaman Impor Stok Massal ini.
      </div>

      <div>
        <p class="text-sm font-bold text-slate-800">Impor Stok Massal</p>
        <p class="text-xs text-slate-500">
          Unggah file untuk memperbarui data inventori secara massal
        </p>
      </div>

      <!-- Upload Area -->
      <div
        class="flex flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-slate-200 bg-white px-4 py-8 text-center transition-shadow hover:border-teal-300 cursor-pointer"
        :class="[
          uploadAttempted ? 'border-red-200 bg-red-50' : '',
          flagRingClass('upload-area'),
        ]"
        @click="handleUploadClick($event)"
      >
        <FileSpreadsheet class="h-8 w-8 text-slate-300" />
        <p class="text-xs font-semibold text-slate-600">
          {{ uploadAttempted && !isFlagMode ? fileName : 'Klik untuk pilih file' }}
        </p>
        <p class="text-[11px] text-slate-400">atau seret &amp; lepas di sini</p>
        <div
          v-if="uploadAttempted && !isFlagMode"
          class="mt-2 flex items-center gap-1.5 text-[11px] text-red-600"
        >
          <AlertCircle class="h-3.5 w-3.5" />
          Error: Format kolom pada {{ fileName }} tidak dikenali.
        </div>
      </div>

      <!-- TARGET CACAT: Panel panduan kosong -->
      <div
        class="rounded-xl border border-slate-200 bg-white transition-shadow"
        :class="flagRingClass('no-help-panel')"
        @click="
          isFlagMode &&
          handleFlagClick(
            'no-help-panel',
            'Panel Panduan Format & Tombol Bantuan',
            $event,
          )
        "
      >
        <div
          class="flex items-center justify-between border-b border-slate-100 px-4 py-2.5"
        >
          <p class="text-xs font-bold text-slate-700">Panduan Format File</p>
          <Upload class="h-3.5 w-3.5 text-slate-400" />
        </div>
        <!-- CACAT: panel panduan benar-benar kosong -->
        <div class="px-4 py-6 text-center">
          <p class="text-xs text-slate-400">
            Tidak ada informasi panduan tersedia.
          </p>
          <!-- CACAT: tidak ada daftar kolom wajib, contoh format, atau tombol unduh template -->
          <button
            type="button"
            class="mt-3 text-[11px] text-slate-400 hover:text-slate-600 underline underline-offset-2 transition-colors"
            :class="{ 'pointer-events-none': isFlagMode }"
            @click.stop="handleTemplateClick($event)"
          >
            Unduh Template
          </button>
          <p v-if="templateMissingNotice && !isFlagMode" class="mt-2 text-[11px] text-rose-600">
            Gagal mengunduh: berkas template tidak tersedia di server.
          </p>
        </div>
      </div>
    </div>
  </SimBrowserChrome>
</template>
