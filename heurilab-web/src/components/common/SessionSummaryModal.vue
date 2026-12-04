<script setup>
import { computed, nextTick, onUnmounted, ref, watch } from 'vue'
import gsap from 'gsap'
import confetti from 'canvas-confetti'
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Heart,
  RotateCcw,
  Send,
  Sparkles,
  Target,
  Trophy,
} from 'lucide-vue-next'
import { BADGES_CATALOG } from '@/data/missionsData'
import { BADGE_ICONS } from '@/lib/badgeIcons'
import { prefersReducedMotion } from '@/lib/motionUtils'
import { useSoundEffects } from '@/composables/useSoundEffects'
import { useGameSession } from '@/composables/useGameSession'

const props = defineProps({
  isOpen: { type: Boolean, default: false },
  sessionXp: { type: Number, default: 0 },
  totalDurationSeconds: { type: Number, default: 0 },
  firstTryCount: { type: Number, default: 0 },
  totalQuestions: { type: Number, default: 10 },
  livesLeft: { type: Number, default: 3 },
  unlockedBadgeIds: {
    type: Array,
    default: () => [],
  },
})

const emit = defineEmits(['go-leaderboard', 'play-again'])
const { playVictory } = useSoundEffects()
const { hasSubmittedSurvey, checkUserSurveyStatus, submitSurvey } = useGameSession()

const TAM_QUESTIONS = [
  {
    key: 'q1_ease_ui',
    text: 'Antarmuka simulasi interaktif pada HeuriLab mudah dipahami dan digunakan.',
  },
  {
    key: 'q2_ease_flagging',
    text: 'Fitur Mode Coba Interaksi dan Mode Tandai Elemen membantu menemukan cacat desain dengan jelas.',
  },
  {
    key: 'q3_utility_learning',
    text: 'Mencoba simulasi langsung membuat saya lebih paham 10 Usability Heuristics dibanding hanya membaca teks/slide.',
  },
  {
    key: 'q4_utility_h5_h6',
    text: 'Simulasi kasus Error Prevention dan Recognition vs. Recall membantu memahami dampaknya pada pengguna nyata.',
  },
  {
    key: 'q5_gamification_motivation',
    text: 'Elemen XP, nyawa, badges, dan leaderboard memotivasi saya menyelesaikan seluruh tantangan.',
  },
  {
    key: 'q6_intention_recommend',
    text: 'Saya merekomendasikan HeuriLab sebagai media belajar untuk mata kuliah Interaksi Manusia dan Komputer.',
  },
]

const surveyAnswers = ref({
  q1_ease_ui: null,
  q2_ease_flagging: null,
  q3_utility_learning: null,
  q4_utility_h5_h6: null,
  q5_gamification_motivation: null,
  q6_intention_recommend: null,
})
const feedbackNote = ref('')
const isSubmittingSurvey = ref(false)
const surveyJustSubmitted = ref(false)

const answeredSurveyCount = computed(() =>
  TAM_QUESTIONS.filter((q) => Number.isInteger(surveyAnswers.value[q.key])).length
)
const isSurveyComplete = computed(() => answeredSurveyCount.value === TAM_QUESTIONS.length)

async function handleSubmitSurvey() {
  if (!isSurveyComplete.value || isSubmittingSurvey.value) return
  isSubmittingSurvey.value = true
  try {
    await submitSurvey({
      ...surveyAnswers.value,
      feedback_note: feedbackNote.value,
      extra_data: {
        session_xp: props.sessionXp,
        session_duration_seconds: props.totalDurationSeconds,
        first_try_count: props.firstTryCount,
        lives_left: props.livesLeft,
      },
    })
    surveyJustSubmitted.value = true
  } finally {
    isSubmittingSurvey.value = false
  }
}

const modalCardRef = ref(null)
const displayXp = ref(0)
const displayFirstTry = ref(0)
let gsContext = null

const unlockedBadges = computed(() => {
  return props.unlockedBadgeIds
    .map((id) => BADGES_CATALOG.find((b) => b.id === id))
    .filter(Boolean)
})

const formattedDuration = computed(() => {
  const total = Math.max(0, Math.round(props.totalDurationSeconds || 0))
  const mins = Math.floor(total / 60)
  const secs = total % 60
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
})

function triggerCelebrationConfetti() {
  if (prefersReducedMotion()) return
  try {
    confetti({
      particleCount: 90,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#7C3AED', '#FACC15', '#34D399', '#FB7185'],
    })
  } catch {
    // Abaikan jika environment tidak mendukung canvas
  }
}

function cleanupAnimations() {
  if (gsContext) {
    gsContext.revert()
    gsContext = null
  }
}

watch(
  () => props.isOpen,
  async (open) => {
    cleanupAnimations()
    if (!open) return

    surveyJustSubmitted.value = false
    checkUserSurveyStatus()
    playVictory()
    triggerCelebrationConfetti()

    if (prefersReducedMotion()) {
      displayXp.value = props.sessionXp
      displayFirstTry.value = props.firstTryCount
      return
    }

    displayXp.value = 0
    displayFirstTry.value = 0
    await nextTick()

    if (!modalCardRef.value) return
    gsContext = gsap.context(() => {
      gsap.fromTo(
        modalCardRef.value,
        { opacity: 0, scale: 0.94, y: 14 },
        { opacity: 1, scale: 1, y: 0, duration: 0.38, ease: 'back.out(1.4)' }
      )

      const xpTracker = { val: 0 }
      gsap.to(xpTracker, {
        val: props.sessionXp,
        duration: 0.6,
        ease: 'power2.out',
        onUpdate: () => {
          displayXp.value = Math.round(xpTracker.val)
        },
      })

      const accTracker = { val: 0 }
      gsap.to(accTracker, {
        val: props.firstTryCount,
        duration: 0.5,
        ease: 'power2.out',
        onUpdate: () => {
          displayFirstTry.value = Math.round(accTracker.val)
        },
      })

      const statCards = modalCardRef.value.querySelectorAll('[data-summary-stat]')
      if (statCards.length > 0) {
        gsap.fromTo(
          statCards,
          { opacity: 0, y: 12 },
          {
            opacity: 1,
            y: 0,
            duration: 0.35,
            stagger: 0.06,
            ease: 'power2.out',
          }
        )
      }

      const badgeCards = modalCardRef.value.querySelectorAll('[data-summary-badge]')
      if (badgeCards.length > 0) {
        gsap.fromTo(
          badgeCards,
          { opacity: 0, scale: 0.9, y: 10 },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 0.38,
            delay: 0.16,
            stagger: 0.07,
            ease: 'back.out(1.6)',
          }
        )
      }
    }, modalCardRef)
  }
)

onUnmounted(() => {
  cleanupAnimations()
})
</script>

<template>
  <Teleport to="body">
    <div
      v-if="isOpen"
      class="fixed inset-0 z-50 flex items-center justify-center bg-[#1E1B2E]/55 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="session-summary-title"
    >
      <div
        ref="modalCardRef"
        class="flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border-2 border-[#1E1B2E] bg-white shadow-[7px_7px_0_#FFD43B]"
      >
        <!-- Header Selebrasi -->
        <div class="border-b-2 border-[#1E1B2E] bg-[#EAE6FD] px-6 py-5 text-center">
          <div class="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-[#1E1B2E] bg-[#FFD43B] text-[#1E1B2E] shadow-[3px_3px_0_#1E1B2E]">
            <Trophy class="h-6 w-6" :stroke-width="2.2" />
          </div>
          <p class="mt-3 inline-flex items-center gap-1 rounded-full bg-white px-3 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-[#7C5CFF]">
            <Sparkles class="h-3 w-3" />
            <span>10/10 Heuristik Tuntas</span>
          </p>
          <h2 id="session-summary-title" class="mt-2 text-2xl font-extrabold tracking-tight text-[#1E1B2E]">
            Sesi Tantangan Selesai!
          </h2>
          <p class="mt-1 text-xs font-medium text-[#656178]">
            Seluruh hasil evaluasi 10 prinsip usability telah tercatat ke progresmu.
          </p>
        </div>

        <!-- Isi Ringkasan -->
        <div class="space-y-5 overflow-y-auto px-6 py-5">
          <!-- 4 Kartu Statistik -->
          <div class="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div
              data-summary-stat
              class="rounded-2xl border-2 border-[#1E1B2E] bg-[#FEF3C7] p-3.5 text-center shadow-[3px_3px_0_#1E1B2E]"
            >
              <p class="text-[11px] font-bold text-[#92400E]">XP Diraih</p>
              <p class="mt-1 text-lg font-extrabold text-[#1E1B2E] tabular-nums">
                +{{ displayXp }}
              </p>
            </div>

            <div
              data-summary-stat
              class="rounded-2xl border-2 border-[#1E1B2E] bg-[#D8F8EC] p-3.5 text-center shadow-[3px_3px_0_#1E1B2E]"
            >
              <p class="flex items-center justify-center gap-1 text-[11px] font-bold text-[#047857]">
                <Clock class="h-3 w-3" />
                <span>Total Waktu</span>
              </p>
              <p class="mt-1 text-lg font-extrabold text-[#1E1B2E] tabular-nums">
                {{ formattedDuration }}
              </p>
            </div>

            <div
              data-summary-stat
              class="rounded-2xl border-2 border-[#1E1B2E] bg-[#DDF3FF] p-3.5 text-center shadow-[3px_3px_0_#1E1B2E]"
            >
              <p class="flex items-center justify-center gap-1 text-[11px] font-bold text-[#0369A1]">
                <Target class="h-3 w-3" />
                <span>1x Coba</span>
              </p>
              <p class="mt-1 text-lg font-extrabold text-[#1E1B2E] tabular-nums">
                {{ displayFirstTry }}/{{ totalQuestions }}
              </p>
            </div>

            <div
              data-summary-stat
              class="rounded-2xl border-2 border-[#1E1B2E] bg-[#FFE5E5] p-3.5 text-center shadow-[3px_3px_0_#1E1B2E]"
            >
              <p class="text-[11px] font-bold text-[#BE123C]">Sisa Nyawa</p>
              <div class="mt-2 flex items-center justify-center gap-1">
                <Heart
                  v-for="n in 3"
                  :key="n"
                  class="h-4 w-4"
                  :class="n <= livesLeft ? 'fill-[#FB7185] text-[#FB7185]' : 'text-[#FECDD3]'"
                  :stroke-width="2"
                />
              </div>
            </div>
          </div>

          <!-- Badges Baru Terbuka -->
          <div class="rounded-2xl border-2 border-[#EDE3D2] bg-[#FFF9EE] p-4">
            <div class="flex items-center justify-between gap-2">
              <p class="text-xs font-extrabold uppercase tracking-wider text-[#1E1B2E]">
                Badges Baru Terbuka
              </p>
              <span class="rounded-full bg-[#7C5CFF] px-2.5 py-0.5 text-[11px] font-extrabold text-white tabular-nums">
                {{ unlockedBadges.length }} baru
              </span>
            </div>

            <div
              v-if="unlockedBadges.length > 0"
              class="mt-3 grid gap-2.5 sm:grid-cols-2"
            >
              <div
                v-for="badge in unlockedBadges"
                :key="badge.id"
                data-summary-badge
                class="flex items-start gap-3 rounded-2xl border-2 border-[#1E1B2E] bg-white p-3 shadow-[3px_3px_0_#1E1B2E]"
              >
                <span
                  class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#1E1B2E] text-[#1E1B2E]"
                  :class="badge.colorAccent || 'bg-[#7C5CFF]'"
                >
                  <component
                    :is="BADGE_ICONS[badge.icon] || Award"
                    class="h-4 w-4"
                    :stroke-width="2.2"
                  />
                </span>
                <div class="min-w-0">
                  <p class="text-xs font-extrabold text-[#1E1B2E]">
                    {{ badge.name }}
                  </p>
                  <p class="mt-0.5 text-[11px] font-semibold leading-snug text-[#4A465C]">
                    {{ badge.description }}
                  </p>
                </div>
              </div>
            </div>

            <p v-else class="mt-2.5 text-xs leading-relaxed text-[#656178]">
              Lencana pencapaian dari kriteria sesi ini sudah kamu miliki sebelumnya. Terus pertahankan skor terbaikmu di papan peringkat!
            </p>
          </div>

          <!-- Kuesioner Evaluasi Singkat (TAM 6-item Likert 1-5) -->
          <div
            v-if="!hasSubmittedSurvey || surveyJustSubmitted"
            class="rounded-2xl border-2 border-[#1E1B2E] bg-white p-4 shadow-[3px_3px_0_#7C5CFF]"
          >
            <div v-if="surveyJustSubmitted" class="flex items-center gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-bold text-emerald-800">
              <CheckCircle2 class="h-4 w-4 shrink-0 text-emerald-600" />
              <span>Terima kasih! Data evaluasi tercatat. Kamu siap melihat peringkat di Leaderboard.</span>
            </div>

            <template v-else>
              <div class="flex flex-wrap items-center justify-between gap-2">
                <p class="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#1E1B2E]">
                  <ClipboardCheck class="h-4 w-4 text-[#7C5CFF]" />
                  <span>Kuesioner Evaluasi Singkat (30 Detik)</span>
                </p>
                <span class="rounded-full bg-[#EAE6FD] px-2.5 py-0.5 text-[11px] font-bold text-[#5B3EE8] tabular-nums">
                  {{ answeredSurveyCount }}/6 terisi
                </span>
              </div>
              <p class="mt-1 text-[11px] text-[#656178]">
                Pilih skala <strong>1</strong> (Sangat Tidak Setuju) hingga <strong>5</strong> (Sangat Setuju) untuk membantu evaluasi media belajar HeuriLab.
              </p>

              <div class="mt-3 space-y-2.5">
                <div
                  v-for="(item, idx) in TAM_QUESTIONS"
                  :key="item.key"
                  class="rounded-xl border border-[#EDE3D2] bg-[#FFFDF8] p-3"
                >
                  <p class="text-xs font-semibold leading-snug text-[#1E1B2E]">
                    {{ idx + 1 }}. {{ item.text }}
                  </p>
                  <div class="mt-2 flex items-center justify-between gap-1.5">
                    <span class="hidden text-[10px] font-medium text-[#656178] sm:inline">Sangat Tidak Setuju</span>
                    <div class="flex flex-1 items-center justify-center gap-1.5 sm:flex-none">
                      <button
                        v-for="score in [1, 2, 3, 4, 5]"
                        :key="score"
                        type="button"
                        class="flex h-8 w-8 items-center justify-center rounded-lg border-2 text-xs font-extrabold transition-all"
                        :class="
                          surveyAnswers[item.key] === score
                            ? 'border-[#1E1B2E] bg-[#7C5CFF] text-white shadow-[2px_2px_0_#1E1B2E]'
                            : 'border-[#DDD3C1] bg-white text-[#4A465C] hover:border-[#7C5CFF] hover:bg-[#EAE6FD]/50'
                        "
                        @click="surveyAnswers[item.key] = score"
                      >
                        {{ score }}
                      </button>
                    </div>
                    <span class="hidden text-[10px] font-medium text-[#656178] sm:inline">Sangat Setuju</span>
                  </div>
                </div>
              </div>

              <div class="mt-3">
                <label class="block text-[11px] font-bold text-[#4A465C]">
                  Saran atau kesan singkat (opsional)
                </label>
                <input
                  v-model="feedbackNote"
                  type="text"
                  maxlength="200"
                  placeholder="Tulis kesan atau saran untuk pengembangan HeuriLab..."
                  class="mt-1 w-full rounded-xl border-2 border-[#EDE3D2] bg-[#FFFDF8] px-3 py-2 text-xs text-[#1E1B2E] placeholder:text-[#9A95AB] focus:border-[#7C5CFF] focus:bg-white focus:outline-none"
                />
              </div>

              <div class="mt-3 flex justify-end">
                <button
                  type="button"
                  :disabled="!isSurveyComplete || isSubmittingSurvey"
                  class="inline-flex items-center gap-1.5 rounded-full border-2 border-[#1E1B2E] px-4 py-2 text-xs font-extrabold transition-all"
                  :class="
                    isSurveyComplete && !isSubmittingSurvey
                      ? 'bg-[#FFD43B] text-[#1E1B2E] shadow-[2px_2px_0_#1E1B2E] hover:-translate-y-0.5'
                      : 'cursor-not-allowed bg-slate-100 text-slate-400 border-slate-300'
                  "
                  @click="handleSubmitSurvey"
                >
                  <Send class="h-3.5 w-3.5" />
                  <span>{{ isSubmittingSurvey ? 'Menyimpan...' : 'Kirim Evaluasi' }}</span>
                </button>
              </div>
            </template>
          </div>
        </div>

        <!-- Footer CTA -->
        <div class="flex flex-col-reverse gap-2.5 border-t border-[#EDE3D2] bg-[#FFF9EE] px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="button"
            class="inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#1E1B2E] bg-white px-5 py-2.5 text-xs font-extrabold text-[#1E1B2E] transition-all hover:-translate-y-0.5 hover:bg-[#FFD43B]"
            @click="emit('play-again')"
          >
            <RotateCcw class="h-3.5 w-3.5" :stroke-width="2.2" />
            <span>Main Tantangan Baru</span>
          </button>

          <button
            type="button"
            class="inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#1E1B2E] px-6 py-2.5 text-xs font-extrabold text-[#1E1B2E] shadow-[3px_3px_0_#1E1B2E] transition-transform hover:-translate-y-0.5"
            :class="hasSubmittedSurvey ? 'bg-[#20D49B]' : 'bg-[#D8F8EC]'"
            @click="emit('go-leaderboard')"
          >
            <span>Lihat Peringkat di Leaderboard →</span>
          </button>
        </div>
      </div>
    </div>
  </Teleport>
</template>
