<script setup>
import { computed, ref } from 'vue'
import { CheckCircle2, ClipboardCheck, Send } from 'lucide-vue-next'
import { useGameSession } from '@/composables/useGameSession'

const props = defineProps({
  extraData: {
    type: Object,
    default: () => ({}),
  },
})

const emit = defineEmits(['submitted'])
const { submitSurvey } = useGameSession()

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
]

const surveyAnswers = ref({
  q1_ease_ui: null,
  q2_ease_flagging: null,
  q3_utility_learning: null,
  q4_utility_h5_h6: null,
  q5_gamification_motivation: null,
})
const feedbackNote = ref('')
const isSubmitting = ref(false)
const justSubmitted = ref(false)

const answeredCount = computed(() =>
  TAM_QUESTIONS.filter((q) => Number.isInteger(surveyAnswers.value[q.key])).length
)
const isComplete = computed(() => answeredCount.value === TAM_QUESTIONS.length)

async function handleSubmit() {
  if (!isComplete.value || isSubmitting.value) return
  isSubmitting.value = true
  try {
    await submitSurvey({
      ...surveyAnswers.value,
      feedback_note: feedbackNote.value,
      extra_data: props.extraData,
    })
    justSubmitted.value = true
    emit('submitted')
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <div class="rounded-2xl border-2 border-[#1E1B2E] bg-white p-4 shadow-[3px_3px_0_#7C5CFF]">
    <div
      v-if="justSubmitted"
      class="flex items-center gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-bold text-emerald-800"
    >
      <CheckCircle2 class="h-4 w-4 shrink-0 text-emerald-600" />
      <span>Terima kasih! Data evaluasi tercatat.</span>
    </div>

    <template v-else>
      <div class="flex flex-wrap items-center justify-between gap-2">
        <p class="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#1E1B2E]">
          <ClipboardCheck class="h-4 w-4 text-[#7C5CFF]" />
          <span>Kuesioner Evaluasi Singkat (30 Detik)</span>
        </p>
        <span class="rounded-full bg-[#EAE6FD] px-2.5 py-0.5 text-[11px] font-bold text-[#5B3EE8] tabular-nums">
          {{ answeredCount }}/5 terisi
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
          :disabled="!isComplete || isSubmitting"
          class="inline-flex items-center gap-1.5 rounded-full border-2 border-[#1E1B2E] px-4 py-2 text-xs font-extrabold transition-all"
          :class="
            isComplete && !isSubmitting
              ? 'bg-[#FFD43B] text-[#1E1B2E] shadow-[2px_2px_0_#1E1B2E] hover:-translate-y-0.5'
              : 'cursor-not-allowed border-slate-300 bg-slate-100 text-slate-400'
          "
          @click="handleSubmit"
        >
          <Send class="h-3.5 w-3.5" />
          <span>{{ isSubmitting ? 'Menyimpan...' : 'Kirim Evaluasi' }}</span>
        </button>
      </div>
    </template>
  </div>
</template>
