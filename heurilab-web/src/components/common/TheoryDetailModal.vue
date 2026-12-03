<script setup>
import { computed, ref, watch } from 'vue'
import { AnimatePresence, Motion } from 'motion-v'
import { X, CheckCircle2, AlertTriangle, ArrowRight } from 'lucide-vue-next'
import { HEURISTICS_DATA } from '@/data/missionsData'

const props = defineProps({
  isOpen: {
    type: Boolean,
    default: false,
  },
  /**
   * Jika null, modal berjalan dalam mode Referensi Umum (menampilkan daftar 01-10)
   * agar tidak membocorkan heuristik yang sedang diuji pada ArenaView.
   */
  initialHeuristicNumber: {
    type: String,
    default: null,
  },
  allowLaunchSimulation: {
    type: Boolean,
    default: true,
  },
})

const emit = defineEmits(['close', 'start-mission'])

const activeNumber = ref(props.initialHeuristicNumber || '01')

watch(
  () => [props.isOpen, props.initialHeuristicNumber],
  ([open, num]) => {
    if (open) {
      activeNumber.value = num || '01'
    }
  }
)

const activeHeuristic = computed(() => {
  return HEURISTICS_DATA.find((h) => h.number === activeNumber.value) || HEURISTICS_DATA[0]
})

const isReferenceDirectoryMode = computed(() => !props.initialHeuristicNumber)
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
        aria-labelledby="theory-modal-title"
        @click.self="emit('close')"
      >
        <Motion
          as="div"
          :initial="{ opacity: 0, scale: 0.98, y: 8 }"
          :animate="{ opacity: 1, scale: 1, y: 0 }"
          :exit="{ opacity: 0, scale: 0.98, y: 6 }"
          :transition="{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }"
          class="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border-2 border-[#1E1B2E] bg-white shadow-[6px_6px_0_#FFD43B]"
        >
          <!-- Header Modal -->
          <div class="flex items-start justify-between gap-4 border-b border-[#EDE3D2] px-6 py-5">
            <div>
              <div class="flex flex-wrap items-center gap-2">
                <span class="inline-block rounded-full bg-[#FFD43B] px-3 py-0.5 text-xs font-extrabold text-[#1E1B2E] tabular-nums">
                  Prinsip #{{ activeHeuristic.number }}
                </span>
                <span
                  class="inline-block rounded-full px-3 py-0.5 text-xs font-bold"
                  :class="
                    activeHeuristic.quizType === 'interactive'
                      ? 'bg-[#DDF3FF] text-[#0369A1]'
                      : 'bg-[#F5F2EB] text-[#656178]'
                  "
                >
                  {{ activeHeuristic.quizType === 'interactive' ? 'Simulasi Interaktif' : 'Studi Kasus Statis' }}
                </span>
              </div>
              <h2 id="theory-modal-title" class="mt-2 text-xl font-extrabold tracking-tight text-[#1E1B2E]">
                {{ activeHeuristic.title }}
              </h2>
            </div>

            <button
              type="button"
              class="rounded-full border border-[#1E1B2E] p-1.5 text-[#1E1B2E] transition-colors hover:border-[#E11D48] hover:bg-[#FFE5E5] hover:text-[#E11D48]"
              aria-label="Tutup ringkasan teori"
              @click="emit('close')"
            >
              <X class="h-4 w-4" :stroke-width="2" />
            </button>
          </div>

          <!-- Pemilih Daftar 10 Prinsip saat dibuka sebagai Referensi Umum di Arena -->
          <div
            v-if="isReferenceDirectoryMode"
            class="border-b border-[#EDE3D2] bg-[#FFF9EE] px-6 py-3.5"
          >
            <p class="mb-2 text-xs font-bold text-[#656178]">
              Pilih nomor prinsip untuk membaca ringkasan teori (01–10):
            </p>
            <div class="flex flex-wrap gap-1.5">
              <button
                v-for="item in HEURISTICS_DATA"
                :key="item.number"
                type="button"
                class="rounded-full px-3 py-1 text-xs font-extrabold tabular-nums transition-colors"
                :class="
                  activeNumber === item.number
                    ? 'bg-[#7C5CFF] text-white'
                    : 'border border-[#DDD3C0] bg-white text-[#656178] hover:border-[#1E1B2E] hover:text-[#1E1B2E]'
                "
                @click="activeNumber = item.number"
              >
                {{ item.number }}
              </button>
            </div>
          </div>

          <!-- Isi Konten -->
          <div class="space-y-5 overflow-y-auto px-6 py-5">
            <div>
              <p class="text-sm font-bold leading-relaxed text-[#1E1B2E]">
                {{ activeHeuristic.shortSummary }}
              </p>
              <p class="mt-2 text-sm leading-relaxed text-[#656178]">
                {{ activeHeuristic.theoryExplanation }}
              </p>
            </div>

            <div class="rounded-2xl border-2 border-[#EDE3D2] bg-[#FFF9EE] p-4">
              <h3 class="text-xs font-extrabold uppercase tracking-wider text-[#1E1B2E]">
                Indikator Pemeriksaan di Antarmuka
              </h3>
              <ul class="mt-3 space-y-2.5">
                <li
                  v-for="(indicator, idx) in activeHeuristic.uiIndicators"
                  :key="idx"
                  class="flex items-start gap-2.5 text-sm leading-relaxed text-[#1E1B2E]"
                >
                  <span class="mt-0.5 rounded-full bg-[#7C5CFF] px-2 py-0.5 text-[10px] font-extrabold text-white tabular-nums">
                    0{{ idx + 1 }}
                  </span>
                  <span>{{ indicator }}</span>
                </li>
              </ul>
            </div>

            <div class="grid gap-3 sm:grid-cols-2">
              <div class="rounded-2xl border-2 border-[#FECDD3] bg-[#FFF5F5] p-4">
                <div class="flex items-center gap-1.5 text-xs font-extrabold text-[#BE123C]">
                  <AlertTriangle class="h-3.5 w-3.5 shrink-0" :stroke-width="2" />
                  <span>Contoh Pelanggaran UI</span>
                </div>
                <p class="mt-2 text-xs leading-relaxed text-[#656178]">
                  {{ activeHeuristic.badExample }}
                </p>
              </div>

              <div class="rounded-2xl border-2 border-[#A7F3D0] bg-[#ECFDF5] p-4">
                <div class="flex items-center gap-1.5 text-xs font-extrabold text-[#047857]">
                  <CheckCircle2 class="h-3.5 w-3.5 shrink-0" :stroke-width="2" />
                  <span>Penerapan UI yang Tepat</span>
                </div>
                <p class="mt-2 text-xs leading-relaxed text-[#656178]">
                  {{ activeHeuristic.goodExample }}
                </p>
              </div>
            </div>
          </div>

          <!-- Footer -->
          <div class="flex flex-wrap items-center justify-end gap-2.5 border-t border-[#EDE3D2] bg-[#FFF9EE] px-6 py-4">
            <button
              type="button"
              class="rounded-full border-2 border-[#1E1B2E] bg-white px-4 py-2 text-xs font-bold text-[#1E1B2E] transition-colors hover:bg-[#F5F2EB]"
              @click="emit('close')"
            >
              Tutup
            </button>

            <button
              v-if="allowLaunchSimulation"
              type="button"
              class="inline-flex items-center gap-1.5 rounded-full bg-[#38BDF8] px-5 py-2 text-xs font-extrabold text-[#1E1B2E] shadow-[2px_2px_0_#1E1B2E] transition-transform hover:-translate-y-0.5 hover:bg-[#60CDFF]"
              @click="emit('start-mission', activeHeuristic.missionCode)"
            >
              <span>Coba Simulasi Terkait</span>
              <ArrowRight class="h-4 w-4" :stroke-width="2.2" />
            </button>
          </div>
        </Motion>
      </Motion>
    </AnimatePresence>
  </Teleport>
</template>
