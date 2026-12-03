<script setup>
/**
 * ErLoginAuth.vue — Simulasi Interaktif H9_01 (Heuristik #09: Help Users Recognize, Diagnose & Recover)
 * Tema: Halaman Login / Autentikasi "SecurePass Portal"
 * Cacat: Pesan error login hanya menampilkan "Autentikasi gagal. Kode: 401"
 *        tanpa menjelaskan apakah email atau kata sandi yang salah, dan tanpa solusi konkret.
 */
import { ref, watch } from 'vue'
import { Lock, AlertCircle, Eye, EyeOff, KeyRound, Mail } from 'lucide-vue-next'
import SimBrowserChrome from '@/components/simulations/SimBrowserChrome.vue'
import { useSimulationFlag } from '@/composables/useSimulationFlag'

const props = defineProps({
  isFlagMode: { type: Boolean, default: false },
  resetTrigger: { type: Number, default: 0 },
  selectedElementId: { type: String, default: '' },
})

const emit = defineEmits(['flag-element'])
const { handleFlagClick, flagRingClass } = useSimulationFlag(props, emit, {
  ringColor: 'ring-red-600',
  hoverRingColor: 'hover:ring-red-400',
  selectedBg: 'bg-red-50',
})

const email = ref('pengguna@contoh.com')
const password = ref('kataSandi123')
const showPass = ref(false)
const errorShown = ref(false)
const showForgotPanel = ref(false)
const resetLinkSent = ref(false)

function resetSimulation() {
  email.value = 'pengguna@contoh.com'
  password.value = 'kataSandi123'
  showPass.value = false
  errorShown.value = false
  showForgotPanel.value = false
  resetLinkSent.value = false
}
watch(() => props.resetTrigger, resetSimulation)
watch(() => props.isFlagMode, (flag) => {
  if (flag) {
    showForgotPanel.value = false
    if (!errorShown.value) errorShown.value = true
  }
})

function handleLoginAttempt(event) {
  if (props.isFlagMode) {
    handleFlagClick('login-submit-btn', 'Tombol "Masuk"', event)
    return
  }
  /* CACAT UTAMA: pesan error samar, hanya kode HTTP 401, tanpa panduan */
  errorShown.value = true
}

function handleVagueError(event) {
  if (props.isFlagMode) {
    handleFlagClick('vague-error-banner', 'Banner Pesan Error Login', event)
  }
}

function handleForgotPassword(event) {
  if (props.isFlagMode) {
    handleFlagClick('forgot-pwd-link', 'Tautan "Lupa Kata Sandi?"', event)
    return
  }
  showForgotPanel.value = true
  resetLinkSent.value = false
}
</script>

<template>
  <SimBrowserChrome
    url="https://portal.securepass.id/auth/login"
    app-name="SecurePass Portal"
    chrome-class="bg-red-950 border-red-900 text-red-200"
    url-pill-class="bg-red-900 border-red-800 text-red-100"
    surface-class="bg-slate-50 text-slate-900"
  >
    <!-- Header -->
    <div class="flex items-center gap-2.5 border-b border-slate-200 bg-white px-5 py-3.5">
      <span class="flex h-9 w-9 items-center justify-center rounded-lg bg-red-600 text-white">
        <KeyRound class="h-4 w-4" />
      </span>
      <div>
        <p class="text-sm font-extrabold text-slate-900">SecurePass Portal</p>
        <p class="text-[11px] text-slate-500">Sistem Autentikasi Terpusat</p>
      </div>
    </div>

    <div class="p-5 space-y-3">
      <!-- TARGET CACAT: Banner error samar -->
      <div
        v-if="errorShown"
        class="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 transition-shadow"
        :class="flagRingClass('vague-error-banner')"
        @click="handleVagueError($event)"
      >
        <AlertCircle class="mt-0.5 h-4 w-4 shrink-0 text-red-500" />
        <div>
          <!-- CACAT: hanya kode HTTP 401, tanpa penjelasan field mana yang salah -->
          <p class="text-xs font-bold text-red-800">Autentikasi gagal. Kode: 401</p>
          <p class="text-[11px] text-red-600">Authentication error. Please check your credentials.</p>
          <!-- CACAT: tidak ada saran konkret seperti "cek email" atau "cek kata sandi" -->
        </div>
      </div>

      <!-- Forgot Password View -->
      <div
        v-if="showForgotPanel && !isFlagMode"
        class="rounded-xl border border-slate-200 bg-white p-4 space-y-3"
      >
        <p class="text-xs font-bold text-slate-800">Pemulihan Kata Sandi</p>
        <p class="text-[11px] text-slate-500">Kami akan mengirimkan tautan pemulihan ke <strong>{{ email }}</strong>.</p>
        <p v-if="resetLinkSent" class="rounded-lg bg-emerald-50 px-3 py-2 text-xs text-emerald-700">
          ✓ Tautan pemulihan dikirim ke {{ email }}.
        </p>
        <div class="flex items-center justify-between gap-2">
          <button
            type="button"
            class="text-xs font-semibold text-slate-500 hover:text-slate-800"
            @click="showForgotPanel = false"
          >
            ← Kembali ke Login
          </button>
          <button
            v-if="!resetLinkSent"
            type="button"
            class="rounded-lg bg-red-600 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-red-700"
            @click="resetLinkSent = true"
          >
            Kirim Tautan
          </button>
        </div>
      </div>

      <!-- Form Login -->
      <div v-else class="rounded-xl border border-slate-200 bg-white p-4 space-y-3">
        <div>
          <label class="mb-1 block text-[11px] font-semibold text-slate-600">Alamat Email</label>
          <div
            class="relative rounded-lg border transition-shadow"
            :class="[errorShown ? 'border-red-200' : 'border-slate-200', flagRingClass('email-input-field')]"
            @click="isFlagMode && handleFlagClick('email-input-field', 'Kolom Input Email', $event)"
          >
            <Mail class="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <input
              v-model="email"
              type="email"
              :disabled="isFlagMode"
              class="w-full rounded-lg bg-transparent py-2 pl-9 pr-3 text-xs focus:outline-none"
              :class="{ 'pointer-events-none': isFlagMode }"
              @click.stop
            />
          </div>
          <!-- CACAT: tidak ada pesan inline di bawah field mana yang bermasalah -->
        </div>
        <div>
          <label class="mb-1 block text-[11px] font-semibold text-slate-600">Kata Sandi</label>
          <div
            class="relative rounded-lg border transition-shadow"
            :class="[errorShown ? 'border-red-200' : 'border-slate-200', flagRingClass('password-input-field')]"
            @click="isFlagMode && handleFlagClick('password-input-field', 'Kolom Input Kata Sandi', $event)"
          >
            <Lock class="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <input
              v-model="password"
              :type="showPass ? 'text' : 'password'"
              :disabled="isFlagMode"
              class="w-full rounded-lg bg-transparent py-2 pl-9 pr-8 text-xs focus:outline-none"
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

        <div class="flex items-center justify-between">
          <!-- Decoy: lupa kata sandi -->
          <button
            type="button"
            class="text-[11px] text-slate-400 hover:text-red-600 transition-colors"
            :class="flagRingClass('forgot-pwd-link')"
            @click="handleForgotPassword($event)"
          >
            Lupa Kata Sandi?
          </button>
        </div>

        <button
          type="button"
          class="flex w-full items-center justify-center gap-1.5 rounded-lg bg-red-600 py-2.5 text-xs font-bold text-white hover:bg-red-700 transition-colors"
          :class="flagRingClass('login-submit-btn')"
          @click="handleLoginAttempt($event)"
        >
          <Lock class="h-3.5 w-3.5" />
          Masuk
        </button>
      </div>
    </div>
  </SimBrowserChrome>
</template>
