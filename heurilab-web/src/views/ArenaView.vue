<script setup>
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import { AnimatePresence, Motion } from "motion-v";
import gsap from "gsap";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Circle,
  Clock,
  Crosshair,
  Flag,
  Heart,
  HelpCircle,
  Lightbulb,
  Loader2,
  MousePointerClick,
  RotateCcw,
  Sparkles,
  Star,
  Volume2,
  VolumeX,
  X,
} from "lucide-vue-next";
import { MISSIONS_DATA, getMissionsByTopic } from "@/data/missionsData";
import { getMissionReasonOptions } from "@/data/elementReasonOptions";
import { useGameSession } from "@/composables/useGameSession";
import { useSoundEffects } from "@/composables/useSoundEffects";
import { prefersReducedMotion } from "@/lib/motionUtils";
import EpCartCheckout from "@/components/simulations/error-prevention/EpCartCheckout.vue";
import EpFlightBooking from "@/components/simulations/error-prevention/EpFlightBooking.vue";
import EpCloudDeploy from "@/components/simulations/error-prevention/EpCloudDeploy.vue";
import EpBankTransfer from "@/components/simulations/error-prevention/EpBankTransfer.vue";
import EpWorkspaceDelete from "@/components/simulations/error-prevention/EpWorkspaceDelete.vue";
import RrIconNav from "@/components/simulations/recognition-recall/RrIconNav.vue";
import RrPasswordForm from "@/components/simulations/recognition-recall/RrPasswordForm.vue";
import RrAnalyticsFilter from "@/components/simulations/recognition-recall/RrAnalyticsFilter.vue";
import RrPhotoStudio from "@/components/simulations/recognition-recall/RrPhotoStudio.vue";
import RrWizardCheckout from "@/components/simulations/recognition-recall/RrWizardCheckout.vue";
// H1 — Visibility of System Status
import VsVideoExport from "@/components/simulations/visibility/VsVideoExport.vue";
import VsCloudSync from "@/components/simulations/visibility/VsCloudSync.vue";
// H2 — Match Between System and Real World
import MwCalendar from "@/components/simulations/match-world/MwCalendar.vue";
import MwOrderTracker from "@/components/simulations/match-world/MwOrderTracker.vue";
// H3 — User Control and Freedom
import UcTextEditor from "@/components/simulations/user-control/UcTextEditor.vue";
import UcPhotoGallery from "@/components/simulations/user-control/UcPhotoGallery.vue";
// H4 — Consistency and Standards
import CsDashboard from "@/components/simulations/consistency/CsDashboard.vue";
import CsAppSettings from "@/components/simulations/consistency/CsAppSettings.vue";
// H7 — Flexibility and Efficiency of Use
import FeDeliveryCheckout from "@/components/simulations/flexibility/FeDeliveryCheckout.vue";
import FeReportSearch from "@/components/simulations/flexibility/FeReportSearch.vue";
// H8 — Aesthetic and Minimalist Design
import AmPortfolio from "@/components/simulations/aesthetic/AmPortfolio.vue";
import AmLoginPage from "@/components/simulations/aesthetic/AmLoginPage.vue";
// H9 — Help Users Recognize, Diagnose, and Recover from Errors
import ErLoginAuth from "@/components/simulations/error-recovery/ErLoginAuth.vue";
import ErDeadEnd404 from "@/components/simulations/error-recovery/ErDeadEnd404.vue";
// H10 — Help and Documentation
import HdOnboarding from "@/components/simulations/help-docs/HdOnboarding.vue";
import HdHelpCenter from "@/components/simulations/help-docs/HdHelpCenter.vue";
import TheoryDetailModal from "@/components/common/TheoryDetailModal.vue";
import FeedbackModal from "@/components/common/FeedbackModal.vue";
import SessionSummaryModal from "@/components/common/SessionSummaryModal.vue";

const route = useRoute();
const router = useRouter();
const {
  completedHeuristicCodes,
  totalScore,
  submitMissionCompletion,
  challengeQueue,
  currentChallengeIndex,
  sessionLives,
  sessionXp,
  sessionStartTime,
  sessionFirstTryCount,
  newlyUnlockedBadges,
  startChallengeSession,
  deductSessionLife,
  advanceChallengeIndex,
  finalizeChallengeSession,
} = useGameSession();
const {
  isMuted,
  toggleMute,
  playClick,
  playCorrect,
  playWrong,
  playCountdownTick,
  playCountdownGo,
} = useSoundEffects();

const activeTopicNumber = ref("01");
const currentMissionIndex = ref(0);
const isFlagMode = ref(false);
const resetTrigger = ref(0);

// State Misi Aktif (Mode Latihan memakai livesLeft lokal, Mode Tantangan memakai sessionLives global)
const livesLeft = ref(3);
const attempts = ref(0);
const elapsedSeconds = ref(0);
let timerInterval = null;
let wrongFeedbackDelayTimer = null;

// State Seleksi Elemen & Quick-Tag Popover
const selectedElementId = ref("");
const selectedElementLabel = ref("");
const selectedReasonId = ref("");
const popoverVisible = ref(false);

// Blueprint Mode 1 State untuk Misi 3-10
const blueprintActionTriggered = ref(false);

// Modal State
const theoryModalOpen = ref(false);
const feedbackOpen = ref(false);
const isSubmittingViolation = ref(false);
const isCountdownOpen = ref(false);
const countdownStep = ref(3);
let countdownTimer = null;
const summaryModalOpen = ref(false);
const summaryDurationSeconds = ref(0);
const feedbackData = ref({
  isCorrect: false,
  pointsAwarded: 0,
  alreadyCompletedBefore: false,
  hintMessage: "",
});

// Animasi Game & Micro-Interactions (GSAP)
const displayedXp = ref(totalScore.value);
const xpPillRef = ref(null);
const floatingXpText = ref("");
const floatingXpRef = ref(null);
const confirmFloatingXpText = ref("");
const confirmFloatingXpRef = ref(null);
const livesPillRef = ref(null);
const confirmBoxRef = ref(null);
const heartRefs = ref([]);
const modeBarRef = ref(null);
const showFloatingModeBar = ref(false);
let modeBarObserver = null;
let xpCountTween = null;

function setHeartRef(el, idx) {
  if (el) {
    heartRefs.value[idx] = el;
  }
}

const simulationComponents = {
  EpCartCheckout,
  EpFlightBooking,
  EpCloudDeploy,
  EpBankTransfer,
  EpWorkspaceDelete,
  RrIconNav,
  RrPasswordForm,
  RrAnalyticsFilter,
  RrPhotoStudio,
  RrWizardCheckout,
  VsVideoExport,
  VsCloudSync,
  MwCalendar,
  MwOrderTracker,
  UcTextEditor,
  UcPhotoGallery,
  CsDashboard,
  CsAppSettings,
  FeDeliveryCheckout,
  FeReportSearch,
  AmPortfolio,
  AmLoginPage,
  ErLoginAuth,
  ErDeadEnd404,
  HdOnboarding,
  HdHelpCenter,
};

const isChallengeMode = computed(() => route.query.mode === "challenge");
const topicMissions = computed(() =>
  getMissionsByTopic(activeTopicNumber.value),
);
const activeMission = computed(() => {
  if (isChallengeMode.value) {
    const currentCode = challengeQueue.value[currentChallengeIndex.value];
    return (
      MISSIONS_DATA.find((m) => m.missionCode === currentCode) ||
      MISSIONS_DATA[0]
    );
  }
  return (
    topicMissions.value[currentMissionIndex.value] ||
    topicMissions.value[0] ||
    MISSIONS_DATA[0]
  );
});
const activeSimComponent = computed(
  () => simulationComponents[activeMission.value.componentKey] || null,
);
const activeReasonOptions = computed(() =>
  getMissionReasonOptions(activeMission.value, selectedElementId.value),
);
const activeLives = computed(() =>
  isChallengeMode.value ? sessionLives.value : livesLeft.value,
);
const displayedQuestionIndex = computed(() =>
  isChallengeMode.value
    ? currentChallengeIndex.value + 1
    : currentMissionIndex.value + 1,
);
const displayedQuestionTotal = computed(() =>
  isChallengeMode.value
    ? Math.max(1, challengeQueue.value.length)
    : topicMissions.value.length,
);
const hasNextMission = computed(() =>
  isChallengeMode.value
    ? currentChallengeIndex.value < challengeQueue.value.length - 1
    : currentMissionIndex.value < topicMissions.value.length - 1,
);
const isLastChallengeQuestion = computed(
  () =>
    isChallengeMode.value &&
    challengeQueue.value.length > 0 &&
    currentChallengeIndex.value >= challengeQueue.value.length - 1,
);

// Animasi Count-Up XP & Scale Pop pada HUD atas
watch(totalScore, (newVal, oldVal) => {
  if (xpCountTween) {
    xpCountTween.kill();
    xpCountTween = null;
  }
  if (prefersReducedMotion() || oldVal === undefined) {
    displayedXp.value = newVal;
    return;
  }
  const tracker = { val: displayedXp.value };
  xpCountTween = gsap.to(tracker, {
    val: newVal,
    duration: 0.48,
    ease: "power2.out",
    onUpdate: () => {
      displayedXp.value = Math.round(tracker.val);
    },
  });
  if (newVal > oldVal && xpPillRef.value) {
    gsap.fromTo(
      xpPillRef.value,
      { scale: 1 },
      {
        scale: 1.15,
        duration: 0.18,
        ease: "back.out(2)",
        yoyo: true,
        repeat: 1,
        clearProps: "transform",
      },
    );
  }
});

async function triggerFloatingXp(points) {
  if (!points || points <= 0) return;
  const label = `+${points} XP`;
  floatingXpText.value = label;
  confirmFloatingXpText.value = label;
  await nextTick();

  if (prefersReducedMotion()) {
    setTimeout(() => {
      floatingXpText.value = "";
      confirmFloatingXpText.value = "";
    }, 650);
    return;
  }

  if (floatingXpRef.value) {
    gsap.killTweensOf(floatingXpRef.value);
    gsap.fromTo(
      floatingXpRef.value,
      { opacity: 1, y: 6, scale: 0.85 },
      {
        opacity: 0,
        y: -28,
        scale: 1.06,
        duration: 0.6,
        ease: "power2.out",
        onComplete: () => {
          floatingXpText.value = "";
        },
      },
    );
  }

  if (confirmFloatingXpRef.value) {
    gsap.killTweensOf(confirmFloatingXpRef.value);
    gsap.fromTo(
      confirmFloatingXpRef.value,
      { opacity: 1, y: 0, scale: 0.85 },
      {
        opacity: 0,
        y: -34,
        scale: 1.08,
        duration: 0.6,
        ease: "power2.out",
        onComplete: () => {
          confirmFloatingXpText.value = "";
        },
      },
    );
  }
}

function triggerWrongFeedbackAnimation(prevLivesCount) {
  if (prefersReducedMotion()) return;

  const targets = [livesPillRef.value, confirmBoxRef.value].filter(Boolean);
  if (targets.length > 0) {
    gsap.killTweensOf(targets);
    gsap
      .timeline()
      .to(targets, { x: -7, duration: 0.055, ease: "power1.inOut" })
      .to(targets, { x: 7, duration: 0.055, ease: "power1.inOut" })
      .to(targets, { x: -5, duration: 0.055, ease: "power1.inOut" })
      .to(targets, { x: 5, duration: 0.055, ease: "power1.inOut" })
      .to(targets, { x: -2, duration: 0.045, ease: "power1.inOut" })
      .to(targets, { x: 0, duration: 0.045, clearProps: "transform" });
  }

  const lostIndex = prevLivesCount - 1;
  const lostHeartEl = lostIndex >= 0 ? heartRefs.value[lostIndex] : null;
  if (lostHeartEl) {
    gsap.killTweensOf(lostHeartEl);
    gsap.fromTo(
      lostHeartEl,
      { scale: 1.3 },
      {
        scale: 0.72,
        duration: 0.26,
        ease: "power2.out",
        onComplete: () => {
          gsap.to(lostHeartEl, {
            scale: 1,
            duration: 0.14,
            clearProps: "transform",
          });
        },
      },
    );
  }
}

const formattedTime = computed(() => {
  const mins = Math.floor(elapsedSeconds.value / 60);
  const secs = elapsedSeconds.value % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
});

const canConfirmViolation = computed(() => {
  return (
    isFlagMode.value &&
    Boolean(selectedElementId.value) &&
    Boolean(selectedReasonId.value)
  );
});

const currentStageStep = computed(() => {
  if (!isFlagMode.value) return 1;
  if (!selectedElementId.value || !selectedReasonId.value) return 2;
  return 3;
});

const missionChecklistSteps = computed(() => [
  {
    id: "explore",
    label: "Coba interaksi di simulasi",
    done: isFlagMode.value || Boolean(selectedElementId.value),
  },
  {
    id: "flag-mode",
    label: "Aktifkan Mode Tandai elemen",
    done: isFlagMode.value,
  },
  {
    id: "pick-element",
    label: "Tandai elemen yang bermasalah",
    done: Boolean(selectedElementId.value),
  },
  {
    id: "pick-reason",
    label: "Pilih alasan & konfirmasi",
    done: Boolean(selectedReasonId.value),
  },
]);

function startTimer() {
  stopTimer();
  timerInterval = setInterval(() => {
    elapsedSeconds.value += 1;
  }, 1000);
}

function stopTimer() {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
}

function clearCountdown() {
  if (countdownTimer) {
    clearTimeout(countdownTimer);
    countdownTimer = null;
  }
}

function runChallengeCountdown() {
  clearCountdown();
  stopTimer();
  elapsedSeconds.value = 0;
  isCountdownOpen.value = true;
  countdownStep.value = 3;
  playCountdownTick();

  const advance = (nextVal, delayMs) => {
    countdownTimer = setTimeout(() => {
      countdownStep.value = nextVal;
      if (nextVal === "Mulai!") {
        playCountdownGo();
        countdownTimer = setTimeout(() => {
          isCountdownOpen.value = false;
          sessionStartTime.value = Date.now();
          startTimer();
        }, 600);
      } else {
        playCountdownTick();
        advance(nextVal === 2 ? 1 : "Mulai!", 850);
      }
    }, delayMs);
  };

  advance(2, 850);
}

function resetMissionWorkspace({
  keepTimer = false,
  keepChallengeLives = false,
  deferTimer = false,
} = {}) {
  isFlagMode.value = false;
  selectedElementId.value = "";
  selectedElementLabel.value = "";
  selectedReasonId.value = "";
  popoverVisible.value = false;
  blueprintActionTriggered.value = false;
  resetTrigger.value += 1;
  if (!keepTimer) {
    if (!keepChallengeLives) {
      livesLeft.value = 3;
    }
    attempts.value = 0;
    elapsedSeconds.value = 0;
    if (deferTimer) {
      stopTimer();
    } else {
      startTimer();
    }
  }
}

function initArenaFromRoute() {
  if (isChallengeMode.value) {
    if (challengeQueue.value.length === 0) {
      startChallengeSession();
    }
    const shouldCountdown = currentChallengeIndex.value === 0;
    resetMissionWorkspace({
      keepTimer: false,
      keepChallengeLives: true,
      deferTimer: shouldCountdown,
    });
    if (shouldCountdown) {
      runChallengeCountdown();
    }
    return;
  }

  clearCountdown();
  isCountdownOpen.value = false;
  selectMissionByQuery();
  resetMissionWorkspace();
}

function selectMissionByQuery() {
  const missionQuery = route.query.mission;
  const topicQuery = route.query.topic;

  if (typeof missionQuery === "string" && missionQuery) {
    const matched = MISSIONS_DATA.find((m) => m.missionCode === missionQuery);
    if (matched) {
      activeTopicNumber.value = matched.heuristicNumber;
      const scoped = getMissionsByTopic(matched.heuristicNumber);
      const localIdx = scoped.findIndex((m) => m.missionCode === missionQuery);
      currentMissionIndex.value = localIdx !== -1 ? localIdx : 0;
      return;
    }
  }

  if (typeof topicQuery === "string" && topicQuery) {
    const padded = topicQuery.padStart(2, "0");
    if (getMissionsByTopic(padded).length > 0) {
      activeTopicNumber.value = padded;
      currentMissionIndex.value = 0;
      return;
    }
  }

  activeTopicNumber.value = MISSIONS_DATA[0]?.heuristicNumber || "01";
  currentMissionIndex.value = 0;
}

watch(
  () => [route.query.mode, route.query.mission, route.query.topic],
  () => {
    summaryModalOpen.value = false;
    feedbackOpen.value = false;
    initArenaFromRoute();
  },
);

onMounted(() => {
  displayedXp.value = totalScore.value;
  initArenaFromRoute();

  if (typeof IntersectionObserver !== "undefined" && modeBarRef.value) {
    modeBarObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        showFloatingModeBar.value =
          !entry.isIntersecting && entry.boundingClientRect.top < 80;
      },
      { threshold: 0.85, rootMargin: "-72px 0px 0px 0px" },
    );
    modeBarObserver.observe(modeBarRef.value);
  }
});

onUnmounted(() => {
  stopTimer();
  clearCountdown();
  if (modeBarObserver) {
    modeBarObserver.disconnect();
    modeBarObserver = null;
  }
  if (wrongFeedbackDelayTimer) {
    clearTimeout(wrongFeedbackDelayTimer);
    wrongFeedbackDelayTimer = null;
  }
  if (xpCountTween) {
    xpCountTween.kill();
    xpCountTween = null;
  }
});

function switchMode(flagMode) {
  isFlagMode.value = flagMode;
  if (!flagMode) {
    selectedElementId.value = "";
    selectedElementLabel.value = "";
    selectedReasonId.value = "";
    popoverVisible.value = false;
  }
}

function handleElementFlagged({ elementId, elementLabel }) {
  if (!isFlagMode.value) return;
  playClick();
  selectedElementId.value = elementId;
  selectedElementLabel.value = elementLabel;
  selectedReasonId.value = "";
  popoverVisible.value = true;
}

function handleBlueprintElementClick(el) {
  if (!isFlagMode.value) return;
  handleElementFlagged({
    elementId: el.id,
    elementLabel: el.label,
  });
}

function blueprintRingClass(elementId) {
  if (!isFlagMode.value) return "";
  if (selectedElementId.value === elementId) {
    return "ring-2 ring-[#526B58] ring-offset-2 border-[#526B58] bg-[#EDF3EE]/60 cursor-pointer";
  }
  return "hover:ring-2 hover:ring-[#A3A58A] hover:ring-offset-1 cursor-crosshair";
}

function clearSelectionPopover() {
  popoverVisible.value = false;
}

async function handleConfirmViolation() {
  if (!canConfirmViolation.value || isSubmittingViolation.value) return;
  isSubmittingViolation.value = true;

  attempts.value += 1;
  const mission = activeMission.value;
  const mode = isChallengeMode.value ? "challenge" : "practice";

  try {
    const result = await submitMissionCompletion({
      heuristicCode: mission.missionCode,
      selectedElementId: selectedElementId.value,
      selectedReasonId: selectedReasonId.value,
      attempts: attempts.value,
      timeSpentSeconds: elapsedSeconds.value,
      mode,
      livesRemaining: activeLives.value,
    });

    if (result.sessionExpired) {
      popoverVisible.value = false;
      return;
    }

    if (result.offlineError) {
      popoverVisible.value = false;
      feedbackData.value = {
        isCorrect: false,
        pointsAwarded: 0,
        alreadyCompletedBefore: false,
        hintMessage:
          "Tidak dapat memverifikasi jawaban karena koneksi ke server terputus. Pastikan internet aktif dan coba lagi.",
      };
      feedbackOpen.value = true;
      return;
    }

    if (result.isCorrect) {
      stopTimer();
      popoverVisible.value = false;
      playCorrect();

      if (result.pointsEarned > 0) {
        triggerFloatingXp(result.pointsEarned);
      }

      feedbackData.value = {
        isCorrect: true,
        pointsAwarded: result.pointsEarned,
        alreadyCompletedBefore: result.alreadyCompleted,
        hintMessage: "",
      };
      feedbackOpen.value = true;
    } else {
      const prevLives = activeLives.value;
      if (isChallengeMode.value) {
        deductSessionLife();
      } else {
        livesLeft.value = Math.max(0, livesLeft.value - 1);
      }

      popoverVisible.value = false;
      playWrong();
      triggerWrongFeedbackAnimation(prevLives);

      const hintMessage = !result.isElementCorrect
        ? mission.wrongElementHint
        : mission.wrongReasonHint;

      feedbackData.value = {
        isCorrect: false,
        pointsAwarded: 0,
        alreadyCompletedBefore: false,
        hintMessage,
      };

      const openDelay = prefersReducedMotion() ? 0 : 240;
      if (wrongFeedbackDelayTimer) clearTimeout(wrongFeedbackDelayTimer);
      wrongFeedbackDelayTimer = setTimeout(() => {
        feedbackOpen.value = true;
      }, openDelay);
    }
  } finally {
    isSubmittingViolation.value = false;
  }
}

function handleRetryAfterWrong() {
  feedbackOpen.value = false;
  selectedReasonId.value = "";
}

function handleResetLivesAndRetry() {
  feedbackOpen.value = false;
  resetMissionWorkspace();
}

async function handleNextMission() {
  feedbackOpen.value = false;

  if (isChallengeMode.value) {
    if (hasNextMission.value) {
      advanceChallengeIndex();
      resetMissionWorkspace({ keepTimer: false, keepChallengeLives: true });
    } else {
      const summary = await finalizeChallengeSession();
      summaryDurationSeconds.value = summary.totalDurationSeconds;
      summaryModalOpen.value = true;
    }
    return;
  }

  if (hasNextMission.value) {
    const nextMission = topicMissions.value[currentMissionIndex.value + 1];
    currentMissionIndex.value += 1;
    router.replace({
      path: "/arena",
      query: { mode: "practice", mission: nextMission.missionCode },
    });
    resetMissionWorkspace();
  } else {
    router.push("/materi");
  }
}

function handlePlayNewChallenge() {
  summaryModalOpen.value = false;
  startChallengeSession();
  resetMissionWorkspace({
    keepTimer: false,
    keepChallengeLives: true,
    deferTimer: true,
  });
  runChallengeCountdown();
}

function handleSummaryGoLeaderboard() {
  summaryModalOpen.value = false;
  router.push("/leaderboard");
}

function handleMissionSelectChange(event) {
  const nextIdx = Number(event.target.value);
  if (!Number.isNaN(nextIdx) && topicMissions.value[nextIdx]) {
    currentMissionIndex.value = nextIdx;
    router.replace({
      path: "/arena",
      query: {
        mode: "practice",
        mission: topicMissions.value[nextIdx].missionCode,
      },
    });
    resetMissionWorkspace();
  }
}
</script>

<template>
  <div class="min-h-screen bg-[#FFF9EE] pb-14">
    <!-- HUD Bar Atas -->
    <header
      class="sticky top-0 z-30 border-b border-[#EDE3D2] bg-[#FFF9EE]/95 backdrop-blur-sm"
    >
      <div
        class="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2.5 px-4 py-3 sm:px-6 lg:flex-nowrap"
      >
        <div class="flex min-w-0 flex-1 flex-wrap items-center gap-2 lg:flex-nowrap">
          <RouterLink
            :to="isChallengeMode ? '/' : '/materi'"
            class="inline-flex items-center gap-1.5 rounded-full border-2 border-[#1E1B2E] bg-white px-3.5 py-1.5 text-xs font-bold text-[#1E1B2E] transition-transform hover:-translate-y-0.5"
          >
            <ArrowLeft class="h-3.5 w-3.5" :stroke-width="2.2" />
            <span>{{ isChallengeMode ? "Beranda" : "Materi" }}</span>
          </RouterLink>

          <div class="flex items-center gap-1.5">
            <span
              class="rounded-full border-2 border-[#1E1B2E] bg-[#7C5CFF] px-3.5 py-1 text-xs font-extrabold text-white shadow-[2px_2px_0_#1E1B2E] tabular-nums"
            >
              Soal {{ displayedQuestionIndex }}/{{ displayedQuestionTotal }}
            </span>

            <span
              v-if="isChallengeMode"
              class="inline-flex items-center gap-1 rounded-full border-2 border-[#1E1B2E] bg-[#FFD43B] px-3 py-1 text-xs font-extrabold text-[#1E1B2E]"
            >
              <Sparkles class="h-3 w-3" :stroke-width="2.3" />
              <span>Mode Tantangan</span>
            </span>

            <select
              v-else-if="topicMissions.length > 1"
              :value="currentMissionIndex"
              aria-label="Pilih soal dalam materi ini"
              class="rounded-full border-2 border-[#1E1B2E] bg-white px-3 py-1 text-xs font-bold text-[#1E1B2E] focus:outline-none"
              @change="handleMissionSelectChange"
            >
              <option
                v-for="(m, idx) in topicMissions"
                :key="m.missionCode"
                :value="idx"
              >
                Soal #{{ idx + 1
                }}{{
                  completedHeuristicCodes.includes(m.missionCode)
                    ? " (Selesai)"
                    : ""
                }}
              </option>
            </select>
          </div>

          <span
            v-if="!isChallengeMode"
            class="inline-flex items-center rounded-full px-3.5 py-1.5 text-xs font-bold"
            :class="
              activeMission.quizType === 'interactive'
                ? 'bg-[#DDF3FF] text-[#0369A1]'
                : 'bg-[#F0EAE0] text-[#656178]'
            "
          >
            {{
              activeMission.quizType === "interactive"
                ? "Simulasi interaktif"
                : "Studi kasus statis"
            }}
          </span>

          <!-- Lencana Kategori: misteri saat Kuis Tantangan, tampilkan kategori saat dari halaman Materi -->
          <span
            class="hidden min-w-0 flex-1 items-center gap-1 text-xs font-semibold text-[#656178] md:inline-flex"
            :title="
              isChallengeMode
                ? 'Kategori: ??? (Tebak Prinsip)'
                : `Kategori: #${activeMission?.heuristicNumber} ${activeMission?.heuristicTitle}`
            "
          >
            <HelpCircle class="h-3.5 w-3.5 shrink-0" :stroke-width="2" />
            <span v-if="isChallengeMode" class="whitespace-nowrap">Kategori: ??? (Tebak Prinsip)</span>
            <span v-else class="truncate">
              Kategori: #{{ activeMission?.heuristicNumber }} {{ activeMission?.heuristicTitle }}
            </span>
          </span>
        </div>

        <div class="flex shrink-0 flex-wrap items-center gap-2">
          <!-- Skor XP dengan animasi Count-Up & Floating Score -->
          <div class="relative inline-flex items-center">
            <span
              ref="xpPillRef"
              class="inline-flex items-center gap-1 rounded-full border-2 border-[#1E1B2E] bg-[#FFE678] px-3.5 py-1 text-xs font-extrabold text-[#1E1B2E] shadow-[2px_2px_0_#1E1B2E] tabular-nums"
            >
              <Star class="h-3.5 w-3.5 fill-current" />
              <span>{{ displayedXp }} XP</span>
            </span>

            <span
              v-if="floatingXpText"
              ref="floatingXpRef"
              class="pointer-events-none absolute -top-2 left-1/2 z-40 -translate-x-1/2 whitespace-nowrap rounded-full border-2 border-[#1E1B2E] bg-[#20D49B] px-2.5 py-0.5 text-[11px] font-extrabold text-[#1E1B2E] shadow-[2px_2px_0_#1E1B2E]"
            >
              {{ floatingXpText }}
            </span>
          </div>

          <!-- Indikator Nyawa (Soft-Life di Mode Tantangan + Shake GSAP saat salah) -->
          <div
            ref="livesPillRef"
            class="flex items-center gap-1.5 rounded-full border-2 border-[#1E1B2E] px-3 py-1 transition-colors"
            :class="
              isChallengeMode && activeLives === 0
                ? 'bg-[#F3F0FF]'
                : 'bg-[#FFE5E5]'
            "
            aria-label="Sisa nyawa"
          >
            <span class="flex items-center gap-1">
              <span
                v-for="n in 3"
                :key="n"
                :ref="(el) => setHeartRef(el, n - 1)"
                class="inline-flex"
              >
                <Heart
                  class="h-3.5 w-3.5 transition-colors"
                  :class="
                    n <= activeLives
                      ? 'fill-[#FB7185] text-[#FB7185]'
                      : 'text-[#E5B8C0] opacity-55'
                  "
                  :stroke-width="2"
                />
              </span>
            </span>
            <span
              v-if="isChallengeMode && activeLives === 0"
              class="rounded-full bg-[#EAE6FD] px-2 py-0.5 text-[10px] font-extrabold text-[#5B3DF5]"
            >
              Mode Tanpa Bonus
            </span>
          </div>

          <!-- Timer Berjalan -->
          <div
            class="flex items-center gap-1.5 rounded-full bg-[#D8F8EC] px-3.5 py-1.5 text-xs font-extrabold text-[#047857] tabular-nums"
          >
            <Clock class="h-3.5 w-3.5" :stroke-width="2.2" />
            <span>{{ formattedTime }}</span>
          </div>

          <!-- Tombol Mute / Unmute SFX -->
          <button
            type="button"
            :title="isMuted ? 'Aktifkan efek suara' : 'Bisukan efek suara'"
            :aria-label="
              isMuted ? 'Aktifkan efek suara' : 'Bisukan efek suara'
            "
            :aria-pressed="isMuted"
            class="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border-2 border-[#1E1B2E] transition-transform hover:-translate-y-0.5"
            :class="
              isMuted
                ? 'bg-[#F5F2EB] text-[#656178] hover:bg-[#FFE5E5] hover:text-[#E11D48]'
                : 'bg-white text-[#1E1B2E] shadow-[2px_2px_0_#1E1B2E] hover:bg-[#D8F8EC]'
            "
            @click="toggleMute"
          >
            <VolumeX v-if="isMuted" class="h-3.5 w-3.5" :stroke-width="2.2" />
            <Volume2 v-else class="h-3.5 w-3.5" :stroke-width="2.2" />
          </button>

          <!-- Tombol Lihat Ringkasan Teori -->
          <button
            type="button"
            class="inline-flex cursor-pointer items-center gap-1.5 rounded-full border-2 border-[#1E1B2E] bg-[#EAE6FD] px-4 py-1 text-xs font-extrabold text-[#1E1B2E] shadow-[2px_2px_0_#7C5CFF] transition-transform hover:-translate-y-0.5 hover:bg-[#FFD43B]"
            @click="theoryModalOpen = true"
          >
            <BookOpen class="h-3.5 w-3.5" :stroke-width="2" />
            <span>Teori</span>
          </button>
        </div>
      </div>
    </header>

    <!-- Layout 2 Kolom: Kiri (Instruksi + Simulasi), Kanan (Langkah Misi Sticky/Ngelock) -->
    <div
      class="mx-auto mt-6 grid max-w-6xl items-start gap-6 px-4 sm:px-6 lg:grid-cols-12"
    >
      <!-- Kolom Kiri -->
      <div class="space-y-5 lg:col-span-8">
        <!-- Kartu Instruksi & Stepper -->
        <section
          class="rounded-3xl border-2 border-[#1E1B2E] bg-white p-5 shadow-[5px_5px_0_#FFD43B]"
        >
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span
              class="text-[11px] font-extrabold uppercase tracking-wider text-[#7C5CFF]"
            >
              MISI Kamu · KASUS #{{ displayedQuestionIndex }}:
              {{ activeMission.title }}
            </span>
            <span
              v-if="completedHeuristicCodes.includes(activeMission.missionCode)"
              class="rounded-full bg-[#D8F8EC] px-2.5 py-0.5 text-[11px] font-extrabold text-[#047857]"
            >
              Sudah Diselesaikan
            </span>
          </div>

          <p class="mt-2.5 text-sm leading-relaxed text-[#1E1B2E]">
            {{ activeMission.instruction }}
          </p>

          <!-- Stepper Tahapan Simulasi -->
          <div
            class="mt-4 flex flex-wrap items-center gap-3 border-t border-dashed border-[#E2D9C8] pt-3.5 text-xs"
          >
            <div class="flex items-center gap-2">
              <span
                class="flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-extrabold tabular-nums"
                :class="
                  currentStageStep >= 1
                    ? 'bg-[#7C5CFF] text-white'
                    : 'bg-[#DDF3FF] text-[#0369A1]'
                "
              >
                1
              </span>
              <span
                :class="
                  currentStageStep === 1
                    ? 'font-extrabold text-[#1E1B2E]'
                    : 'font-medium text-[#656178]'
                "
              >
                Coba interaksi
              </span>
            </div>

            <span class="text-[#D4CBB8]" aria-hidden="true">----</span>

            <div class="flex items-center gap-2">
              <span
                class="flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-extrabold tabular-nums"
                :class="
                  currentStageStep >= 2
                    ? 'bg-[#7C5CFF] text-white'
                    : 'bg-[#DDF3FF] text-[#0369A1]'
                "
              >
                2
              </span>
              <span
                :class="
                  currentStageStep === 2
                    ? 'font-extrabold text-[#1E1B2E]'
                    : 'font-medium text-[#656178]'
                "
              >
                Tandai elemen &amp; alasan
              </span>
            </div>

            <span class="text-[#D4CBB8]" aria-hidden="true">----</span>

            <div class="flex items-center gap-2">
              <span
                class="flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-extrabold tabular-nums"
                :class="
                  currentStageStep === 3
                    ? 'bg-[#20D49B] text-[#1E1B2E]'
                    : 'bg-[#D8F8EC] text-[#047857]'
                "
              >
                3
              </span>
              <span
                :class="
                  currentStageStep === 3
                    ? 'font-extrabold text-[#1E1B2E]'
                    : 'font-medium text-[#656178]'
                "
              >
                Konfirmasi
              </span>
            </div>
          </div>
        </section>

        <!-- Wadah Simulasi Interaktif -->
        <section
          class="overflow-hidden rounded-3xl border-2 border-[#1E1B2E] bg-white shadow-[5px_5px_0_#FF7BC3]"
        >
          <!-- Header Pengalih Mode 2 Tahap + Reset -->
          <div
            ref="modeBarRef"
            class="flex flex-wrap items-center justify-between gap-3 border-b border-[#EDE3D2] bg-white px-4 py-3.5 sm:px-5"
          >
            <div
              class="flex flex-wrap items-center gap-2"
              role="tablist"
              aria-label="Mode Simulasi"
            >
              <button
                type="button"
                role="tab"
                :aria-selected="!isFlagMode"
                class="inline-flex cursor-pointer items-center gap-1.5 rounded-full border-2 px-4 py-2 text-xs font-extrabold transition-all"
                :class="
                  !isFlagMode
                    ? 'border-[#1E1B2E] bg-[#20D49B] text-[#1E1B2E] shadow-[2px_2px_0_#1E1B2E] hover:-translate-y-0.5 hover:shadow-[3px_3px_0_#1E1B2E]'
                    : 'border-[#E2D9C8] bg-[#FFF9EE] text-[#656178] hover:-translate-y-0.5 hover:border-[#1E1B2E] hover:bg-[#D8F8EC] hover:text-[#1E1B2E] hover:shadow-[2px_2px_0_#20D49B]'
                "
                @click="switchMode(false)"
              >
                <MousePointerClick class="h-3.5 w-3.5" :stroke-width="2" />
                <span>Coba interaksi</span>
              </button>

              <button
                type="button"
                role="tab"
                :aria-selected="isFlagMode"
                class="inline-flex cursor-pointer items-center gap-1.5 rounded-full border-2 px-4 py-2 text-xs font-extrabold transition-all"
                :class="
                  isFlagMode
                    ? 'border-[#1E1B2E] bg-[#7C5CFF] text-white shadow-[2px_2px_0_#1E1B2E] hover:-translate-y-0.5 hover:shadow-[3px_3px_0_#1E1B2E]'
                    : 'border-[#E2D9C8] bg-[#FFF9EE] text-[#656178] hover:-translate-y-0.5 hover:border-[#1E1B2E] hover:bg-[#EAE6FD] hover:text-[#1E1B2E] hover:shadow-[2px_2px_0_#7C5CFF]'
                "
                @click="switchMode(true)"
              >
                <Crosshair class="h-3.5 w-3.5" :stroke-width="2" />
                <span>Tandai elemen</span>
              </button>
            </div>

            <button
              type="button"
              class="inline-flex cursor-pointer items-center gap-1.5 rounded-full border-2 border-[#1E1B2E] bg-white px-3.5 py-1.5 text-xs font-bold text-[#1E1B2E] transition-all hover:-translate-y-0.5 hover:border-[#E11D48] hover:bg-[#FFE5E5] hover:text-[#E11D48]"
              @click="resetMissionWorkspace({ keepTimer: true })"
            >
              <RotateCcw class="h-3.5 w-3.5" :stroke-width="2" />
              <span>Reset</span>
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
              class="bg-[#7C5CFF] px-5 py-2.5 text-xs font-bold text-white"
            >
              Mode Tandai Aktif: Klik elemen antarmuka yang menurutmu bermasalah
              di bawah ini.
            </Motion>
          </AnimatePresence>

          <!-- Area Kanvas Simulasi dengan bingkai gradien pastel lembut -->
          <div
            data-simulation-canvas
            class="bg-gradient-to-br from-[#EFE9FF] via-[#FFF8EE] to-[#FFE9F5] p-4 sm:p-5"
          >
            <component
              :is="activeSimComponent"
              v-if="activeSimComponent"
              :is-flag-mode="isFlagMode"
              :reset-trigger="resetTrigger"
              :selected-element-id="selectedElementId"
              @flag-element="handleElementFlagged"
            />

            <!-- Fallback Blueprint Simulasi Statis (bila ada misi bertipe blueprint) -->
            <div
              v-else-if="activeMission.blueprint"
              class="rounded-2xl border-2 border-[#1E1B2E] bg-white p-4 sm:p-6"
            >
              <div
                class="flex flex-wrap items-center justify-between gap-3 border-b border-[#EDE3D2] pb-4"
              >
                <div>
                  <h3 class="text-sm font-extrabold text-[#1E1B2E]">
                    {{ activeMission.blueprint.panelTitle }}
                  </h3>
                  <p class="mt-0.5 text-xs text-[#656178]">
                    {{ activeMission.blueprint.panelSubtitle }}
                  </p>
                </div>
                <button
                  type="button"
                  class="rounded-full bg-[#1E1B2E] px-4 py-2 text-xs font-bold text-white disabled:opacity-45"
                  :disabled="isFlagMode"
                  @click="blueprintActionTriggered = true"
                >
                  {{ activeMission.blueprint.actionLabel }}
                </button>
              </div>

              <div
                v-if="blueprintActionTriggered && !isFlagMode"
                class="mt-4 rounded-xl border border-[#FDE68A] bg-[#FEF3C7] px-4 py-3 text-xs leading-relaxed text-[#1E1B2E]"
              >
                <strong>Hasil Uji Interaksi:</strong>
                {{ activeMission.blueprint.actionFeedback }}
              </div>

              <div class="mt-4 space-y-2.5">
                <button
                  v-for="el in activeMission.blueprint.elements"
                  :key="el.id"
                  type="button"
                  class="flex w-full items-center justify-between gap-3 rounded-xl border border-[#E5DEC9] bg-[#FFF9EE] px-4 py-3.5 text-left transition-all"
                  :class="blueprintRingClass(el.id)"
                  @click="handleBlueprintElementClick(el)"
                >
                  <span class="text-sm font-semibold text-[#1E1B2E]">{{
                    el.label
                  }}</span>
                  <span
                    class="shrink-0 rounded-full border border-[#E5DEC9] bg-white px-2.5 py-0.5 text-[11px] font-bold text-[#656178]"
                  >
                    {{ el.tag }}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>

      <!-- Kolom Kanan: Card "Langkah misi" Sticky / Ngelock saat halaman di-scroll -->
      <aside class="lg:sticky lg:top-20 lg:col-span-4">
        <div
          class="rounded-3xl border-2 border-[#1E1B2E] bg-white p-5 shadow-[5px_5px_0_#FF7BC3]"
        >
          <h2 class="text-base font-extrabold text-[#1E1B2E]">Langkah misi</h2>

          <!-- Daftar Checklist Tahapan -->
          <ul class="mt-4 space-y-2.5">
            <li
              v-for="step in missionChecklistSteps"
              :key="step.id"
              class="flex items-center gap-2.5 text-xs"
            >
              <CheckCircle2
                v-if="step.done"
                class="h-4 w-4 shrink-0 fill-[#20D49B] text-white"
                :stroke-width="2.2"
              />
              <Circle
                v-else
                class="h-4 w-4 shrink-0 text-[#D4CBB8]"
                :stroke-width="2"
              />
              <span
                :class="
                  step.done
                    ? 'font-bold text-[#1E1B2E]'
                    : 'font-medium text-[#656178]'
                "
              >
                {{ step.label }}
              </span>
            </li>
          </ul>

          <!-- Kotak Panduan Status Aktif (Non-spoiler, tidak mengubah XP) -->
          <div
            class="mt-4 rounded-2xl border border-[#FCD34D] bg-[#FEF3C7]/85 p-3.5 text-xs"
          >
            <p class="flex items-center gap-1.5 font-extrabold text-[#92400E]">
              <Lightbulb class="h-3.5 w-3.5 shrink-0" :stroke-width="2.2" />
              <span>Status tahap</span>
            </p>
            <p class="mt-1 leading-relaxed text-[#78350F]">
              <template v-if="!isFlagMode">
                Eksplorasi komponen di sebelah kiri, lalu klik tab
                <strong>Tandai elemen</strong> untuk memilih komponen
                bermasalah.
              </template>
              <template v-else-if="!selectedElementId">
                Mode Tandai aktif. Klik salah satu elemen pada simulasi di
                sebelah kiri.
              </template>
              <template v-else-if="!selectedReasonId">
                Elemen sudah dipilih. Tentukan alasan masalahnya pada pop-up
                pilihan.
              </template>
              <template v-else>
                Elemen dan alasan siap dikirim untuk evaluasi.
              </template>
            </p>
          </div>

          <!-- Ringkasan Elemen Ditandai -->
          <div class="mt-4">
            <p
              class="text-[11px] font-extrabold uppercase tracking-wider text-[#656178]"
            >
              ELEMEN DITANDAI
            </p>
            <div
              class="mt-1.5 rounded-2xl border border-dashed px-3.5 py-3 text-center text-xs"
              :class="
                selectedElementId
                  ? 'border-[#7C5CFF] bg-[#F5F2FF] font-bold text-[#1E1B2E]'
                  : 'border-[#D9D1C3] bg-[#FAF7F2] text-[#8E89A0]'
              "
            >
              <p v-if="selectedElementId">{{ selectedElementLabel }}</p>
              <p v-else>Belum ada. Beralih ke Mode Tandai.</p>

              <button
                v-if="isFlagMode && selectedElementId && !popoverVisible"
                type="button"
                class="mt-2 inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-[11px] font-bold text-[#7C5CFF] shadow-xs ring-1 ring-[#7C5CFF]/30 hover:bg-[#7C5CFF] hover:text-white"
                @click="popoverVisible = true"
              >
                <span>Pilih Alasan</span>
              </button>
            </div>
          </div>

          <!-- CTA Konfirmasi (ref untuk shake saat salah + floating XP saat benar) -->
          <div ref="confirmBoxRef" class="relative mt-4">
            <span
              v-if="confirmFloatingXpText"
              ref="confirmFloatingXpRef"
              class="pointer-events-none absolute -top-3 left-1/2 z-30 -translate-x-1/2 whitespace-nowrap rounded-full border-2 border-[#1E1B2E] bg-[#20D49B] px-3 py-0.5 text-xs font-extrabold text-[#1E1B2E] shadow-[2px_2px_0_#1E1B2E]"
            >
              {{ confirmFloatingXpText }}
            </span>

            <button
              type="button"
              :disabled="!canConfirmViolation || isSubmittingViolation"
              class="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border-2 px-5 py-3 text-xs font-extrabold transition-all"
              :class="
                canConfirmViolation && !isSubmittingViolation
                  ? 'border-[#1E1B2E] bg-[#FF6B6B] text-white shadow-[3px_3px_0_#1E1B2E] hover:-translate-y-0.5'
                  : 'cursor-not-allowed border-transparent bg-[#F8B4B4] text-white/95'
              "
              @click="handleConfirmViolation"
            >
              <Loader2
                v-if="isSubmittingViolation"
                class="h-3.5 w-3.5 animate-spin"
                :stroke-width="2.4"
              />
              <span>{{
                isSubmittingViolation
                  ? "Mengirim jawaban..."
                  : canConfirmViolation
                    ? "Konfirmasi & Kirim"
                    : "Lanjut ke konfirmasi"
              }}</span>
              <ArrowRight
                v-if="!isSubmittingViolation"
                class="h-3.5 w-3.5"
                :stroke-width="2.2"
              />
            </button>
          </div>
        </div>
      </aside>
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
          class="fixed inset-0 z-50 flex items-center justify-center bg-[#1E1B2E]/45 p-4 backdrop-blur-[1px]"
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
            class="flex max-h-[90vh] w-full max-w-lg flex-col overflow-hidden rounded-3xl border-2 border-[#1E1B2E] bg-white shadow-[6px_6px_0_#7C5CFF]"
          >
            <div
              class="flex items-start justify-between gap-3 border-b border-[#EDE3D2] px-5 py-4"
            >
              <div>
                <p
                  class="text-[11px] font-extrabold uppercase tracking-wider text-[#7C5CFF]"
                >
                  Elemen Ditandai
                </p>
                <h2
                  id="flag-modal-title"
                  class="mt-0.5 text-sm font-extrabold text-[#1E1B2E]"
                >
                  {{ selectedElementLabel }}
                </h2>
              </div>
              <button
                type="button"
                class="rounded-full border border-[#1E1B2E] p-1 text-[#1E1B2E] transition-colors hover:border-[#E11D48] hover:bg-[#FFE5E5] hover:text-[#E11D48]"
                aria-label="Tutup pop-up pilihan masalah"
                @click="clearSelectionPopover"
              >
                <X class="h-4 w-4" :stroke-width="2" />
              </button>
            </div>

            <div class="overflow-y-auto px-5 py-4">
              <p class="text-xs font-extrabold text-[#1E1B2E]">
                Pilih masalah pada elemen ini:
              </p>

              <div class="mt-3 space-y-2.5">
                <label
                  v-for="option in activeReasonOptions"
                  :key="option.id"
                  class="flex cursor-pointer items-start gap-2.5 rounded-2xl border-2 p-3.5 text-xs leading-relaxed transition-all"
                  :class="
                    selectedReasonId === option.id
                      ? 'border-[#1E1B2E] bg-[#F3EFFF] font-bold text-[#1E1B2E] shadow-[2px_2px_0_#7C5CFF]'
                      : 'border-[#E6DEC9] bg-white font-semibold text-[#3D3852] hover:border-[#1E1B2E] hover:text-[#1E1B2E]'
                  "
                >
                  <input
                    v-model="selectedReasonId"
                    type="radio"
                    name="violation-reason"
                    :value="option.id"
                    class="mt-0.5 accent-[#7C5CFF]"
                    @change="playClick"
                  />
                  <span>{{ option.label }}</span>
                </label>
              </div>
            </div>

            <div
              class="flex flex-col-reverse gap-2 border-t border-[#EDE3D2] bg-[#FFF9EE] px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between"
            >
              <button
                type="button"
                class="rounded-full border-2 border-[#1E1B2E] bg-white px-4 py-2 text-xs font-bold text-[#1E1B2E] transition-colors hover:bg-[#F5F2EB]"
                @click="clearSelectionPopover"
              >
                Pilih Elemen Lain
              </button>

              <button
                type="button"
                :disabled="!canConfirmViolation || isSubmittingViolation"
                class="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full px-5 py-2 text-xs font-extrabold transition-all"
                :class="
                  canConfirmViolation && !isSubmittingViolation
                    ? 'bg-[#FF6B6B] text-white shadow-[2px_2px_0_#1E1B2E] hover:-translate-y-0.5'
                    : 'cursor-not-allowed bg-[#E5E0D5] text-[#8E89A0]'
                "
                @click="handleConfirmViolation"
              >
                <Loader2
                  v-if="isSubmittingViolation"
                  class="h-3.5 w-3.5 animate-spin"
                  :stroke-width="2.4"
                />
                <Flag v-else class="h-3.5 w-3.5" :stroke-width="2" />
                <span>{{
                  isSubmittingViolation
                    ? "Mengirim jawaban..."
                    : "Tandai & Konfirmasi Pelanggaran"
                }}</span>
              </button>
            </div>
          </Motion>
        </Motion>
      </AnimatePresence>
    </Teleport>

    <!-- Modal Ringkasan Teori: direktori netral saat Kuis Tantangan, langsung scope kategori saat dari Materi -->
    <TheoryDetailModal
      :is-open="theoryModalOpen"
      :initial-heuristic-number="
        isChallengeMode ? null : activeMission?.heuristicNumber || null
      "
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
      :lives-left="activeLives"
      :hint-message="feedbackData.hintMessage"
      :heuristic-number="activeMission.heuristicNumber"
      :heuristic-title="activeMission.heuristicTitle"
      :violated-theory="activeMission.violatedTheory"
      :design-recommendation="activeMission.designRecommendation"
      :has-next-mission="hasNextMission"
      :is-challenge-mode="isChallengeMode"
      :is-last-challenge-question="isLastChallengeQuestion"
      @retry="handleRetryAfterWrong"
      @reset-lives="handleResetLivesAndRetry"
      @go-leaderboard="
        () => {
          feedbackOpen = false;
          router.push('/leaderboard');
        }
      "
      @next-mission="handleNextMission"
    />

    <!-- Modal Ringkasan Akhir Sesi Tantangan (10/10 Selesai) -->
    <SessionSummaryModal
      :is-open="summaryModalOpen"
      :session-xp="sessionXp"
      :total-duration-seconds="summaryDurationSeconds"
      :first-try-count="sessionFirstTryCount"
      :total-questions="challengeQueue.length || 10"
      :lives-left="sessionLives"
      :unlocked-badge-ids="newlyUnlockedBadges"
      @go-leaderboard="handleSummaryGoLeaderboard"
      @play-again="handlePlayNewChallenge"
    />

    <!-- Floating Pengalih Mode saat bar atas ter-scroll keluar layar -->
    <Teleport to="body">
      <AnimatePresence>
        <Motion
          v-if="
            showFloatingModeBar &&
            !feedbackOpen &&
            !summaryModalOpen &&
            !theoryModalOpen &&
            !(isFlagMode && popoverVisible)
          "
          as="div"
          :initial="{ opacity: 0, y: 16 }"
          :animate="{ opacity: 1, y: 0 }"
          :exit="{ opacity: 0, y: 16 }"
          :transition="{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }"
          class="fixed bottom-5 left-1/2 z-40 -translate-x-1/2"
        >
          <div
            class="flex items-center gap-1.5 rounded-full border-2 border-[#1E1B2E] bg-white/95 p-1.5 shadow-[4px_4px_0_#1E1B2E] backdrop-blur-sm"
            role="tablist"
            aria-label="Mode Simulasi Mengambang"
          >
            <button
              type="button"
              role="tab"
              :aria-selected="!isFlagMode"
              class="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border-2 px-3.5 py-1.5 text-xs font-extrabold transition-all"
              :class="
                !isFlagMode
                  ? 'border-[#1E1B2E] bg-[#20D49B] text-[#1E1B2E] shadow-[2px_2px_0_#1E1B2E]'
                  : 'border-transparent bg-transparent text-[#656178] hover:bg-[#D8F8EC] hover:text-[#1E1B2E]'
              "
              @click="switchMode(false)"
            >
              <MousePointerClick class="h-3.5 w-3.5" :stroke-width="2" />
              <span>Coba interaksi</span>
            </button>

            <button
              type="button"
              role="tab"
              :aria-selected="isFlagMode"
              class="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border-2 px-3.5 py-1.5 text-xs font-extrabold transition-all"
              :class="
                isFlagMode
                  ? 'border-[#1E1B2E] bg-[#7C5CFF] text-white shadow-[2px_2px_0_#1E1B2E]'
                  : 'border-transparent bg-transparent text-[#656178] hover:bg-[#EAE6FD] hover:text-[#1E1B2E]'
              "
              @click="switchMode(true)"
            >
              <Crosshair class="h-3.5 w-3.5" :stroke-width="2" />
              <span>Tandai elemen</span>
            </button>

            <span class="mx-0.5 h-5 w-px bg-[#E2D9C8]" aria-hidden="true" />

            <button
              type="button"
              class="inline-flex cursor-pointer items-center gap-1 whitespace-nowrap rounded-full border-2 border-transparent px-3 py-1.5 text-xs font-bold text-[#1E1B2E] transition-colors hover:border-[#E11D48] hover:bg-[#FFE5E5] hover:text-[#E11D48]"
              @click="resetMissionWorkspace({ keepTimer: true })"
            >
              <RotateCcw class="h-3.5 w-3.5" :stroke-width="2" />
              <span class="hidden sm:inline">Reset</span>
            </button>
          </div>
        </Motion>
      </AnimatePresence>
    </Teleport>
    <!-- Modal Countdown 3-2-1 sebelum Mode Tantangan dimulai -->
    <Teleport to="body">
      <AnimatePresence>
        <Motion
          v-if="isCountdownOpen"
          as="div"
          :initial="{ opacity: 0 }"
          :animate="{ opacity: 1 }"
          :exit="{ opacity: 0 }"
          :transition="{ duration: 0.16 }"
          class="fixed inset-0 z-[70] flex items-center justify-center bg-[#1E1B2E]/65 p-4 backdrop-blur-[3px]"
          role="dialog"
          aria-modal="true"
          aria-label="Hitung mundur mulai kuis tantangan"
        >
          <Motion
            :key="countdownStep"
            as="div"
            :initial="{ opacity: 0, scale: 0.72 }"
            :animate="{ opacity: 1, scale: 1 }"
            :transition="{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }"
            class="flex w-full max-w-xs flex-col items-center rounded-3xl border-2 border-[#1E1B2E] bg-white px-6 py-8 text-center shadow-[7px_7px_0_#FFD43B]"
          >
            <span
              class="inline-flex items-center gap-1 rounded-full bg-[#EAE6FD] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#7C5CFF]"
            >
              <Sparkles class="h-3 w-3" />
              <span>Mode Tantangan 10 Soal</span>
            </span>

            <div
              class="mt-5 flex h-24 w-24 items-center justify-center rounded-3xl border-2 border-[#1E1B2E] shadow-[4px_4px_0_#1E1B2E]"
              :class="
                countdownStep === 'Mulai!'
                  ? 'bg-[#20D49B] text-[#1E1B2E]'
                  : 'bg-[#38BDF8] text-[#1E1B2E]'
              "
            >
              <span
                class="font-extrabold tracking-tight tabular-nums"
                :class="
                  countdownStep === 'Mulai!' ? 'text-2xl' : 'text-5xl'
                "
              >
                {{ countdownStep }}
              </span>
            </div>

            <p class="mt-4 text-xs font-bold text-[#656178]">
              {{
                countdownStep === "Mulai!"
                  ? "Timer dimulai sekarang. Selamat mengerjakan!"
                  : "Bersiap! Timer soal dimulai setelah hitungan selesai."
              }}
            </p>
          </Motion>
        </Motion>
      </AnimatePresence>
    </Teleport>
  </div>
</template>
