<script setup>
import { AnimatePresence, Motion } from "motion-v";
import {
  CheckCircle2,
  XCircle,
  Heart,
  ArrowRight,
  RotateCcw,
  BarChart3,
} from "lucide-vue-next";

defineProps({
  isOpen: {
    type: Boolean,
    default: false,
  },
  isCorrect: {
    type: Boolean,
    default: false,
  },
  pointsAwarded: {
    type: Number,
    default: 0,
  },
  alreadyCompletedBefore: {
    type: Boolean,
    default: false,
  },
  attempts: {
    type: Number,
    default: 1,
  },
  livesLeft: {
    type: Number,
    default: 3,
  },
  hintMessage: {
    type: String,
    default: "",
  },
  heuristicNumber: {
    type: String,
    default: "",
  },
  heuristicTitle: {
    type: String,
    default: "",
  },
  violatedTheory: {
    type: String,
    default: "",
  },
  designRecommendation: {
    type: String,
    default: "",
  },
  hasNextMission: {
    type: Boolean,
    default: true,
  },
  isChallengeMode: {
    type: Boolean,
    default: false,
  },
  isLastChallengeQuestion: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits([
  "retry",
  "reset-lives",
  "go-leaderboard",
  "next-mission",
]);
</script>

<template>
  <Teleport to="body">
    <AnimatePresence>
      <Motion
        v-if="isOpen"
        as="div"
        :initial="{ opacity: 0 }"
        :animate="{ opacity: 1 }"
        :exit="{ opacity: 0 }"
        :transition="{ duration: 0.16 }"
        class="fixed inset-0 z-50 flex items-center justify-center bg-[#1E1B2E]/45 p-4 backdrop-blur-[1px]"
        role="dialog"
        aria-modal="true"
        aria-labelledby="feedback-modal-title"
      >
        <Motion
          as="div"
          :initial="{ opacity: 0, scale: 0.98, y: 8 }"
          :animate="{ opacity: 1, scale: 1, y: 0 }"
          :exit="{ opacity: 0, scale: 0.98, y: 6 }"
          :transition="{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }"
          class="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl border-2 border-[#1E1B2E] bg-white shadow-[6px_6px_0_#20D49B]"
        >
          <!-- Kondisi 1: Jawaban Benar -->
          <template v-if="isCorrect">
            <div class="border-b border-[#EDE3D2] bg-[#D8F8EC] px-6 py-4">
              <div class="flex items-center gap-2.5">
                <CheckCircle2
                  class="h-5 w-5 shrink-0 text-[#047857]"
                  :stroke-width="2.2"
                />
                <h2
                  id="feedback-modal-title"
                  class="text-lg font-extrabold text-[#1E1B2E]"
                >
                  {{
                    alreadyCompletedBefore
                      ? "Jawaban Tepat (Misi Sudah Terselesaikan)"
                      : `Jawaban Tepat · +${pointsAwarded} XP`
                  }}
                </h2>
              </div>
              <p class="mt-1 text-xs font-semibold text-[#065F46]">
                Diselesaikan dalam
                <span class="font-extrabold tabular-nums">{{ attempts }}</span>
                kali percobaan.
              </p>
            </div>

            <div class="space-y-4 px-6 py-5">
              <!-- Bagian 1: Heuristik yang Dilanggar -->
              <div
                class="rounded-2xl border-2 border-[#EDE3D2] bg-[#FFF9EE] p-4"
              >
                <p
                  class="text-[11px] font-extrabold uppercase tracking-wider text-[#7C5CFF]"
                >
                  HEURISTIK YANG DILANGGAR
                </p>
                <h3 class="mt-1 text-base font-extrabold text-[#1E1B2E]">
                  #{{ heuristicNumber }} · {{ heuristicTitle }}
                </h3>
                <p class="mt-2 text-sm leading-relaxed text-[#1E1B2E]">
                  {{ violatedTheory }}
                </p>
              </div>

              <!-- Bagian 2: Rekomendasi Perbaikan Desain -->
              <div
                class="rounded-2xl border-2 border-[#A7F3D0] bg-[#ECFDF5] p-4"
              >
                <p
                  class="text-[11px] font-extrabold uppercase tracking-wider text-[#047857]"
                >
                  REKOMENDASI PERBAIKAN DESAIN
                </p>
                <p class="mt-2 text-sm leading-relaxed text-[#1E1B2E]">
                  {{ designRecommendation }}
                </p>
              </div>
            </div>

            <div
              class="flex flex-col-reverse gap-2.5 border-t border-[#EDE3D2] bg-[#FFF9EE] px-6 py-4 sm:flex-row sm:items-center"
              :class="isChallengeMode ? 'sm:justify-end' : 'sm:justify-between'"
            >
              <button
                v-if="!isChallengeMode"
                type="button"
                class="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border-2 border-[#1E1B2E] bg-white px-4 py-2 text-xs font-bold text-[#1E1B2E] transition-colors hover:bg-[#F5F2EB]"
                @click="emit('go-leaderboard')"
              >
                <BarChart3 class="h-4 w-4" :stroke-width="2" />
                <span>Lihat Progres</span>
              </button>

              <button
                type="button"
                class="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border-2 border-[#1E1B2E] bg-[#20D49B] px-5 py-2 text-xs font-extrabold text-[#1E1B2E] shadow-[2px_2px_0_#1E1B2E] transition-transform hover:-translate-y-0.5"
                @click="emit('next-mission')"
              >
                <span>
                  {{
                    isChallengeMode && isLastChallengeQuestion
                      ? "Lihat Ringkasan Sesi"
                      : hasNextMission
                        ? "Lanjut ke Misi Berikutnya"
                        : "Selesai & Kembali ke Materi"
                  }}
                </span>
                <ArrowRight class="h-4 w-4" :stroke-width="2.2" />
              </button>
            </div>
          </template>

          <!-- Kondisi 2: Jawaban Kurang Tepat -->
          <template v-else>
            <div class="border-b border-[#EDE3D2] bg-[#FFE5E5] px-6 py-4">
              <div class="flex items-center justify-between gap-3">
                <div class="flex items-center gap-2.5">
                  <XCircle
                    class="h-5 w-5 shrink-0 text-[#E11D48]"
                    :stroke-width="2.2"
                  />
                  <h2
                    id="feedback-modal-title"
                    class="text-lg font-extrabold text-[#1E1B2E]"
                  >
                    Evaluasi Belum Tepat
                  </h2>
                </div>
                <div class="flex items-center gap-1" aria-label="Sisa nyawa">
                  <Heart
                    v-for="n in 3"
                    :key="n"
                    class="h-4 w-4"
                    :class="
                      n <= livesLeft
                        ? 'fill-[#FB7185] text-[#FB7185]'
                        : 'text-[#FECDD3]'
                    "
                    :stroke-width="2"
                  />
                </div>
              </div>
              <p class="mt-1 text-xs font-semibold text-[#9F1239] tabular-nums">
                <template v-if="isChallengeMode && livesLeft <= 0">
                  Mode Tanpa Bonus aktif (0 nyawa tersisa) · Percobaan ke-{{
                    attempts
                  }}.
                </template>
                <template v-else>
                  Nyawa berkurang 1 (sisa {{ livesLeft }} dari 3) · Percobaan
                  ke-{{ attempts }}.
                </template>
              </p>
            </div>

            <div class="space-y-4 px-6 py-5">
              <div class="rounded-2xl border border-[#FCD34D] bg-[#FEF3C7] p-4">
                <p
                  class="text-[11px] font-extrabold uppercase tracking-wider text-[#92400E]"
                >
                  HINT
                </p>
                <p class="mt-1.5 text-sm leading-relaxed text-[#1E1B2E]">
                  {{ hintMessage }}
                </p>
              </div>

              <p
                v-if="livesLeft <= 0 && isChallengeMode"
                class="rounded-2xl border border-[#DDD6FE] bg-[#F5F3FF] px-3.5 py-2.5 text-xs font-semibold leading-relaxed text-[#5B21B6]"
              >
                Nyawa bonus sudah habis, tetapi sesi tantangan tetap berjalan!
                Kamu tetap bisa menyelesaikan seluruh 10 soal tanpa mengulang
                dari awal.
              </p>

              <p
                v-else-if="livesLeft <= 0"
                class="text-xs font-semibold leading-relaxed text-[#BE123C]"
              >
                Nyawa Anda pada misi ini telah habis. Anda dapat memulihkan
                nyawa dan mengulang observasi simulasi dari awal.
              </p>
            </div>

            <div
              class="flex items-center justify-end gap-3 border-t border-[#EDE3D2] bg-[#FFF9EE] px-6 py-4"
            >
              <button
                v-if="livesLeft > 0 || isChallengeMode"
                type="button"
                class="inline-flex cursor-pointer items-center gap-2 rounded-full border-2 border-[#1E1B2E] bg-[#EAE6FD] px-5 py-2.5 text-xs font-extrabold text-[#1E1B2E] shadow-[2px_2px_0_#7C5CFF] transition-transform hover:-translate-y-0.5 hover:bg-[#FFD43B]"
                @click="emit('retry')"
              >
                <RotateCcw class="h-4 w-4" :stroke-width="2" />
                <span>Coba Kembali</span>
              </button>

              <button
                v-else
                type="button"
                class="inline-flex cursor-pointer items-center gap-2 rounded-full border-2 border-[#1E1B2E] bg-[#FF6B6B] px-5 py-2.5 text-xs font-extrabold text-white shadow-[2px_2px_0_#1E1B2E] transition-transform hover:-translate-y-0.5"
                @click="emit('reset-lives')"
              >
                <RotateCcw class="h-4 w-4" :stroke-width="2" />
                <span>Pulihkan Nyawa &amp; Ulangi Misi</span>
              </button>
            </div>
          </template>
        </Motion>
      </Motion>
    </AnimatePresence>
  </Teleport>
</template>
