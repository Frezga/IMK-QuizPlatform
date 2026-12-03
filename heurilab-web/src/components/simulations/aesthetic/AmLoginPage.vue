<script setup>
/**
 * AmLoginPage.vue — Simulasi Interaktif H8_02 (Heuristik #08: Aesthetic and Minimalist Design)
 * Tema: Halaman Login Aplikasi SaaS "WorkBridge"
 * Cacat: Form login sederhana tertutup dan terganggu oleh widget promo, banner diskon,
 *        dan ticker notifikasi yang tidak relevan saat pengguna hanya ingin masuk.
 */
import { ref, watch } from "vue";
import {
  Lock,
  Eye,
  EyeOff,
  Bell,
  Gift,
  Megaphone,
  LogIn,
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
  ringColor: "ring-emerald-600",
  hoverRingColor: "hover:ring-emerald-400",
  selectedBg: "bg-emerald-50",
});

const email = ref("");
const password = ref("");
const showPass = ref(false);
const loginError = ref("");
const isLoggedIn = ref(false);
const expandedPromo = ref(null);

function resetSimulation() {
  email.value = "";
  password.value = "";
  showPass.value = false;
  loginError.value = "";
  isLoggedIn.value = false;
  expandedPromo.value = null;
}
watch(() => props.resetTrigger, resetSimulation);

function handleLoginClick(event) {
  if (props.isFlagMode) {
    handleFlagClick("login-form", "Form Login Utama", event);
    return;
  }
  if (!email.value.trim() || !password.value.trim()) {
    loginError.value = "Isi email dan kata sandi untuk melanjutkan.";
    return;
  }
  loginError.value = "";
  isLoggedIn.value = true;
}

function handlePromoClick(event) {
  if (props.isFlagMode) {
    handleFlagClick(
      "promo-distraction-block",
      "Panel Informasi & Penawaran",
      event,
    );
    return;
  }
  expandedPromo.value = expandedPromo.value === "promo" ? null : "promo";
}

function handleTickerClick(event) {
  if (props.isFlagMode) {
    handleFlagClick(
      "promo-distraction-block",
      "Panel Informasi & Penawaran",
      event,
    );
    return;
  }
  expandedPromo.value = expandedPromo.value === "release" ? null : "release";
}
</script>

<template>
  <SimBrowserChrome
    url="https://app.workbridge.io/login"
    app-name="WorkBridge"
    chrome-class="bg-emerald-950 border-emerald-900 text-emerald-200"
    url-pill-class="bg-emerald-900 border-emerald-800 text-emerald-100"
    surface-class="bg-slate-50 text-slate-900"
  >
    <!-- Header Decoy -->
    <div
      class="flex items-center gap-2.5 border-b border-slate-200 bg-white px-5 py-3 transition-shadow"
      :class="flagRingClass('workbridge-header')"
      @click="
        isFlagMode &&
        handleFlagClick('workbridge-header', 'Header Merek WorkBridge', $event)
      "
    >
      <span
        class="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-600 text-white"
      >
        <Lock class="h-3.5 w-3.5" />
      </span>
      <p class="text-sm font-extrabold text-slate-900">WorkBridge</p>
    </div>

    <div class="p-4 space-y-3">
      <!-- TARGET CACAT: Blok promo dan distraksi -->
      <div
        class="space-y-2 rounded-xl border border-orange-200 bg-orange-50 p-3 transition-shadow"
        :class="flagRingClass('promo-distraction-block')"
        @click="
          isFlagMode &&
          handleFlagClick(
            'promo-distraction-block',
            'Panel Informasi & Penawaran',
            $event,
          )
        "
      >
        <!-- Banner diskon -->
        <div
          class="flex items-center gap-2 rounded-lg bg-orange-500 px-3 py-2 text-xs text-white cursor-pointer"
          :class="{ 'pointer-events-none': isFlagMode }"
          @click.stop="handlePromoClick($event)"
        >
          <Gift class="h-4 w-4 shrink-0" />
          <span class="font-bold"
            >🎉 PROMO AKHIR TAHUN! Diskon 60% untuk paket tahunan hingga 31
            Des!</span
          >
        </div>

        <!-- Ticker notifikasi -->
        <div
          class="flex items-center gap-2 rounded-lg border border-amber-200 bg-white px-3 py-2 text-[11px] text-amber-700 cursor-pointer"
          :class="{ 'pointer-events-none': isFlagMode }"
          @click.stop="handleTickerClick($event)"
        >
          <Bell class="h-3.5 w-3.5 shrink-0" />
          <span
            >Update v3.2 tersedia! Fitur baru: AI Meeting Summary, Smart
            Calendar Sync &amp; lainnya</span
          >
        </div>

        <!-- Widget referral -->
        <div
          class="flex items-center gap-2 rounded-lg border border-orange-200 bg-white px-3 py-2 text-[11px] text-orange-700"
        >
          <Megaphone class="h-3.5 w-3.5 shrink-0" />
          <span
            >Undang 3 teman → dapat 3 bulan GRATIS! Kode referral:
            <strong>WORK2026</strong></span
          >
        </div>

        <div
          v-if="expandedPromo && !isFlagMode"
          class="rounded-lg border border-orange-300 bg-white px-3 py-2 text-[11px] text-slate-700"
        >
          <template v-if="expandedPromo === 'promo'">
            <strong>Detail Promo Akhir Tahun:</strong> Berlaku untuk upgrade paket tim tahunan dengan kode <code>NEWYEAR60</code>.
          </template>
          <template v-else>
            <strong>Catatan Rilis v3.2:</strong> Penambahan transkrip otomatis rapat &amp; sinkronisasi kalender dua arah.
          </template>
        </div>
      </div>

      <!-- Logged-in view after real submit -->
      <div
        v-if="isLoggedIn && !isFlagMode"
        class="rounded-xl border border-emerald-200 bg-white p-5 text-center space-y-2"
      >
        <p class="text-sm font-extrabold text-emerald-700">Berhasil Masuk ke WorkBridge!</p>
        <p class="text-xs text-slate-600">Selamat datang kembali, <strong>{{ email }}</strong>.</p>
        <button
          type="button"
          class="mt-2 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
          @click="isLoggedIn = false"
        >
          Keluar ke Halaman Login
        </button>
      </div>

      <!-- Form Login — terjepit di bawah distraksi -->
      <div
        v-else
        class="rounded-xl border border-slate-200 bg-white p-4 space-y-3 transition-shadow"
        :class="flagRingClass('login-form')"
        @click="
          isFlagMode &&
          handleFlagClick('login-form', 'Form Login Utama', $event)
        "
      >
        <p class="text-xs font-bold text-slate-800">Masuk ke Akun Kamu</p>
        <div>
          <label class="mb-1 block text-[11px] font-semibold text-slate-600"
            >Email</label
          >
          <input
            v-model="email"
            type="email"
            :disabled="isFlagMode"
            placeholder="nama@perusahaan.com"
            class="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs focus:border-emerald-400 focus:outline-none"
            :class="{ 'pointer-events-none': isFlagMode }"
            @click.stop
          />
        </div>
        <div>
          <label class="mb-1 block text-[11px] font-semibold text-slate-600"
            >Kata Sandi</label
          >
          <div class="relative">
            <input
              v-model="password"
              :type="showPass ? 'text' : 'password'"
              :disabled="isFlagMode"
              placeholder="Masukkan kata sandi"
              class="w-full rounded-lg border border-slate-200 px-3 py-2 pr-8 text-xs focus:border-emerald-400 focus:outline-none"
              :class="{ 'pointer-events-none': isFlagMode }"
              @click.stop
            />
            <button
              type="button"
              class="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400"
              :class="{ 'pointer-events-none': isFlagMode }"
              @click.stop="showPass = !showPass"
            >
              <component :is="showPass ? EyeOff : Eye" class="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
        <p v-if="loginError && !isFlagMode" class="text-[11px] font-medium text-rose-600">
          {{ loginError }}
        </p>
        <button
          type="button"
          class="flex w-full items-center justify-center gap-1.5 rounded-lg bg-emerald-600 py-2.5 text-xs font-bold text-white hover:bg-emerald-700 transition-colors"
          :class="{ 'pointer-events-none': isFlagMode }"
          @click.stop="handleLoginClick($event)"
        >
          <LogIn class="h-3.5 w-3.5" />
          Masuk
        </button>
      </div>
    </div>
  </SimBrowserChrome>
</template>
