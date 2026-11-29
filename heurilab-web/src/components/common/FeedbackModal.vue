<script setup>
import { AnimatePresence, Motion } from 'motion-v'
import { CheckCircle2, XCircle, Heart, ArrowRight, RotateCcw, BarChart3 } from 'lucide-vue-next'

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
    default: '',
  },
  heuristicNumber: {
    type: String,
    default: '',
  },
  heuristicTitle: {
    type: String,
    default: '',
  },
  violatedTheory: {
    type: String,
    default: '',
  },
  designRecommendation: {
    type: String,
    default: '',
  },
  hasNextMission: {
    type: Boolean,
    default: true,
  },
})

const emit = defineEmits(['retry', 'reset-lives', 'go-leaderboard', 'next-mission'])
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
        class="fixed inset-0 z-50 flex items-center justify-center bg-[#20211F]/35 p-4"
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
          class="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-lg border border-[#E5E5E0] bg-[#FFFFFF] shadow-sm"
        >
          <!-- Kondisi 1: Jawaban Benar -->
          <template v-if="isCorrect">
            <div class="border-b border-[#526B58]/20 bg-[#EDF3EE] px-6 py-4">
              <div class="flex items-center gap-2.5">
                <CheckCircle2 class="h-5 w-5 shrink-0 text-[#526B58]" :stroke-width="2" />
                <h2 id="feedback-modal-title" class="text-lg font-bold text-[#20211F]">
                  {{
                    alreadyCompletedBefore
                      ? 'Jawaban Tepat (Misi Sudah Terselesaikan)'
                      : `Jawaban Tepat · +${pointsAwarded} XP`
                  }}
                </h2>
              </div>
              <p class="mt-1 text-xs text-[#3F5444]">
                Diselesaikan dalam <span class="font-semibold tabular-nums">{{ attempts }}</span> kali percobaan.
              </p>
            </div>

            <div class="space-y-4 px-6 py-5">
              <!-- Bagian 1: Heuristik yang Dilanggar -->
              <div class="rounded-md border border-[#E5E5E0] bg-[#F7F7F4] p-4">
                <p class="text-[11px] font-semibold uppercase tracking-wider text-[#777873]">
                  HEURISTIK YANG DILANGGAR
                </p>
                <h3 class="mt-1 text-base font-bold text-[#20211F]">
                  #{{ heuristicNumber }} · {{ heuristicTitle }}
                </h3>
                <p class="mt-2 text-sm leading-relaxed text-[#20211F]">
                  {{ violatedTheory }}
                </p>
              </div>

              <!-- Bagian 2: Rekomendasi Perbaikan Desain -->
              <div class="rounded-md border border-[#E5E5E0] bg-[#FFFFFF] p-4">
                <p class="text-[11px] font-semibold uppercase tracking-wider text-[#526B58]">
                  REKOMENDASI PERBAIKAN DESAIN
                </p>
                <p class="mt-2 text-sm leading-relaxed text-[#20211F]">
                  {{ designRecommendation }}
                </p>
              </div>
            </div>

            <div class="flex flex-col-reverse gap-2.5 border-t border-[#E5E5E0] bg-[#F7F7F4] px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="button"
                class="inline-flex items-center justify-center gap-2 rounded-md border border-[#E5E5E0] bg-[#FFFFFF] px-4 py-2 text-sm font-medium text-[#20211F] transition-colors hover:border-[#20211F]"
                @click="emit('go-leaderboard')"
              >
                <BarChart3 class="h-4 w-4" :stroke-width="1.75" />
                <span>Lihat Progres</span>
              </button>

              <button
                type="button"
                class="inline-flex items-center justify-center gap-2 rounded-md bg-[#526B58] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#3F5444]"
                @click="emit('next-mission')"
              >
                <span>{{ hasNextMission ? 'Lanjut ke Soal Berikutnya' : 'Selesai & Kembali ke Materi' }}</span>
                <ArrowRight class="h-4 w-4" :stroke-width="1.75" />
              </button>
            </div>
          </template>

          <!-- Kondisi 2: Jawaban Kurang Tepat -->
          <template v-else>
            <div class="border-b border-[#B93829]/20 bg-[#FDF2F0] px-6 py-4">
              <div class="flex items-center justify-between gap-3">
                <div class="flex items-center gap-2.5">
                  <XCircle class="h-5 w-5 shrink-0 text-[#B93829]" :stroke-width="2" />
                  <h2 id="feedback-modal-title" class="text-lg font-bold text-[#20211F]">
                    Evaluasi Belum Tepat
                  </h2>
                </div>
                <div class="flex items-center gap-1" aria-label="Sisa nyawa">
                  <Heart
                    v-for="n in 3"
                    :key="n"
                    class="h-4 w-4"
                    :class="n <= livesLeft ? 'fill-[#B93829] text-[#B93829]' : 'text-[#E5E5E0]'"
                    :stroke-width="1.75"
                  />
                </div>
              </div>
              <p class="mt-1 text-xs text-[#8B261B] tabular-nums">
                Nyawa berkurang 1 (sisa {{ livesLeft }} dari 3) · Percobaan ke-{{ attempts }}.
              </p>
            </div>

            <div class="space-y-4 px-6 py-5">
              <div class="rounded-md border border-[#E5E5E0] bg-[#F7F7F4] p-4">
                <p class="text-[11px] font-semibold uppercase tracking-wider text-[#777873]">
                  PETUNJUK ANALISIS
                </p>
                <p class="mt-1.5 text-sm leading-relaxed text-[#20211F]">
                  {{ hintMessage }}
                </p>
              </div>

              <p v-if="livesLeft <= 0" class="text-xs leading-relaxed text-[#B93829]">
                Nyawa Anda pada misi ini telah habis. Anda dapat memulihkan nyawa dan mengulang observasi simulasi dari awal.
              </p>
            </div>

            <div class="flex items-center justify-end gap-3 border-t border-[#E5E5E0] bg-[#F7F7F4] px-6 py-4">
              <button
                v-if="livesLeft > 0"
                type="button"
                class="inline-flex items-center gap-2 rounded-md bg-[#20211F] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#3A3B38]"
                @click="emit('retry')"
              >
                <RotateCcw class="h-4 w-4" :stroke-width="1.75" />
                <span>Coba Kembali</span>
              </button>

              <button
                v-else
                type="button"
                class="inline-flex items-center gap-2 rounded-md bg-[#526B58] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#3F5444]"
                @click="emit('reset-lives')"
              >
                <RotateCcw class="h-4 w-4" :stroke-width="1.75" />
                <span>Pulihkan Nyawa &amp; Ulangi Misi</span>
              </button>
            </div>
          </template>
        </Motion>
      </Motion>
    </AnimatePresence>
  </Teleport>
</template>
