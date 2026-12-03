<script setup>
/**
 * RrPasswordForm.vue — Simulasi Interaktif #2 (Heuristik #06: Recognition Rather than Recall)
 * Gaya Web: Security Onboarding Portal "VaultAuth" (Deep Teal & Mint)
 */
import { ref, watch } from "vue";
import {
  Shield,
  Lock,
  User,
  Briefcase,
  Eye,
  EyeOff,
  ArrowRight,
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

const fullName = ref("Sinta Maharani");
const role = ref("Product Designer");
const password = ref("sinta123");
const showPass = ref(false);
const agreedTerms = ref(true);
const formError = ref("");
const accountCreated = ref(false);

function resetSimulation() {
  fullName.value = "Sinta Maharani";
  role.value = "Product Designer";
  password.value = "sinta123";
  showPass.value = false;
  agreedTerms.value = true;
  formError.value = "";
  accountCreated.value = false;
}

watch(() => props.resetTrigger, resetSimulation);
watch(() => props.isFlagMode, (flag) => {
  if (flag) accountCreated.value = false;
});

function handleRegister(event) {
  if (props.isFlagMode) {
    handleFlagClick(
      "register-submit-btn",
      'Tombol "Buat Akun VaultAuth"',
      event,
    );
    return;
  }

  const val = password.value;
  const hasUpper = /[A-Z]/.test(val);
  const hasSymbol = /[^A-Za-z0-9]/.test(val);
  if (val.length < 10 || !hasUpper || !hasSymbol) {
    accountCreated.value = false;
    formError.value =
      "Kata sandi ditolak: wajib terdiri dari minimal 10 karakter dengan kombinasi huruf kapital dan simbol.";
  } else {
    formError.value = "";
    accountCreated.value = true;
  }
}
</script>

<template>
  <SimBrowserChrome
    url="https://auth.vaultauth.io/signup"
    app-name="VaultAuth Portal"
    chrome-class="bg-teal-950 border-teal-900 text-teal-200"
    url-pill-class="bg-teal-900/70 border-teal-800 text-teal-100"
    surface-class="bg-teal-50/40 text-slate-900"
  >
    <div class="grid lg:grid-cols-12">
      <!-- Panel Kiri Brand Info -->
      <div
        class="flex flex-col justify-between bg-gradient-to-br from-teal-800 to-emerald-900 p-5 text-white lg:col-span-5"
      >
        <div>
          <span
            class="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white/15"
          >
            <Shield class="h-4 w-4" />
          </span>
          <h3 class="mt-3 text-base font-extrabold">VaultAuth Workspace</h3>
          <p class="mt-1.5 text-xs leading-relaxed text-teal-100">
            Satu akun keamanan terpusat untuk akses sistem desain, repositori,
            dan dokumen internal tim.
          </p>
        </div>

        <div
          class="mt-6 rounded-lg border border-white/15 bg-white/10 p-3 text-[11px] text-teal-100"
        >
          Enkripsi end-to-end aktif. Lindungi akses tim Kamu dengan kredensial
          VaultAuth.
        </div>
      </div>

      <!-- Form Registrasi / Layar Sukses -->
      <div class="bg-white p-5 sm:p-6 lg:col-span-7">
        <div v-if="accountCreated && !isFlagMode" class="rounded-xl border border-emerald-200 bg-emerald-50/70 p-5 text-center space-y-2.5">
          <p class="text-sm font-extrabold text-emerald-800">Akun VaultAuth Berhasil Dibuat!</p>
          <p class="text-xs text-slate-600">
            Selamat bergabung, <strong>{{ fullName }}</strong> ({{ role }}).
          </p>
          <button
            type="button"
            class="mt-1 rounded-lg bg-teal-700 px-4 py-2 text-xs font-bold text-white hover:bg-teal-800"
            @click="resetSimulation"
          >
            Ulangi Simulasi
          </button>
        </div>

        <template v-else>
          <h4 class="text-sm font-extrabold text-slate-900">
            Buat Akun Anggota Baru
          </h4>

        <div class="mt-4 space-y-3">
          <!-- Decoy 1: Nama Lengkap -->
          <div
            class="rounded-lg border border-slate-200 bg-slate-50 p-3 transition-shadow"
            :class="flagRingClass('fullname-field-group')"
            @click="
              isFlagMode &&
              handleFlagClick(
                'fullname-field-group',
                'Kolom Input Nama Lengkap',
                $event,
              )
            "
          >
            <label
              class="flex items-center gap-1.5 text-[11px] font-bold text-slate-700"
            >
              <User class="h-3.5 w-3.5 text-teal-600" />
              Nama Lengkap
            </label>
            <input
              v-model="fullName"
              type="text"
              :disabled="isFlagMode"
              class="mt-1.5 w-full rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-900 focus:border-teal-600 focus:outline-none"
              @click.stop
            />
          </div>

          <!-- Decoy 2: Pilihan Peran -->
          <div
            class="rounded-lg border border-slate-200 bg-slate-50 p-3 transition-shadow"
            :class="flagRingClass('role-select-group')"
            @click="
              isFlagMode &&
              handleFlagClick(
                'role-select-group',
                'Dropdown Pilihan Peran Tim',
                $event,
              )
            "
          >
            <label
              class="flex items-center gap-1.5 text-[11px] font-bold text-slate-700"
            >
              <Briefcase class="h-3.5 w-3.5 text-teal-600" />
              Divisi / Peran
            </label>
            <select
              v-model="role"
              :disabled="isFlagMode"
              class="mt-1.5 w-full rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-900 focus:border-teal-600 focus:outline-none"
              @click.stop
            >
              <option>Product Designer</option>
              <option>Frontend Engineer</option>
              <option>UX Researcher</option>
            </select>
          </div>

          <!-- CACAT DESAIN INTI (#06): Kolom Kata Sandi tanpa daftar aturan syarat yang terlihat di layar -->
          <div
            class="rounded-lg border border-slate-200 bg-slate-50 p-3 transition-shadow"
            :class="flagRingClass('password-field-group')"
            @click="
              isFlagMode &&
              handleFlagClick(
                'password-field-group',
                'Kolom Input Kata Sandi',
                $event,
              )
            "
          >
            <label
              class="flex items-center gap-1.5 text-[11px] font-bold text-slate-700"
            >
              <Lock class="h-3.5 w-3.5 text-teal-600" />
              Kata Sandi
            </label>
            <div class="relative mt-1.5">
              <input
                v-model="password"
                :type="showPass ? 'text' : 'password'"
                :disabled="isFlagMode"
                placeholder="Masukkan kata sandi"
                class="w-full rounded-md border border-slate-200 bg-white py-1.5 pl-3 pr-9 text-xs text-slate-900 focus:border-teal-600 focus:outline-none"
                @click.stop
              />
              <button
                type="button"
                class="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                :class="{ 'pointer-events-none': isFlagMode }"
                aria-label="Lihat sandi"
                @click.stop="showPass = !showPass"
              >
                <EyeOff v-if="showPass" class="h-3.5 w-3.5" />
                <Eye v-else class="h-3.5 w-3.5" />
              </button>
            </div>
            <!-- Sengaja tidak ada petunjuk syarat karakter (min 10, huruf besar, simbol) -->
          </div>

          <!-- Decoy 3: Terms Checkbox -->
          <label
            class="flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-600 transition-shadow"
            :class="flagRingClass('terms-checkbox-row')"
            @click="
              isFlagMode &&
              handleFlagClick(
                'terms-checkbox-row',
                'Kotak Centang Kebijakan Privasi & Ketentuan',
                $event,
              )
            "
          >
            <input
              v-model="agreedTerms"
              type="checkbox"
              :disabled="isFlagMode"
              class="accent-teal-600"
              @click.stop
            />
            <span>Saya menyetujui Ketentuan Layanan VaultAuth.</span>
          </label>
        </div>

        <!-- Decoy 4: Tombol Submit -->
        <button
          type="button"
          class="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-teal-700 px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-teal-800"
          :class="flagRingClass('register-submit-btn')"
          @click="handleRegister($event)"
        >
          <span>Buat Akun Sekarang</span>
          <ArrowRight class="h-3.5 w-3.5" />
        </button>

        <p
          v-if="formError && !isFlagMode"
          class="mt-3 rounded-lg border border-rose-300 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-800"
        >
          {{ formError }}
        </p>
        </template>
      </div>
    </div>
  </SimBrowserChrome>
</template>
