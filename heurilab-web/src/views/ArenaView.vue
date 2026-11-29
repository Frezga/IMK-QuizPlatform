<script setup>
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { AnimatePresence, Motion } from 'motion-v'
import {
  ArrowLeft,
  BookOpen,
  Clock,
  Crosshair,
  Flag,
  Heart,
  HelpCircle,
  MousePointerClick,
  RotateCcw,
  X,
} from 'lucide-vue-next'
import { MISSIONS_DATA, getMissionsByTopic } from '@/data/missionsData'
import { useGameSession } from '@/composables/useGameSession'
import EpCartCheckout from '@/components/simulations/error-prevention/EpCartCheckout.vue'
import EpFlightBooking from '@/components/simulations/error-prevention/EpFlightBooking.vue'
import EpCloudDeploy from '@/components/simulations/error-prevention/EpCloudDeploy.vue'
import EpBankTransfer from '@/components/simulations/error-prevention/EpBankTransfer.vue'
import EpEmailComposer from '@/components/simulations/error-prevention/EpEmailComposer.vue'
import RrIconNav from '@/components/simulations/recognition-recall/RrIconNav.vue'
import RrPasswordForm from '@/components/simulations/recognition-recall/RrPasswordForm.vue'
import RrAnalyticsFilter from '@/components/simulations/recognition-recall/RrAnalyticsFilter.vue'
import RrPhotoStudio from '@/components/simulations/recognition-recall/RrPhotoStudio.vue'
import RrWizardCheckout from '@/components/simulations/recognition-recall/RrWizardCheckout.vue'
// H1 — Visibility of System Status
import VsVideoExport from '@/components/simulations/visibility/VsVideoExport.vue'
import VsCloudSync from '@/components/simulations/visibility/VsCloudSync.vue'
// H2 — Match Between System and Real World
import MwCalendar from '@/components/simulations/match-world/MwCalendar.vue'
import MwNetworkSettings from '@/components/simulations/match-world/MwNetworkSettings.vue'
// H3 — User Control and Freedom
import UcTextEditor from '@/components/simulations/user-control/UcTextEditor.vue'
import UcPhotoGallery from '@/components/simulations/user-control/UcPhotoGallery.vue'
// H4 — Consistency and Standards
import CsDashboard from '@/components/simulations/consistency/CsDashboard.vue'
import CsAppSettings from '@/components/simulations/consistency/CsAppSettings.vue'
// H7 — Flexibility and Efficiency of Use
import FeTaskManager from '@/components/simulations/flexibility/FeTaskManager.vue'
import FeReportSearch from '@/components/simulations/flexibility/FeReportSearch.vue'
// H8 — Aesthetic and Minimalist Design
import AmPortfolio from '@/components/simulations/aesthetic/AmPortfolio.vue'
import AmLoginPage from '@/components/simulations/aesthetic/AmLoginPage.vue'
// H9 — Help Users Recognize, Diagnose, and Recover from Errors
import ErLoginAuth from '@/components/simulations/error-recovery/ErLoginAuth.vue'
import ErDeadEnd404 from '@/components/simulations/error-recovery/ErDeadEnd404.vue'
// H10 — Help and Documentation
import HdOnboarding from '@/components/simulations/help-docs/HdOnboarding.vue'
import HdHelpCenter from '@/components/simulations/help-docs/HdHelpCenter.vue'
import TheoryDetailModal from '@/components/common/TheoryDetailModal.vue'
import FeedbackModal from '@/components/common/FeedbackModal.vue'

const route = useRoute()
const router = useRouter()
const { completedHeuristicCodes, totalScore, submitMissionCompletion } = useGameSession()

const activeTopicNumber = ref('01')
const currentMissionIndex = ref(0)
const isFlagMode = ref(false)
const resetTrigger = ref(0)

// State Misi Aktif
const livesLeft = ref(3)
const attempts = ref(0)
const elapsedSeconds = ref(0)
let timerInterval = null

// State Seleksi Elemen & Quick-Tag Popover
const selectedElementId = ref('')
const selectedElementLabel = ref('')
const selectedReasonId = ref('')
const popoverVisible = ref(false)

// Blueprint Mode 1 State untuk Misi 3-10
const blueprintActionTriggered = ref(false)

// Modal State
const theoryModalOpen = ref(false)
const feedbackOpen = ref(false)
const feedbackData = ref({
  isCorrect: false,
  pointsAwarded: 0,
  alreadyCompletedBefore: false,
  hintMessage: '',
})

const simulationComponents = {
  EpCartCheckout,
  EpFlightBooking,
  EpCloudDeploy,
  EpBankTransfer,
  EpEmailComposer,
  RrIconNav,
  RrPasswordForm,
  RrAnalyticsFilter,
  RrPhotoStudio,
  RrWizardCheckout,
  VsVideoExport,
  VsCloudSync,
  MwCalendar,
  MwNetworkSettings,
  UcTextEditor,
  UcPhotoGallery,
  CsDashboard,
  CsAppSettings,
  FeTaskManager,
  FeReportSearch,
  AmPortfolio,
  AmLoginPage,
  ErLoginAuth,
  ErDeadEnd404,
  HdOnboarding,
  HdHelpCenter,
}

const topicMissions = computed(() => getMissionsByTopic(activeTopicNumber.value))
const activeMission = computed(() => topicMissions.value[currentMissionIndex.value] || topicMissions.value[0] || MISSIONS_DATA[0])
const activeSimComponent = computed(() => simulationComponents[activeMission.value.componentKey] || null)
const hasNextMission = computed(() => currentMissionIndex.value < topicMissions.value.length - 1)

const formattedTime = computed(() => {
  const mins = Math.floor(elapsedSeconds.value / 60)
  const secs = elapsedSeconds.value % 60
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
})

const canConfirmViolation = computed(() => {
  return isFlagMode.value && Boolean(selectedElementId.value) && Boolean(selectedReasonId.value)
})

const currentStageStep = computed(() => {
  if (!isFlagMode.value) return 1
  if (!selectedElementId.value || !selectedReasonId.value) return 2
  return 3
})

function startTimer() {
  stopTimer()
  timerInterval = setInterval(() => {
    elapsedSeconds.value += 1
  }, 1000)
}

function stopTimer() {
  if (timerInterval) {
    clearInterval(timerInterval)
    timerInterval = null
  }
}

function resetMissionWorkspace({ keepTimer = false } = {}) {
  isFlagMode.value = false
  selectedElementId.value = ''
  selectedElementLabel.value = ''
  selectedReasonId.value = ''
  popoverVisible.value = false
  blueprintActionTriggered.value = false
  resetTrigger.value += 1
  if (!keepTimer) {
    livesLeft.value = 3
    attempts.value = 0
    elapsedSeconds.value = 0
    startTimer()
  }
}

function selectMissionByQuery() {
  const missionQuery = route.query.mission
  const topicQuery = route.query.topic

  if (typeof missionQuery === 'string' && missionQuery) {
    const matched = MISSIONS_DATA.find((m) => m.missionCode === missionQuery)
    if (matched) {
      activeTopicNumber.value = matched.heuristicNumber
      const scoped = getMissionsByTopic(matched.heuristicNumber)
      const localIdx = scoped.findIndex((m) => m.missionCode === missionQuery)
      currentMissionIndex.value = localIdx !== -1 ? localIdx : 0
      return
    }
  }

  if (typeof topicQuery === 'string' && topicQuery) {
    const padded = topicQuery.padStart(2, '0')
    if (getMissionsByTopic(padded).length > 0) {
      activeTopicNumber.value = padded
      currentMissionIndex.value = 0
      return
    }
  }

  activeTopicNumber.value = MISSIONS_DATA[0]?.heuristicNumber || '01'
  currentMissionIndex.value = 0
}

watch(
  () => [route.query.mission, route.query.topic],
  () => {
    selectMissionByQuery()
    resetMissionWorkspace()
  }
)

onMounted(() => {
  selectMissionByQuery()
  resetMissionWorkspace()
})

onUnmounted(() => {
  stopTimer()
})

function switchMode(flagMode) {
  isFlagMode.value = flagMode
  if (!flagMode) {
    selectedElementId.value = ''
    selectedElementLabel.value = ''
    selectedReasonId.value = ''
    popoverVisible.value = false
  }
}

function handleElementFlagged({ elementId, elementLabel }) {
  if (!isFlagMode.value) return
  selectedElementId.value = elementId
  selectedElementLabel.value = elementLabel
  selectedReasonId.value = ''
  popoverVisible.value = true
}

function handleBlueprintElementClick(el) {
  if (!isFlagMode.value) return
  handleElementFlagged({
    elementId: el.id,
    elementLabel: el.label,
  })
}

function blueprintRingClass(elementId) {
  if (!isFlagMode.value) return ''
  if (selectedElementId.value === elementId) {
    return 'ring-2 ring-[#526B58] ring-offset-2 border-[#526B58] bg-[#EDF3EE]/60 cursor-pointer'
  }
  return 'hover:ring-2 hover:ring-[#A3A58A] hover:ring-offset-1 cursor-crosshair'
}

function clearSelectionPopover() {
  popoverVisible.value = false
}

async function handleConfirmViolation() {
  if (!canConfirmViolation.value) return
  popoverVisible.value = false

  attempts.value += 1
  const mission = activeMission.value
  const isElementCorrect = selectedElementId.value === mission.correctElementId
  const isReasonCorrect = selectedReasonId.value === mission.correctReasonId
  const isCorrect = isElementCorrect && isReasonCorrect

  if (isCorrect) {
    stopTimer()
    const result = await submitMissionCompletion({
      heuristicCode: mission.missionCode,
      isCorrect: true,
      attempts: attempts.value,
      timeSpentSeconds: elapsedSeconds.value,
    })

    feedbackData.value = {
      isCorrect: true,
      pointsAwarded: result.pointsEarned,
      alreadyCompletedBefore: result.alreadyCompleted,
      hintMessage: '',
    }
    feedbackOpen.value = true
  } else {
    livesLeft.value = Math.max(0, livesLeft.value - 1)
    await submitMissionCompletion({
      heuristicCode: mission.missionCode,
      isCorrect: false,
      attempts: attempts.value,
      timeSpentSeconds: elapsedSeconds.value,
    })

    const hintMessage = !isElementCorrect
      ? mission.wrongElementHint
      : mission.wrongReasonHint

    feedbackData.value = {
      isCorrect: false,
      pointsAwarded: 0,
      alreadyCompletedBefore: false,
      hintMessage,
    }
    feedbackOpen.value = true
  }
}

function handleRetryAfterWrong() {
  feedbackOpen.value = false
  selectedReasonId.value = ''
}

function handleResetLivesAndRetry() {
  feedbackOpen.value = false
  resetMissionWorkspace()
}

function handleNextMission() {
  feedbackOpen.value = false
  if (hasNextMission.value) {
    const nextMission = topicMissions.value[currentMissionIndex.value + 1]
    currentMissionIndex.value += 1
    router.replace({ path: '/arena', query: { mission: nextMission.missionCode } })
    resetMissionWorkspace()
  } else {
    router.push('/materi')
  }
}

function handleMissionSelectChange(event) {
  const nextIdx = Number(event.target.value)
  if (!Number.isNaN(nextIdx) && topicMissions.value[nextIdx]) {
    currentMissionIndex.value = nextIdx
    router.replace({
      path: '/arena',
      query: { mission: topicMissions.value[nextIdx].missionCode },
    })
    resetMissionWorkspace()
  }
}
</script>

<template>
  <div class="min-h-screen bg-[#F7F7F4] pb-14">
    <!-- HUD Bar Atas -->
    <header class="sticky top-0 z-30 border-b border-[#E5E5E0] bg-[#FFFFFF]">
      <div class="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <div class="flex flex-wrap items-center gap-2.5 sm:gap-3">
          <RouterLink
            to="/materi"
            class="inline-flex items-center gap-1.5 rounded-md border border-[#E5E5E0] bg-[#FFFFFF] px-3 py-1.5 text-xs font-medium text-[#20211F] transition-colors hover:border-[#20211F]"
          >
            <ArrowLeft class="h-3.5 w-3.5" :stroke-width="1.75" />
            <span>Materi</span>
          </RouterLink>

          <div class="flex items-center gap-2">
            <span class="rounded bg-[#526B58] px-2.5 py-1 text-xs font-semibold text-white tabular-nums">
              Soal {{ currentMissionIndex + 1 }}/{{ topicMissions.length }}
            </span>

            <select
              :value="currentMissionIndex"
              aria-label="Pilih soal dalam materi ini"
              class="rounded-md border border-[#E5E5E0] bg-[#F7F7F4] px-2.5 py-1 text-xs font-medium text-[#20211F] focus:border-[#526B58] focus:outline-none"
              @change="handleMissionSelectChange"
            >
              <option
                v-for="(m, idx) in topicMissions"
                :key="m.missionCode"
                :value="idx"
              >
                Soal #{{ idx + 1 }}{{ completedHeuristicCodes.includes(m.missionCode) ? ' (Selesai)' : '' }}
              </option>
            </select>
          </div>

          <!-- Penanda Tipe Soal: Interaktif vs Statis -->
          <span
            class="inline-flex items-center rounded-md border px-2.5 py-1 text-xs font-medium"
            :class="
              activeMission.quizType === 'interactive'
                ? 'border-[#526B58]/35 bg-[#EDF3EE] text-[#526B58]'
                : 'border-[#E5E5E0] bg-[#F7F7F4] text-[#777873]'
            "
          >
            {{ activeMission.quizType === 'interactive' ? 'Simulasi Interaktif' : 'Studi Kasus Statis' }}
          </span>

          <!-- Lencana Kategori Misteri (TIDAK membocorkan nama heuristik) -->
          <span class="inline-flex items-center gap-1.5 rounded-md border border-[#E5E5E0] bg-[#EAE6DA]/70 px-2.5 py-1 text-xs font-medium text-[#20211F]">
            <HelpCircle class="h-3.5 w-3.5 text-[#777873]" :stroke-width="1.75" />
            <span>Kategori: ??? (Tebak Prinsip)</span>
          </span>
        </div>

        <div class="flex flex-wrap items-center gap-2.5 sm:gap-3">
          <!-- Skor XP -->
          <span class="hidden rounded-md border border-[#E5E5E0] bg-[#F7F7F4] px-2.5 py-1.5 text-xs font-semibold text-[#526B58] tabular-nums sm:inline-flex">
            {{ totalScore }} XP
          </span>

          <!-- Indikator Nyawa (3 Ikon Hati) -->
          <div
            class="flex items-center gap-1 rounded-md border border-[#E5E5E0] bg-[#F7F7F4] px-2.5 py-1.5"
            aria-label="Sisa nyawa"
          >
            <Heart
              v-for="n in 3"
              :key="n"
              class="h-3.5 w-3.5 transition-colors"
              :class="n <= livesLeft ? 'fill-[#B93829] text-[#B93829]' : 'text-[#E5E5E0]'"
              :stroke-width="1.75"
            />
          </div>

          <!-- Timer Berjalan -->
          <div class="flex items-center gap-1.5 rounded-md border border-[#E5E5E0] bg-[#F7F7F4] px-2.5 py-1.5 text-xs font-medium text-[#20211F] tabular-nums">
            <Clock class="h-3.5 w-3.5 text-[#777873]" :stroke-width="1.75" />
            <span>{{ formattedTime }}</span>
          </div>

          <!-- Tombol Lihat Ringkasan Teori (Mode Referensi Netral 01-10) -->
          <button
            type="button"
            class="inline-flex items-center gap-1.5 rounded-md border border-[#E5E5E0] bg-[#FFFFFF] px-3 py-1.5 text-xs font-medium text-[#20211F] transition-colors hover:border-[#526B58] hover:text-[#526B58]"
            @click="theoryModalOpen = true"
          >
            <BookOpen class="h-3.5 w-3.5" :stroke-width="1.75" />
            <span>Ringkasan Teori</span>
          </button>
        </div>
      </div>
    </header>

    <div class="mx-auto mt-6 max-w-5xl space-y-5 px-4 sm:px-6">
      <!-- Kotak Instruksi & Progress Tahapan -->
      <section class="rounded-lg border border-[#E5E5E0] bg-[#FFFFFF] p-5">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <span class="text-[11px] font-semibold uppercase tracking-wider text-[#526B58]">
            MISI ANDA · Kasus #{{ currentMissionIndex + 1 }}: {{ activeMission.title }}
          </span>
          <span
            v-if="completedHeuristicCodes.includes(activeMission.missionCode)"
            class="rounded bg-[#EDF3EE] px-2 py-0.5 text-[11px] font-semibold text-[#526B58]"
          >
            Sudah Diselesaikan
          </span>
        </div>
        <p class="mt-2 text-sm leading-relaxed text-[#20211F]">
          {{ activeMission.instruction }}
        </p>

        <!-- Stepper Tahapan Simulasi -->
        <div class="mt-4 flex flex-wrap items-center gap-4 border-t border-[#E5E5E0] pt-3.5 text-xs">
          <div class="flex items-center gap-1.5">
            <span
              class="flex h-5 w-5 items-center justify-center rounded-full text-[11px] font-bold tabular-nums"
              :class="currentStageStep >= 1 ? 'bg-[#526B58] text-white' : 'bg-[#F7F7F4] text-[#777873]'"
            >
              1
            </span>
            <span :class="currentStageStep === 1 ? 'font-semibold text-[#20211F]' : 'text-[#777873]'">
              Coba Interaksi
            </span>
          </div>
          <span class="text-[#E5E5E0]" aria-hidden="true">—</span>
          <div class="flex items-center gap-1.5">
            <span
              class="flex h-5 w-5 items-center justify-center rounded-full text-[11px] font-bold tabular-nums"
              :class="currentStageStep >= 2 ? 'bg-[#526B58] text-white' : 'bg-[#EAE6DA] text-[#777873]'"
            >
              2
            </span>
            <span :class="currentStageStep === 2 ? 'font-semibold text-[#20211F]' : 'text-[#777873]'">
              Tandai Elemen &amp; Alasan
            </span>
          </div>
          <span class="text-[#E5E5E0]" aria-hidden="true">—</span>
          <div class="flex items-center gap-1.5">
            <span
              class="flex h-5 w-5 items-center justify-center rounded-full text-[11px] font-bold tabular-nums"
              :class="currentStageStep === 3 ? 'bg-[#526B58] text-white' : 'bg-[#EAE6DA] text-[#777873]'"
            >
              3
            </span>
            <span :class="currentStageStep === 3 ? 'font-semibold text-[#20211F]' : 'text-[#777873]'">
              Konfirmasi
            </span>
          </div>
        </div>
      </section>

      <!-- Wadah Simulasi Interaktif (Focal Point) -->
      <section class="overflow-hidden rounded-lg border border-[#E5E5E0] bg-[#FFFFFF]">
        <!-- Header Pengalih Mode 2 Tahap + Reset Simulasi -->
        <div class="flex flex-col gap-3 border-b border-[#E5E5E0] bg-[#F7F7F4] px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <!-- Segmented Control 2 Tahap -->
          <div
            class="inline-flex rounded-md border border-[#E5E5E0] bg-[#FFFFFF] p-1"
            role="tablist"
            aria-label="Mode Simulasi"
          >
            <button
              type="button"
              role="tab"
              :aria-selected="!isFlagMode"
              class="inline-flex items-center gap-1.5 rounded px-3 py-1.5 text-xs font-semibold transition-colors"
              :class="
                !isFlagMode
                  ? 'bg-[#20211F] text-white'
                  : 'text-[#777873] hover:text-[#20211F]'
              "
              @click="switchMode(false)"
            >
              <MousePointerClick class="h-3.5 w-3.5" :stroke-width="1.75" />
              <span>1. Mode Coba Interaksi</span>
            </button>

            <button
              type="button"
              role="tab"
              :aria-selected="isFlagMode"
              class="inline-flex items-center gap-1.5 rounded px-3 py-1.5 text-xs font-semibold transition-colors"
              :class="
                isFlagMode
                  ? 'bg-[#526B58] text-white'
                  : 'text-[#777873] hover:text-[#20211F]'
              "
              @click="switchMode(true)"
            >
              <Crosshair class="h-3.5 w-3.5" :stroke-width="1.75" />
              <span>2. Mode Tandai Elemen</span>
            </button>
          </div>

          <button
            type="button"
            class="inline-flex items-center justify-center gap-1.5 rounded-md border border-[#E5E5E0] bg-[#FFFFFF] px-3 py-1.5 text-xs font-medium text-[#20211F] transition-colors hover:border-[#20211F]"
            @click="resetMissionWorkspace({ keepTimer: true })"
          >
            <RotateCcw class="h-3.5 w-3.5" :stroke-width="1.75" />
            <span>Reset Simulasi</span>
          </button>
        </div>

        <!-- Banner Bantuan Mode 2 -->
        <AnimatePresence>
          <Motion
            v-if="isFlagMode"
            as="div"
            :initial="{ opacity: 0, y: -4 }"
            :animate="{ opacity: 1, y: 0 }"
            :exit="{ opacity: 0, y: -4 }"
            :transition="{ duration: 0.16 }"
            class="border-b border-[#526B58]/20 bg-[#526B58] px-4 py-2.5 text-xs font-medium text-white sm:px-6"
          >
            Mode Tandai Aktif: Klik elemen antarmuka yang bermasalah di bawah ini.
          </Motion>
        </AnimatePresence>

        <!-- Area Kanvas Simulasi + Quick-Tag Popover -->
        <div class="relative bg-[#F7F7F4] p-4 sm:p-6">
          <!-- Komponen Simulasi Khusus (EpCartCheckout / RrIconNav) -->
          <component
            :is="activeSimComponent"
            v-if="activeSimComponent"
            :is-flag-mode="isFlagMode"
            :reset-trigger="resetTrigger"
            :selected-element-id="selectedElementId"
            @flag-element="handleElementFlagged"
          />

          <!-- Ringkasan Blueprint Simulasi Statis -->
          <div
            v-else-if="activeMission.blueprint"
            class="rounded-lg border border-[#E5E5E0] bg-[#FFFFFF] p-4 sm:p-6"
          >
            <div class="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E5E0] pb-4">
              <div>
                <h3 class="text-sm font-bold text-[#20211F]">
                  {{ activeMission.blueprint.panelTitle }}
                </h3>
                <p class="mt-0.5 text-xs text-[#777873]">
                  {{ activeMission.blueprint.panelSubtitle }}
                </p>
              </div>
              <button
                type="button"
                class="rounded-md bg-[#20211F] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#3A3B38] disabled:opacity-45"
                :disabled="isFlagMode"
                @click="blueprintActionTriggered = true"
              >
                {{ activeMission.blueprint.actionLabel }}
              </button>
            </div>

            <div
              v-if="blueprintActionTriggered && !isFlagMode"
              class="mt-4 rounded-md border border-[#E5E5E0] bg-[#EAE6DA]/55 px-4 py-3 text-xs leading-relaxed text-[#20211F]"
            >
              <strong>Hasil Uji Interaksi:</strong> {{ activeMission.blueprint.actionFeedback }}
            </div>

            <div class="mt-4 space-y-2.5">
              <button
                v-for="el in activeMission.blueprint.elements"
                :key="el.id"
                type="button"
                class="flex w-full items-center justify-between gap-3 rounded-md border border-[#E5E5E0] bg-[#F7F7F4] px-4 py-3.5 text-left transition-all"
                :class="blueprintRingClass(el.id)"
                @click="handleBlueprintElementClick(el)"
              >
                <span class="text-sm font-medium text-[#20211F]">{{ el.label }}</span>
                <span class="shrink-0 rounded border border-[#E5E5E0] bg-[#FFFFFF] px-2 py-0.5 text-[11px] font-medium text-[#777873]">
                  {{ el.tag }}
                </span>
              </button>
            </div>
          </div>
        </div>

        <!-- Footer CTA Utama -->
        <div class="flex flex-col gap-3 border-t border-[#E5E5E0] bg-[#FFFFFF] px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p class="text-xs text-[#777873]">
            <template v-if="!isFlagMode">
              Tahap 1 aktif: Cobalah berinteraksi dengan komponen simulasi terlebih dahulu.
            </template>
            <template v-else-if="!selectedElementId">
              Tahap 2 aktif: Klik salah satu elemen di dalam simulasi untuk menandainya.
            </template>
            <template v-else-if="!selectedReasonId">
              Elemen <strong>{{ selectedElementLabel }}</strong> ditandai. Klik elemen untuk memilih alasan.
            </template>
            <template v-else>
              Siap dikonfirmasi: Elemen dan alasan pelanggaran sudah dipilih.
            </template>
          </p>

          <div class="flex flex-wrap items-center gap-2">
            <button
              v-if="isFlagMode && selectedElementId && !popoverVisible"
              type="button"
              class="inline-flex items-center justify-center rounded-md border border-[#E5E5E0] bg-[#FFFFFF] px-3.5 py-2.5 text-xs font-semibold text-[#20211F] transition-colors hover:border-[#20211F]"
              @click="popoverVisible = true"
            >
              Pilih Alasan Pelanggaran
            </button>

            <button
              type="button"
              :disabled="!canConfirmViolation"
              class="inline-flex items-center justify-center gap-2 rounded-md bg-[#526B58] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#3F5444] disabled:cursor-not-allowed disabled:bg-[#E5E5E0] disabled:text-[#777873]"
              @click="handleConfirmViolation"
            >
              <Flag class="h-4 w-4" :stroke-width="1.75" />
              <span>Tandai &amp; Konfirmasi Pelanggaran</span>
            </button>
          </div>
        </div>
      </section>
    </div>

    <!-- Modal Pop-Up Pilihan Masalah Elemen (Terpusat agar tidak perlu scroll ke bawah) -->
    <Teleport to="body">
      <AnimatePresence>
        <Motion
          v-if="isFlagMode && popoverVisible && selectedElementId"
          as="div"
          :initial="{ opacity: 0 }"
          :animate="{ opacity: 1 }"
          :exit="{ opacity: 0 }"
          :transition="{ duration: 0.16 }"
          class="fixed inset-0 z-50 flex items-center justify-center bg-[#20211F]/40 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="flag-modal-title"
          @click.self="clearSelectionPopover"
        >
          <Motion
            as="div"
            :initial="{ opacity: 0, scale: 0.98, y: 8 }"
            :animate="{ opacity: 1, scale: 1, y: 0 }"
            :exit="{ opacity: 0, scale: 0.98, y: 6 }"
            :transition="{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }"
            class="flex max-h-[90vh] w-full max-w-lg flex-col overflow-hidden rounded-lg border border-[#E5E5E0] bg-[#FFFFFF] shadow-lg"
          >
            <div class="flex items-start justify-between gap-3 border-b border-[#E5E5E0] px-5 py-4">
              <div>
                <p class="text-[11px] font-semibold uppercase tracking-wider text-[#526B58]">
                  Elemen Ditandai
                </p>
                <h2 id="flag-modal-title" class="mt-0.5 text-sm font-bold text-[#20211F]">
                  {{ selectedElementLabel }}
                </h2>
              </div>
              <button
                type="button"
                class="rounded-md border border-[#E5E5E0] p-1 text-[#777873] transition-colors hover:border-[#20211F] hover:text-[#20211F]"
                aria-label="Tutup pop-up pilihan masalah"
                @click="clearSelectionPopover"
              >
                <X class="h-4 w-4" :stroke-width="1.75" />
              </button>
            </div>

            <div class="overflow-y-auto px-5 py-4">
              <p class="text-xs font-semibold text-[#20211F]">
                Pilih masalah pada elemen ini:
              </p>

              <div class="mt-3 space-y-2.5">
                <label
                  v-for="option in activeMission.reasonOptions"
                  :key="option.id"
                  class="flex cursor-pointer items-start gap-2.5 rounded-md border p-3.5 text-xs leading-relaxed transition-colors"
                  :class="
                    selectedReasonId === option.id
                      ? 'border-[#526B58] bg-[#EDF3EE]/70 font-medium text-[#20211F]'
                      : 'border-[#E5E5E0] bg-[#FFFFFF] text-[#777873] hover:border-[#A3A58A] hover:text-[#20211F]'
                  "
                >
                  <input
                    v-model="selectedReasonId"
                    type="radio"
                    name="violation-reason"
                    :value="option.id"
                    class="mt-0.5 accent-[#526B58]"
                  />
                  <span>{{ option.label }}</span>
                </label>
              </div>
            </div>

            <div class="flex flex-col-reverse gap-2 border-t border-[#E5E5E0] bg-[#F7F7F4] px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="button"
                class="rounded-md border border-[#E5E5E0] bg-[#FFFFFF] px-3.5 py-2 text-xs font-medium text-[#20211F] transition-colors hover:border-[#20211F]"
                @click="clearSelectionPopover"
              >
                Pilih Elemen Lain
              </button>

              <button
                type="button"
                :disabled="!canConfirmViolation"
                class="inline-flex items-center justify-center gap-2 rounded-md bg-[#526B58] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#3F5444] disabled:cursor-not-allowed disabled:bg-[#E5E5E0] disabled:text-[#777873]"
                @click="handleConfirmViolation"
              >
                <Flag class="h-3.5 w-3.5" :stroke-width="1.75" />
                <span>Tandai &amp; Konfirmasi Pelanggaran</span>
              </button>
            </div>
          </Motion>
        </Motion>
      </AnimatePresence>
    </Teleport>

    <!-- Modal Ringkasan Teori Netral (Tidak membocorkan jawaban misi) -->
    <TheoryDetailModal
      :is-open="theoryModalOpen"
      :initial-heuristic-number="null"
      :allow-launch-simulation="false"
      @close="theoryModalOpen = false"
    />

    <!-- Modal Evaluasi Jawaban -->
    <FeedbackModal
      :is-open="feedbackOpen"
      :is-correct="feedbackData.isCorrect"
      :points-awarded="feedbackData.pointsAwarded"
      :already-completed-before="feedbackData.alreadyCompletedBefore"
      :attempts="attempts"
      :lives-left="livesLeft"
      :hint-message="feedbackData.hintMessage"
      :heuristic-number="activeMission.heuristicNumber"
      :heuristic-title="activeMission.heuristicTitle"
      :violated-theory="activeMission.violatedTheory"
      :design-recommendation="activeMission.designRecommendation"
      :has-next-mission="hasNextMission"
      @retry="handleRetryAfterWrong"
      @reset-lives="handleResetLivesAndRetry"
      @go-leaderboard="() => { feedbackOpen = false; router.push('/leaderboard') }"
      @next-mission="handleNextMission"
    />
  </div>
</template>
