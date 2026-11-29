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
        class="fixed inset-0 z-50 flex items-center justify-center bg-[#20211F]/35 p-4"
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
          class="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-lg border border-[#E5E5E0] bg-[#FFFFFF] shadow-sm"
        >
          <!-- Header Modal -->
          <div class="flex items-start justify-between gap-4 border-b border-[#E5E5E0] px-6 py-5">
            <div>
              <div class="flex flex-wrap items-center gap-2">
                <span class="inline-block rounded bg-[#EAE6DA] px-2 py-0.5 text-xs font-semibold text-[#20211F] tabular-nums">
                  Prinsip #{{ activeHeuristic.number }}
                </span>
                <span
                  class="inline-block rounded px-2 py-0.5 text-xs font-medium"
                  :class="
                    activeHeuristic.quizType === 'interactive'
                      ? 'bg-[#EDF3EE] text-[#526B58]'
                      : 'border border-[#E5E5E0] bg-[#F7F7F4] text-[#777873]'
                  "
                >
                  {{ activeHeuristic.quizType === 'interactive' ? 'Simulasi Interaktif' : 'Studi Kasus Statis' }}
                </span>
              </div>
              <h2 id="theory-modal-title" class="mt-2 text-xl font-bold tracking-tight text-[#20211F]">
                {{ activeHeuristic.title }}
              </h2>
            </div>

            <button
              type="button"
              class="rounded-md border border-[#E5E5E0] p-1.5 text-[#777873] transition-colors hover:border-[#20211F] hover:text-[#20211F]"
              aria-label="Tutup ringkasan teori"
              @click="emit('close')"
            >
              <X class="h-4 w-4" :stroke-width="1.75" />
            </button>
          </div>

          <!-- Pemilih Daftar 10 Prinsip saat dibuka sebagai Referensi Umum di Arena -->
          <div
            v-if="isReferenceDirectoryMode"
            class="border-b border-[#E5E5E0] bg-[#F7F7F4] px-6 py-3.5"
          >
            <p class="mb-2 text-xs font-medium text-[#777873]">
              Pilih nomor prinsip untuk membaca ringkasan teori (01–10):
            </p>
            <div class="flex flex-wrap gap-1.5">
              <button
                v-for="item in HEURISTICS_DATA"
                :key="item.number"
                type="button"
                class="rounded px-2.5 py-1 text-xs font-semibold tabular-nums transition-colors"
                :class="
                  activeNumber === item.number
                    ? 'bg-[#526B58] text-white'
                    : 'border border-[#E5E5E0] bg-[#FFFFFF] text-[#777873] hover:border-[#526B58] hover:text-[#20211F]'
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
              <p class="text-sm font-semibold leading-relaxed text-[#20211F]">
                {{ activeHeuristic.shortSummary }}
              </p>
              <p class="mt-2 text-sm leading-relaxed text-[#777873]">
                {{ activeHeuristic.theoryExplanation }}
              </p>
            </div>

            <div class="rounded-md border border-[#E5E5E0] bg-[#F7F7F4] p-4">
              <h3 class="text-xs font-semibold uppercase tracking-wider text-[#20211F]">
                Indikator Pemeriksaan di Antarmuka
              </h3>
              <ul class="mt-3 space-y-2.5">
                <li
                  v-for="(indicator, idx) in activeHeuristic.uiIndicators"
                  :key="idx"
                  class="flex items-start gap-2.5 text-sm leading-relaxed text-[#20211F]"
                >
                  <span class="mt-0.5 text-xs font-semibold text-[#526B58] tabular-nums">
                    0{{ idx + 1 }}
                  </span>
                  <span>{{ indicator }}</span>
                </li>
              </ul>
            </div>

            <div class="grid gap-3 sm:grid-cols-2">
              <div class="rounded-md border border-[#E5E5E0] bg-[#FFFFFF] p-4">
                <div class="flex items-center gap-1.5 text-xs font-semibold text-[#B93829]">
                  <AlertTriangle class="h-3.5 w-3.5 shrink-0" :stroke-width="1.75" />
                  <span>Contoh Pelanggaran UI</span>
                </div>
                <p class="mt-2 text-xs leading-relaxed text-[#777873]">
                  {{ activeHeuristic.badExample }}
                </p>
              </div>

              <div class="rounded-md border border-[#E5E5E0] bg-[#FFFFFF] p-4">
                <div class="flex items-center gap-1.5 text-xs font-semibold text-[#526B58]">
                  <CheckCircle2 class="h-3.5 w-3.5 shrink-0" :stroke-width="1.75" />
                  <span>Penerapan UI yang Tepat</span>
                </div>
                <p class="mt-2 text-xs leading-relaxed text-[#777873]">
                  {{ activeHeuristic.goodExample }}
                </p>
              </div>
            </div>
          </div>

          <!-- Footer -->
          <div class="flex flex-wrap items-center justify-end gap-2.5 border-t border-[#E5E5E0] bg-[#F7F7F4] px-6 py-4">
            <button
              type="button"
              class="rounded-md border border-[#E5E5E0] bg-[#FFFFFF] px-4 py-2 text-sm font-medium text-[#20211F] transition-colors hover:border-[#20211F]"
              @click="emit('close')"
            >
              Tutup
            </button>

            <button
              v-if="allowLaunchSimulation"
              type="button"
              class="inline-flex items-center gap-1.5 rounded-md bg-[#526B58] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#3F5444]"
              @click="emit('start-mission', activeHeuristic.missionCode)"
            >
              <span>Coba Simulasi Terkait</span>
              <ArrowRight class="h-4 w-4" :stroke-width="1.75" />
            </button>
          </div>
        </Motion>
      </Motion>
    </AnimatePresence>
  </Teleport>
</template>
