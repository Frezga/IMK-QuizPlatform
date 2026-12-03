<script setup>
import { computed, ref } from "vue";
import { AnimatePresence, Motion } from "motion-v";
import {
  ShieldCheck,
  ArrowRight,
  X,
  Eye,
  EyeOff,
  KeyRound,
} from "lucide-vue-next";
import {
  useGameSession,
  sanitizeAlias,
  sanitizePin,
} from "@/composables/useGameSession";

const { showGuestLoginModal, registerGuest, loginWithPin, closeGuestModal } =
  useGameSession();

const activeTab = ref("register"); // 'register' | 'login'
const rawAlias = ref("");
const rawPin = ref("");
const showPin = ref(false);
const isSubmitting = ref(false);
const errorMessage = ref("");

const cleanedPreview = computed(() => sanitizeAlias(rawAlias.value));
const cleanedPin = computed(() => sanitizePin(rawPin.value));
const isPinValid = computed(
  () => cleanedPin.value.length >= 4 && cleanedPin.value.length <= 6,
);

const wasSanitized = computed(() => {
  const trimmedRaw = rawAlias.value.trim();
  return trimmedRaw.length > 0 && trimmedRaw !== cleanedPreview.value;
});

function switchTab(tab) {
  activeTab.value = tab;
  errorMessage.value = "";
}

function handlePinInput(event) {
  const digitsOnly = sanitizePin(event.target.value);
  rawPin.value = digitsOnly;
  event.target.value = digitsOnly;
}

async function handleSubmit() {
  errorMessage.value = "";
  if (!cleanedPreview.value) {
    errorMessage.value =
      "Masukkan username yang valid (minimal 1 huruf atau angka).";
    return;
  }
  if (!isPinValid.value) {
    errorMessage.value = "PIN keamanan harus terdiri dari 4 sampai 6 angka.";
    return;
  }

  isSubmitting.value = true;
  try {
    const res =
      activeTab.value === "register"
        ? await registerGuest(rawAlias.value, cleanedPin.value)
        : await loginWithPin(rawAlias.value, cleanedPin.value);

    if (!res.ok) {
      errorMessage.value = res.error || "Gagal memproses akun.";
    } else {
      rawAlias.value = "";
      rawPin.value = "";
    }
  } finally {
    isSubmitting.value = false;
  }
}
</script>

<template>
  <Teleport to="body">
    <AnimatePresence>
      <Motion
        v-if="showGuestLoginModal"
        as="div"
        :initial="{ opacity: 0 }"
        :animate="{ opacity: 1 }"
        :exit="{ opacity: 0 }"
        :transition="{ duration: 0.16 }"
        class="fixed inset-0 z-50 flex items-center justify-center bg-[#1E1B2E]/45 p-4 backdrop-blur-[1px]"
        role="dialog"
        aria-modal="true"
        aria-labelledby="guest-login-title"
        @click.self="closeGuestModal"
      >
        <Motion
          as="div"
          :initial="{ opacity: 0, scale: 0.98, y: 8 }"
          :animate="{ opacity: 1, scale: 1, y: 0 }"
          :exit="{ opacity: 0, scale: 0.98, y: 6 }"
          :transition="{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }"
          class="relative max-h-[92vh] w-full max-w-md overflow-y-auto rounded-3xl border-2 border-[#1E1B2E] bg-white p-6 shadow-[6px_6px_0_#7C5CFF]"
        >
          <button
            type="button"
            class="absolute right-4 top-4 rounded-full border border-[#1E1B2E] p-1.5 text-[#1E1B2E] transition-colors hover:border-[#E11D48] hover:bg-[#FFE5E5] hover:text-[#E11D48]"
            aria-label="Tutup modal masuk"
            @click="closeGuestModal"
          >
            <X class="h-4 w-4" :stroke-width="2" />
          </button>

          <div
            class="mb-3 flex items-center gap-2 pr-8 text-xs font-bold text-[#7C5CFF]"
          >
            <ShieldCheck class="h-4 w-4" :stroke-width="2.2" />
            <span>Akun Pembelajaran</span>
          </div>

          <h2
            id="guest-login-title"
            class="text-xl font-extrabold tracking-tight text-[#1E1B2E]"
          >
            {{
              activeTab === "register"
                ? "Buat Akun HeuriLab"
                : "Masuk ke Akun Kamu"
            }}
          </h2>
          <p class="mt-1.5 text-sm leading-relaxed text-[#656178]">
            {{
              activeTab === "register"
                ? "Daftarkan username unik dan PIN 4–6 angka untuk menyimpan progres, XP, serta peringkat kelas."
                : "Masukkan username dan PIN Kamu untuk melanjutkan progres dari perangkat mana saja."
            }}
          </p>

          <!-- Tab Daftar Baru / Masuk Akun -->
          <div
            class="mt-5 grid grid-cols-2 rounded-full border-2 border-[#1E1B2E] bg-[#FFF9EE] p-1"
            role="tablist"
          >
            <button
              type="button"
              role="tab"
              :aria-selected="activeTab === 'register'"
              class="rounded-full py-1.5 text-xs font-extrabold transition-all"
              :class="
                activeTab === 'register'
                  ? 'bg-[#7C5CFF] text-white'
                  : 'text-[#656178] hover:text-[#1E1B2E]'
              "
              @click="switchTab('register')"
            >
              Daftar Baru
            </button>
            <button
              type="button"
              role="tab"
              :aria-selected="activeTab === 'login'"
              class="rounded-full py-1.5 text-xs font-extrabold transition-all"
              :class="
                activeTab === 'login'
                  ? 'bg-[#7C5CFF] text-white'
                  : 'text-[#656178] hover:text-[#1E1B2E]'
              "
              @click="switchTab('login')"
            >
              Masuk Akun
            </button>
          </div>

          <form class="mt-5 space-y-4" @submit.prevent="handleSubmit">
            <!-- Input Username -->
            <div>
              <div class="mb-1.5 flex items-center justify-between">
                <label
                  for="guest-alias-input"
                  class="text-xs font-semibold uppercase tracking-wide text-[#20211F]"
                >
                  Username / Nama Panggilan
                </label>
                <span class="tabular-nums text-xs text-[#777873]">
                  {{ cleanedPreview.length }}/25
                </span>
              </div>

              <input
                id="guest-alias-input"
                v-model="rawAlias"
                type="text"
                maxlength="25"
                autocomplete="username"
                autofocus
                placeholder="Contoh: Andi"
                class="w-full rounded-xl border-2 border-[#E6DEC9] bg-white px-3.5 py-2.5 text-sm font-medium text-[#1E1B2E] placeholder:text-[#A59EB6] focus:border-[#7C5CFF] focus:outline-none"
              />

              <p v-if="wasSanitized" class="mt-1.5 text-xs text-[#777873]">
                Disimpan sebagai:
                <span class="font-semibold text-[#20211F]">{{
                  cleanedPreview
                }}</span>
                (karakter HTML/simbol khusus dihapus otomatis)
              </p>
            </div>

            <!-- Input PIN 4-6 Angka -->
            <div>
              <div class="mb-1.5 flex items-center justify-between">
                <label
                  for="guest-pin-input"
                  class="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[#20211F]"
                >
                  <KeyRound
                    class="h-3.5 w-3.5 text-[#777873]"
                    :stroke-width="1.75"
                  />
                  <span>PIN Keamanan (4–6 angka)</span>
                </label>
                <span class="tabular-nums text-xs text-[#777873]">
                  {{ cleanedPin.length }}/6
                </span>
              </div>

              <div class="relative">
                <input
                  id="guest-pin-input"
                  :value="rawPin"
                  :type="showPin ? 'text' : 'password'"
                  inputmode="numeric"
                  maxlength="6"
                  autocomplete="off"
                  placeholder="Masukkan 4–6 digit angka"
                  class="w-full rounded-xl border-2 border-[#E6DEC9] bg-white py-2.5 pl-3.5 pr-10 text-sm font-bold tracking-widest text-[#1E1B2E] tabular-nums placeholder:font-normal placeholder:tracking-normal placeholder:text-[#A59EB6] focus:border-[#7C5CFF] focus:outline-none"
                  @input="handlePinInput"
                />
                <button
                  type="button"
                  class="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-[#777873] hover:text-[#20211F]"
                  :aria-label="showPin ? 'Sembunyikan PIN' : 'Lihat PIN'"
                  @click="showPin = !showPin"
                >
                  <EyeOff v-if="showPin" class="h-4 w-4" :stroke-width="1.75" />
                  <Eye v-else class="h-4 w-4" :stroke-width="1.75" />
                </button>
              </div>
            </div>

            <p
              v-if="errorMessage"
              class="rounded-md border border-[#B93829]/25 bg-[#FDF2F0] px-3 py-2 text-xs font-medium text-[#8B261B]"
            >
              {{ errorMessage }}
            </p>

            <div class="space-y-2.5 pt-2">
              <button
                type="submit"
                :disabled="isSubmitting || !cleanedPreview || !isPinValid"
                class="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border-2 border-[#1E1B2E] bg-[#38BDF8] px-4 py-2.5 text-sm font-extrabold text-[#1E1B2E] shadow-[3px_3px_0_#1E1B2E] transition-all hover:-translate-y-0.5 hover:bg-[#58C9FA] disabled:cursor-not-allowed disabled:border-transparent disabled:bg-[#E5E0D5] disabled:text-[#8E89A0] disabled:shadow-none disabled:hover:translate-y-0"
              >
                <span>
                  {{
                    isSubmitting
                      ? "Memproses..."
                      : activeTab === "register"
                        ? "Buat Akun & Mulai"
                        : "Masuk & Lanjutkan"
                  }}
                </span>
                <ArrowRight class="h-4 w-4" :stroke-width="2" />
              </button>

              <button
                type="button"
                class="inline-flex w-full items-center justify-center rounded-full border-2 border-[#1E1B2E] bg-white px-4 py-2.5 text-sm font-bold text-[#1E1B2E] transition-colors hover:bg-[#FFF9EE]"
                @click="closeGuestModal"
              >
                Lewati &amp; Coba Tanpa Masuk
              </button>
            </div>
          </form>
        </Motion>
      </Motion>
    </AnimatePresence>
  </Teleport>
</template>
