<script setup>
/**
 * RrWizardCheckout.vue — Simulasi Interaktif #5 (Heuristik #06: Recognition Rather than Recall)
 * Gaya Web: Customer Care & Service Portal "CareService Hub" (Warm Amber & Espresso)
 */
import { ref, watch } from "vue";
import {
  Wrench,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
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
  ringColor: "ring-amber-600",
  hoverRingColor: "hover:ring-amber-400",
  selectedBg: "bg-amber-50",
});

const DEVICES = [
  {
    id: "dev-1",
    name: "Laptop StudioPro 14",
    serial: "SN-8841-KA92",
    date: "12 Jan 2026",
  },
  {
    id: "dev-2",
    name: 'Monitor UltraWide 27"',
    serial: "SN-4490-MN17",
    date: "03 Mar 2026",
  },
];

const currentStep = ref(1);
const selectedDeviceId = ref("dev-1");
const recalledSerial = ref("");
const issueCategory = ref("Layar Bermasalah");
const claimError = ref("");
const claimSuccessDevice = ref(null);
const autoMovedForInspection = ref(false);

function resetSimulation() {
  currentStep.value = 1;
  selectedDeviceId.value = "dev-1";
  recalledSerial.value = "";
  issueCategory.value = "Layar Bermasalah";
  claimError.value = "";
  claimSuccessDevice.value = null;
  autoMovedForInspection.value = false;
}

watch(() => props.resetTrigger, resetSimulation);

// Saat Mode Tandai aktif dan user masih di Langkah 1, pastikan Langkah 2 tampil agar area cacat desain dapat ditandai.
watch(
  () => props.isFlagMode,
  (flagActive) => {
    if (flagActive) {
      claimSuccessDevice.value = null;
      if (currentStep.value === 1) {
        currentStep.value = 2;
        autoMovedForInspection.value = true;
      }
    } else {
      autoMovedForInspection.value = false;
    }
  },
);

function goToStep2() {
  if (props.isFlagMode) return;
  currentStep.value = 2;
  claimError.value = "";
}

function handleBackStep(event) {
  if (props.isFlagMode) {
    handleFlagClick(
      "back-step-btn",
      'Tombol Navigasi "Kembali ke Langkah 1"',
      event,
    );
    return;
  }
  currentStep.value = 1;
  claimError.value = "";
}

function handleSubmitClaim(event) {
  if (props.isFlagMode) {
    handleFlagClick(
      "submit-claim-btn",
      'Tombol "Kirim Pengajuan Garansi"',
      event,
    );
    return;
  }

  const activeDevice = DEVICES.find((d) => d.id === selectedDeviceId.value);
  if (recalledSerial.value.trim().toUpperCase() !== activeDevice?.serial) {
    claimSuccessDevice.value = null;
    claimError.value =
      "Verifikasi gagal: Nomor Seri yang Kamu masukkan tidak sesuai dengan perangkat yang dipilih pada Langkah 1.";
  } else {
    claimError.value = "";
    claimSuccessDevice.value = activeDevice;
  }
}
</script>

<template>
  <SimBrowserChrome
    url="https://care.careservice.id/warranty/claim"
    app-name="CareService Hub"
    chrome-class="bg-stone-900 border-stone-800 text-stone-300"
    url-pill-class="bg-stone-800 border-stone-700 text-amber-200"
    surface-class="bg-amber-50/40 text-stone-900"
  >
    <!-- Header + Decoy 1: Stepper Header -->
    <div
      class="flex flex-wrap items-center justify-between gap-3 border-b border-stone-200 bg-white px-5 py-3.5"
    >
      <div class="flex items-center gap-2.5">
        <span
          class="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-600 text-white"
        >
          <Wrench class="h-4 w-4" />
        </span>
        <div>
          <h3 class="text-sm font-extrabold text-stone-900">
            CareService Klaim Garansi
          </h3>
          <p class="text-[11px] text-stone-500">
            Pengajuan Perbaikan Perangkat
          </p>
        </div>
      </div>

      <div
        class="inline-flex items-center gap-2 rounded-lg border border-stone-200 bg-stone-50 px-3 py-1.5 text-xs transition-shadow"
        :class="flagRingClass('stepper-progress-header')"
        @click="
          isFlagMode &&
          handleFlagClick(
            'stepper-progress-header',
            'Penunjuk Tahapan Langkah (Langkah 1 · Langkah 2)',
            $event,
          )
        "
      >
        <span
          :class="
            currentStep === 1 ? 'font-bold text-amber-700' : 'text-stone-400'
          "
        >
          1. Pilih Perangkat
        </span>
        <span class="text-stone-300">/</span>
        <span
          :class="
            currentStep === 2 ? 'font-bold text-amber-700' : 'text-stone-400'
          "
        >
          2. Konfirmasi Keluhan
        </span>
      </div>
    </div>

    <div class="p-4 sm:p-6">
      <div
        v-if="autoMovedForInspection && isFlagMode"
        class="mb-4 rounded-lg border border-amber-200 bg-amber-100/70 px-3.5 py-2 text-xs text-stone-800"
      >
        Ditampilkan pada <strong>Langkah 2</strong> untuk inspeksi elemen
        formulir.
      </div>

      <!-- SUKSES KLAIM -->
      <div
        v-if="claimSuccessDevice && !isFlagMode"
        class="rounded-xl border border-emerald-200 bg-white p-6 text-center shadow-xs space-y-2.5"
      >
        <CheckCircle2 class="mx-auto h-9 w-9 text-emerald-600" />
        <p class="text-sm font-extrabold text-emerald-800">
          Pengajuan Garansi Terdaftar (#CLM-2026-091)
        </p>
        <p class="text-xs text-stone-600">
          Perangkat: <strong>{{ claimSuccessDevice.name }}</strong> ({{ claimSuccessDevice.serial }}) · Keluhan: {{ issueCategory }}
        </p>
        <button
          type="button"
          class="mt-2 rounded-lg bg-amber-600 px-4 py-2 text-xs font-bold text-white hover:bg-amber-700"
          @click="resetSimulation"
        >
          Ulangi Simulasi
        </button>
      </div>

      <!-- LANGKAH 1 -->
      <div
        v-else-if="currentStep === 1"
        class="rounded-xl border border-stone-200 bg-white p-5 shadow-xs"
      >
        <h4 class="text-sm font-bold text-stone-900">
          Langkah 1: Pilih Perangkat Terdaftar Kamu
        </h4>
        <p class="mt-0.5 text-xs text-stone-500">
          Pilih perangkat yang ingin Kamu ajukan klaim perbaikannya.
        </p>

        <div class="mt-4 grid gap-3 sm:grid-cols-2">
          <button
            v-for="dev in DEVICES"
            :key="dev.id"
            type="button"
            class="rounded-xl border p-4 text-left transition-colors"
            :class="
              selectedDeviceId === dev.id
                ? 'border-amber-600 bg-amber-50'
                : 'border-stone-200 bg-stone-50 hover:bg-stone-100'
            "
            @click="selectedDeviceId = dev.id"
          >
            <div class="flex items-start justify-between">
              <p class="text-xs font-extrabold text-stone-900">
                {{ dev.name }}
              </p>
              <CheckCircle2
                v-if="selectedDeviceId === dev.id"
                class="h-4 w-4 text-amber-600"
              />
            </div>
            <p class="mt-2 font-mono text-xs font-bold text-amber-800">
              {{ dev.serial }}
            </p>
            <p class="mt-0.5 text-[11px] text-stone-500">
              Dibeli: {{ dev.date }}
            </p>
          </button>
        </div>

        <div class="mt-5 flex justify-end">
          <button
            type="button"
            class="inline-flex items-center gap-1.5 rounded-lg bg-amber-600 px-4 py-2 text-xs font-bold text-white hover:bg-amber-700"
            @click="goToStep2"
          >
            <span>Lanjut ke Langkah 2</span>
            <ArrowRight class="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <!-- LANGKAH 2 -->
      <div
        v-else
        class="rounded-xl border border-stone-200 bg-white p-5 shadow-xs"
      >
        <h4 class="text-sm font-bold text-stone-900">
          Langkah 2: Verifikasi Perangkat &amp; Keluhan
        </h4>

        <!-- CACAT DESAIN INTI (#06): Konteks perangkat & Nomor Seri dari Langkah 1 hilang dan user dipaksa mengetik ulang dari ingatan -->
        <div
          class="mt-4 rounded-xl border border-stone-200 bg-stone-50 p-4 transition-shadow"
          :class="flagRingClass('memory-dependent-step2')"
          @click="
            isFlagMode &&
            handleFlagClick(
              'memory-dependent-step2',
              'Kolom Input Nomor Seri (Langkah 2)',
              $event,
            )
          "
        >
          <p class="text-xs font-bold text-stone-900">
            Masukkan Nomor Seri Perangkat
          </p>
          <p class="mt-0.5 text-[11px] text-stone-500">
            Isi nomor seri sesuai perangkat yang Kamu pilih pada langkah
            sebelumnya.
          </p>
          <input
            v-model="recalledSerial"
            type="text"
            :disabled="isFlagMode"
            placeholder="Contoh: SN-XXXX-XXXX"
            class="mt-2.5 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 font-mono text-xs text-stone-900 placeholder:font-sans focus:border-amber-600 focus:outline-none"
            @click.stop
          />
        </div>

        <!-- Decoy 2: Kategori Kerusakan -->
        <div
          class="mt-3 rounded-xl border border-stone-200 bg-stone-50 p-4 transition-shadow"
          :class="flagRingClass('issue-category-select')"
          @click="
            isFlagMode &&
            handleFlagClick(
              'issue-category-select',
              'Dropdown Pilihan Kategori Kerusakan',
              $event,
            )
          "
        >
          <label class="block text-xs font-bold text-stone-800"
            >Kategori Keluhan</label
          >
          <select
            v-model="issueCategory"
            :disabled="isFlagMode"
            class="mt-1.5 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-xs text-stone-900 focus:border-amber-600 focus:outline-none"
            @click.stop
          >
            <option>Layar Bermasalah</option>
            <option>Baterai Cepat Habis</option>
            <option>Port Pengisian Tidak Berfungsi</option>
          </select>
        </div>

        <div
          v-if="claimError && !isFlagMode"
          class="mt-3 flex items-start gap-2 rounded-lg border border-rose-300 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-800"
        >
          <AlertCircle class="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
          <span>{{ claimError }}</span>
        </div>

        <div class="mt-5 flex flex-wrap items-center justify-between gap-2.5">
          <!-- Decoy 3: Tombol Kembali -->
          <button
            type="button"
            class="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3.5 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-50"
            :class="flagRingClass('back-step-btn')"
            @click="handleBackStep($event)"
          >
            <ArrowLeft class="h-3.5 w-3.5" />
            <span>Kembali ke Langkah 1</span>
          </button>

          <!-- Decoy 4: Tombol Submit Klaim -->
          <button
            type="button"
            class="inline-flex items-center gap-1.5 rounded-lg bg-amber-600 px-4 py-2 text-xs font-bold text-white hover:bg-amber-700"
            :class="flagRingClass('submit-claim-btn')"
            @click="handleSubmitClaim($event)"
          >
            <span>Kirim Pengajuan Garansi</span>
          </button>
        </div>
      </div>
    </div>
  </SimBrowserChrome>
</template>
