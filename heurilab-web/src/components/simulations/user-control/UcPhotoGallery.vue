<script setup>
/**
 * UcPhotoGallery.vue — Simulasi Interaktif H3_02 (Heuristik #03: User Control and Freedom)
 * Tema: Galeri Foto Online "FrameVault"
 * Cacat: Tombol "Hapus Album" menghapus seluruh koleksi foto (48 item) secara permanen
 *        tanpa fitur Undo atau Recycle Bin — tidak ada jalan keluar setelah aksi.
 */
import { ref, watch } from "vue";
import {
  Image,
  Trash2,
  Heart,
  Download,
  FolderOpen,
  RotateCcw,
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
  ringColor: "ring-pink-600",
  hoverRingColor: "hover:ring-pink-400",
  selectedBg: "bg-pink-50",
});

const albumDeleted = ref(false);
const downloadReady = ref(false);
const likedPhotos = ref(new Set());
const restoredForFlag = ref(false);
let dlTimer = null;

const photoColors = [
  "bg-rose-200",
  "bg-sky-200",
  "bg-amber-200",
  "bg-teal-200",
  "bg-violet-200",
  "bg-orange-200",
  "bg-lime-200",
  "bg-pink-200",
];

function resetSimulation() {
  albumDeleted.value = false;
  downloadReady.value = false;
  likedPhotos.value = new Set();
  restoredForFlag.value = false;
  if (dlTimer) clearTimeout(dlTimer);
}
watch(() => props.resetTrigger, resetSimulation);

watch(
  () => props.isFlagMode,
  (flag) => {
    if (flag && albumDeleted.value) {
      albumDeleted.value = false;
      restoredForFlag.value = true;
    } else if (!flag) {
      restoredForFlag.value = false;
    }
  },
);

function handleLike(idx, event) {
  if (props.isFlagMode) {
    handleFlagClick("photo-grid", "Grid Foto Album", event);
    return;
  }
  event.stopPropagation();
  if (likedPhotos.value.has(idx)) {
    likedPhotos.value.delete(idx);
  } else {
    likedPhotos.value.add(idx);
  }
  likedPhotos.value = new Set(likedPhotos.value);
}

function handleDownloadAll(event) {
  if (props.isFlagMode) {
    handleFlagClick("download-all-btn", 'Tombol "Unduh Semua"', event);
    return;
  }
  downloadReady.value = true;
  if (dlTimer) clearTimeout(dlTimer);
  dlTimer = setTimeout(() => {
    downloadReady.value = false;
  }, 2600);
}

/* CACAT UTAMA: hapus album permanen tanpa Undo */
function handleDeleteAlbum(event) {
  if (props.isFlagMode) {
    handleFlagClick("delete-album-btn", 'Tombol "Hapus Album Permanen"', event);
    return;
  }
  albumDeleted.value = true;
  downloadReady.value = false;
}
</script>

<template>
  <SimBrowserChrome
    url="https://framevault.app/album/liburan-bali-2026"
    app-name="FrameVault Gallery"
    chrome-class="bg-pink-950 border-pink-900 text-pink-200"
    url-pill-class="bg-pink-900 border-pink-800 text-pink-100"
    surface-class="bg-slate-50 text-slate-900"
  >
    <!-- Header -->
    <div
      class="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-5 py-3.5"
    >
      <div class="flex items-center gap-2.5">
        <span
          class="flex h-9 w-9 items-center justify-center rounded-lg bg-pink-600 text-white"
        >
          <Image class="h-4 w-4" />
        </span>
        <div>
          <p class="text-sm font-extrabold text-slate-900">FrameVault</p>
          <p class="text-[11px] text-slate-500">Galeri Foto &amp; Kenangan</p>
        </div>
      </div>
      <!-- Decoy: album info -->
      <div
        class="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs text-slate-600 transition-shadow"
        :class="flagRingClass('album-info-pill')"
        @click="
          isFlagMode &&
          handleFlagClick(
            'album-info-pill',
            'Info Album (Nama & Jumlah Foto)',
            $event,
          )
        "
      >
        <FolderOpen class="h-3.5 w-3.5" />
        Liburan Bali 2026 · 48 foto
      </div>
    </div>

    <div class="p-5 space-y-4">
      <!-- Deleted State -->
      <div
        v-if="albumDeleted && !isFlagMode"
        class="rounded-xl border border-rose-200 bg-rose-50 px-5 py-8 text-center"
      >
        <Trash2 class="mx-auto h-8 w-8 text-rose-400" />
        <p class="mt-3 text-sm font-bold text-rose-800">
          Album "Liburan Bali 2026" telah dihapus.
        </p>
        <p class="mt-1 text-xs text-rose-600">
          48 foto di dalam album ini telah dihapus dari galeri Kamu.
        </p>
        <button
          type="button"
          class="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-rose-700 underline"
          @click="resetSimulation"
        >
          <RotateCcw class="h-3.5 w-3.5" /> Reset Simulasi
        </button>
      </div>

      <template v-if="!albumDeleted || isFlagMode">
        <!-- Restored notice for flag mode -->
        <div
          v-if="restoredForFlag && isFlagMode"
          class="rounded-lg border border-amber-200 bg-amber-50 px-3.5 py-2 text-xs text-amber-800"
        >
          Album dipulihkan sementara untuk keperluan penandaan elemen.
        </div>

        <!-- Photo Grid Decoy -->
        <div
          class="rounded-xl border border-slate-200 bg-white p-3 transition-shadow"
          :class="flagRingClass('photo-grid')"
          @click="
            isFlagMode &&
            handleFlagClick('photo-grid', 'Grid Foto Album', $event)
          "
        >
          <div class="grid grid-cols-4 gap-1.5">
            <div
              v-for="idx in 8"
              :key="idx"
              class="relative overflow-hidden rounded-lg"
              :class="photoColors[(idx - 1) % photoColors.length]"
              style="aspect-ratio: 1"
            >
              <button
                type="button"
                class="absolute right-1 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-white/80 backdrop-blur-sm transition-colors hover:bg-white"
                :class="[
                  likedPhotos.has(idx - 1) ? 'text-rose-500' : 'text-slate-400',
                  { 'pointer-events-none': isFlagMode },
                ]"
                @click.stop="handleLike(idx - 1, $event)"
              >
                <Heart
                  class="h-3 w-3"
                  :fill="likedPhotos.has(idx - 1) ? 'currentColor' : 'none'"
                />
              </button>
            </div>
          </div>
          <p class="mt-2 text-center text-[11px] text-slate-400">
            ... dan 40 foto lainnya
          </p>
        </div>

        <!-- Action Bar -->
        <div class="flex flex-wrap items-center justify-between gap-2.5">
          <!-- Decoy: Unduh -->
          <button
            type="button"
            class="inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors"
            :class="[
              downloadReady && !isFlagMode
                ? 'border-emerald-300 bg-emerald-50 text-emerald-700'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50',
              flagRingClass('download-all-btn'),
            ]"
            @click="handleDownloadAll($event)"
          >
            <Download class="h-3.5 w-3.5" />
            {{ downloadReady && !isFlagMode ? '✓ Siap Diunduh (ZIP)' : 'Unduh Semua' }}
          </button>

          <!-- TARGET CACAT UTAMA: hapus permanen tanpa undo -->
          <button
            type="button"
            class="inline-flex items-center gap-1.5 rounded-lg bg-rose-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-rose-700 transition-colors"
            :class="flagRingClass('delete-album-btn')"
            @click="handleDeleteAlbum($event)"
          >
            <Trash2 class="h-3.5 w-3.5" />
            Hapus Album Permanen
          </button>
        </div>
      </template>
    </div>
  </SimBrowserChrome>
</template>
