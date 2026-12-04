<script setup>
import { ref } from 'vue'
import { CheckCircle2, ClipboardCheck, X } from 'lucide-vue-next'
import TamSurveyForm from '@/components/common/TamSurveyForm.vue'
import { useGameSession } from '@/composables/useGameSession'

const { hasSubmittedSurvey, checkUserSurveyStatus } = useGameSession()
const isOpen = ref(false)

async function openSurveyModal() {
  await checkUserSurveyStatus()
  isOpen.value = true
}
</script>

<template>
  <Teleport to="body">
    <!-- Floating CTA di pojok kanan bawah di semua halaman -->
    <button
      type="button"
      class="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full border-2 border-[#1E1B2E] py-2 pl-2.5 pr-4 text-xs font-extrabold shadow-[4px_4px_0_#1E1B2E] transition-transform hover:-translate-y-0.5"
      :class="[
        hasSubmittedSurvey
          ? 'bg-[#D8F8EC] text-[#1E1B2E]'
          : 'bg-[#7C5CFF] text-white survey-float-cta',
      ]"
      aria-label="Buka Form Kuesioner"
      @click="openSurveyModal"
    >
      <span
        v-if="hasSubmittedSurvey"
        class="flex h-7 w-7 items-center justify-center rounded-full border border-[#1E1B2E] bg-white text-[#047857]"
      >
        <CheckCircle2 class="h-4 w-4" :stroke-width="2.3" />
      </span>
      <span
        v-else
        class="relative flex h-7 w-7 items-center justify-center rounded-full border border-[#1E1B2E] bg-[#FFD43B] text-[#1E1B2E] survey-icon-nudge"
      >
        <ClipboardCheck class="h-4 w-4" :stroke-width="2.3" />
        <span class="absolute -right-1 -top-1 flex h-2.5 w-2.5">
          <span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FF5A5F] opacity-75" />
          <span class="relative inline-flex h-2.5 w-2.5 rounded-full border border-[#1E1B2E] bg-[#FF5A5F]" />
        </span>
      </span>
      <span>{{ hasSubmittedSurvey ? 'Survei Terisi' : 'Isi Kuesioner' }}</span>
    </button>

    <!-- Modal Form Kuesioner -->
    <div
      v-if="isOpen"
      class="fixed inset-0 z-50 flex items-center justify-center bg-[#1E1B2E]/55 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="floating-survey-title"
      @click.self="isOpen = false"
    >
      <div class="flex max-h-[90vh] w-full max-w-xl flex-col overflow-hidden rounded-3xl border-2 border-[#1E1B2E] bg-[#FFF9EE] shadow-[7px_7px_0_#FFD43B]">
        <div class="flex items-center justify-between border-b-2 border-[#1E1B2E] bg-[#EAE6FD] px-5 py-4">
          <div>
            <h2 id="floating-survey-title" class="text-base font-extrabold text-[#1E1B2E]">
              Kuesioner Evaluasi HeuriLab
            </h2>
            <p class="text-[11px] font-medium text-[#656178]">
              Bantu kami mengevaluasi pengalaman belajarmu di HeuriLab.
            </p>
          </div>
          <button
            type="button"
            class="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#1E1B2E] bg-white text-[#1E1B2E] hover:bg-[#FFD43B]"
            aria-label="Tutup kuesioner"
            @click="isOpen = false"
          >
            <X class="h-4 w-4" />
          </button>
        </div>

        <div class="overflow-y-auto p-5">
          <div
            v-if="hasSubmittedSurvey"
            class="rounded-2xl border-2 border-emerald-300 bg-emerald-50 p-5 text-center space-y-2"
          >
            <CheckCircle2 class="mx-auto h-8 w-8 text-emerald-600" />
            <p class="text-sm font-extrabold text-emerald-900">
              Kamu sudah mengisi kuesioner evaluasi!
            </p>
            <p class="text-xs text-emerald-700">
              Terima kasih banyak atas partisipasimu dalam pengembangan HeuriLab.
            </p>
          </div>

          <TamSurveyForm
            v-else
            :extra-data="{ source: 'floating_button' }"
          />
        </div>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.survey-float-cta {
  animation: surveyBob 3.2s ease-in-out infinite;
}

.survey-float-cta::before {
  content: '';
  position: absolute;
  inset: -4px;
  border-radius: 9999px;
  border: 2.5px solid rgba(124, 92, 255, 0.7);
  pointer-events: none;
  animation: surveyHalo 2.4s cubic-bezier(0.22, 1, 0.36, 1) infinite;
}

.survey-icon-nudge {
  animation: surveyIconNudge 3.2s ease-in-out infinite;
}

@keyframes surveyBob {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-3px);
  }
}

@keyframes surveyHalo {
  0% {
    transform: scale(0.96);
    opacity: 0.85;
  }
  70% {
    transform: scale(1.14, 1.28);
    opacity: 0;
  }
  100% {
    transform: scale(1.14, 1.28);
    opacity: 0;
  }
}

@keyframes surveyIconNudge {
  0%, 72%, 100% {
    transform: rotate(0deg) scale(1);
  }
  79% {
    transform: rotate(-12deg) scale(1.1);
  }
  86% {
    transform: rotate(10deg) scale(1.1);
  }
  93% {
    transform: rotate(-5deg) scale(1.04);
  }
}
</style>
