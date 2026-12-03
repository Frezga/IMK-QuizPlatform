<script setup>
import { computed, ref } from "vue";
import { useRouter } from "vue-router";
import {
  Check,
  ArrowRight,
  BookOpenCheck,
  BarChart3,
  Globe,
  RotateCcw,
  Equal,
  ShieldAlert,
  Eye,
  Gauge,
  Sparkles,
  LifeBuoy,
  HelpCircle,
} from "lucide-vue-next";
import { HEURISTICS_DATA, getMissionsByTopic } from "@/data/missionsData";
import { useGameSession } from "@/composables/useGameSession";
import TheoryDetailModal from "@/components/common/TheoryDetailModal.vue";
import ProgressBar from "@/components/ui/ProgressBar.vue";

const router = useRouter();
const { completedCount, heuristicMasteryMap } = useGameSession();

const theoryModalOpen = ref(false);
const selectedHeuristicNumber = ref("01");
const activeFilter = ref("all"); // 'all' | 'pending' | 'done'

const CARD_PALETTES = {
  "01": {
    iconBg: "bg-[#32B5F6] text-white",
    bar: "bg-[#32B5F6]",
    shadow: "shadow-[4px_4px_0_#32B5F6]",
    icon: BarChart3,
  },
  "02": {
    iconBg: "bg-[#FFC83D] text-[#1E1B2E]",
    bar: "bg-[#FFC83D]",
    shadow: "shadow-[4px_4px_0_#FFC83D]",
    icon: Globe,
  },
  "03": {
    iconBg: "bg-[#FF7BC3] text-white",
    bar: "bg-[#FF7BC3]",
    shadow: "shadow-[4px_4px_0_#FF7BC3]",
    icon: RotateCcw,
  },
  "04": {
    iconBg: "bg-[#20D49B] text-white",
    bar: "bg-[#20D49B]",
    shadow: "shadow-[4px_4px_0_#20D49B]",
    icon: Equal,
  },
  "05": {
    iconBg: "bg-[#8B6BFF] text-white",
    bar: "bg-[#8B6BFF]",
    shadow: "shadow-[4px_4px_0_#8B6BFF]",
    icon: ShieldAlert,
  },
  "06": {
    iconBg: "bg-[#FF9D6E] text-white",
    bar: "bg-[#FF9D6E]",
    shadow: "shadow-[4px_4px_0_#FF9D6E]",
    icon: Eye,
  },
  "07": {
    iconBg: "bg-[#76CE37] text-white",
    bar: "bg-[#76CE37]",
    shadow: "shadow-[4px_4px_0_#76CE37]",
    icon: Gauge,
  },
  "08": {
    iconBg: "bg-[#FF6B6B] text-white",
    bar: "bg-[#FF6B6B]",
    shadow: "shadow-[4px_4px_0_#FF6B6B]",
    icon: Sparkles,
  },
  "09": {
    iconBg: "bg-[#38BDF8] text-white",
    bar: "bg-[#38BDF8]",
    shadow: "shadow-[4px_4px_0_#38BDF8]",
    icon: LifeBuoy,
  },
  10: {
    iconBg: "bg-[#FBBF24] text-[#1E1B2E]",
    bar: "bg-[#FBBF24]",
    shadow: "shadow-[4px_4px_0_#FBBF24]",
    icon: HelpCircle,
  },
};

function getCardTheme(number) {
  return CARD_PALETTES[number] || CARD_PALETTES["01"];
}

function isHeuristicDone(missionCode) {
  return (heuristicMasteryMap.value[missionCode] ?? 0) === 100;
}

const masteryPercent = computed(() =>
  Math.round((completedCount.value / 10) * 100),
);

const filteredHeuristics = computed(() => {
  if (activeFilter.value === "done") {
    return HEURISTICS_DATA.filter((h) => isHeuristicDone(h.missionCode));
  }
  if (activeFilter.value === "pending") {
    return HEURISTICS_DATA.filter((h) => !isHeuristicDone(h.missionCode));
  }
  return HEURISTICS_DATA;
});

function getTopicProgress(item) {
  const missions = getMissionsByTopic(item.number);
  const total = missions.length;
  const pct = heuristicMasteryMap.value[item.missionCode] ?? 0;
  const done = Math.round((pct / 100) * total);
  return { done, total, pct };
}

function openTheoryModal(heuristicNumber) {
  selectedHeuristicNumber.value = heuristicNumber;
  theoryModalOpen.value = true;
}

function handleStartMissionFromTheory(missionCode) {
  theoryModalOpen.value = false;
  router.push({
    path: "/arena",
    query: { mode: "practice", mission: missionCode },
  });
}
</script>

<template>
  <div class="mx-auto max-w-7xl px-4 py-5 sm:px-6 sm:py-6">
    <!-- Compact Header & Overall Mastery -->
    <div
      class="flex flex-col gap-3 pb-3.5 lg:flex-row lg:items-center lg:justify-between"
    >
      <div class="max-w-2xl">
        <h1
          class="text-xl font-extrabold tracking-tight text-[#1E1B2E] sm:text-2xl"
        >
          Materi 10
          <span
            class="inline-block rounded-xl bg-[#FFD43B] px-2.5 py-0.5 text-[#1E1B2E] shadow-[2px_2px_0_#1E1B2E]"
          >
            Heuristics
          </span>
        </h1>
        <p class="mt-1 text-xs leading-relaxed text-[#656178]">
          Pilih satu prinsip untuk membaca ringkasan teori dan mencoba
          simulasinya.
        </p>
      </div>

      <!-- Penguasaan Materi Card -->
      <div
        class="w-full rounded-2xl border-2 border-[#1E1B2E] bg-white px-4 py-2.5 shadow-[3px_3px_0_#20D49B] lg:w-68"
      >
        <div class="flex items-center justify-between text-xs">
          <span class="font-bold text-[#1E1B2E]">Penguasaan materi</span>
          <span class="font-extrabold text-[#1E1B2E] tabular-nums">
            {{ completedCount }}/10
          </span>
        </div>
        <ProgressBar
          class="mt-1.5"
          height-class="h-2"
          track-class="bg-[#E6FAF3]"
          fill-class="bg-[#20D49B]"
          :value="masteryPercent"
        />
      </div>
    </div>

    <!-- Filter Pills Bar -->
    <div class="flex flex-wrap items-center justify-between gap-2.5">
      <div class="flex flex-wrap items-center gap-2" role="tablist">
        <button
          type="button"
          role="tab"
          :aria-selected="activeFilter === 'all'"
          class="rounded-full px-3.5 py-1 text-xs font-bold transition-all"
          :class="
            activeFilter === 'all'
              ? 'border-2 border-[#1E1B2E] bg-[#EAE6FD] text-[#1E1B2E] shadow-[2px_2px_0_#7C5CFF]'
              : 'border border-[#DDD3C0] bg-white text-[#656178] hover:border-[#1E1B2E] hover:text-[#1E1B2E]'
          "
          @click="activeFilter = 'all'"
        >
          Semua (10)
        </button>
        <button
          type="button"
          role="tab"
          :aria-selected="activeFilter === 'pending'"
          class="rounded-full px-3.5 py-1 text-xs font-bold transition-all"
          :class="
            activeFilter === 'pending'
              ? 'border-2 border-[#1E1B2E] bg-[#FEF3C7] text-[#1E1B2E] shadow-[2px_2px_0_#FFD43B]'
              : 'border border-[#DDD3C0] bg-white text-[#656178] hover:border-[#1E1B2E] hover:text-[#1E1B2E]'
          "
          @click="activeFilter = 'pending'"
        >
          Belum selesai ({{ 10 - completedCount }})
        </button>
        <button
          type="button"
          role="tab"
          :aria-selected="activeFilter === 'done'"
          class="rounded-full px-3.5 py-1 text-xs font-bold transition-all"
          :class="
            activeFilter === 'done'
              ? 'bg-[#20D49B] text-[#1E1B2E] border-2 border-[#1E1B2E] shadow-[2px_2px_0_#1E1B2E]'
              : 'border border-[#DDD3C0] bg-white text-[#656178] hover:border-[#1E1B2E] hover:text-[#1E1B2E]'
          "
          @click="activeFilter = 'done'"
        >
          Dikuasai ({{ completedCount }})
        </button>
      </div>

      <span class="text-xs font-medium text-[#656178]">
        10 prinsip Jakob Nielsen · klik kartu untuk mulai
      </span>
    </div>

    <!-- Empty Filter State -->
    <div
      v-if="filteredHeuristics.length === 0"
      class="mt-5 rounded-3xl border-2 border-dashed border-[#1E1B2E]/30 bg-white px-6 py-10 text-center"
    >
      <BookOpenCheck class="mx-auto h-7 w-7 text-[#7C5CFF]" :stroke-width="2" />
      <p class="mt-3 text-sm font-bold text-[#1E1B2E]">
        {{
          activeFilter === "pending"
            ? "Seluruh 10 prinsip heuristik sudah Kamu kuasai."
            : "Belum ada materi yang diselesaikan."
        }}
      </p>
      <button
        type="button"
        class="mt-3 rounded-full border-2 border-[#1E1B2E] bg-[#EAE6FD] px-4 py-1.5 text-xs font-bold text-[#1E1B2E] shadow-[2px_2px_0_#7C5CFF]"
        @click="activeFilter = 'all'"
      >
        Tampilkan semua materi
      </button>
    </div>

    <!-- Symmetrical 5x2 Clean White Cards with Colorful Accents (Balanced size & fits 1 viewport) -->
    <div
      v-else
      class="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-5"
    >
      <button
        v-for="item in filteredHeuristics"
        :key="item.number"
        type="button"
        :title="item.title"
        class="group relative flex h-full min-h-[212px] flex-col justify-between rounded-2xl border-2 border-[#1E1B2E] bg-white p-4 text-left transition-transform hover:-translate-y-0.5"
        :class="getCardTheme(item.number).shadow"
        @click="openTheoryModal(item.number)"
      >
        <div>
          <!-- Top Row: Colored Icon + Status Pill -->
          <div class="flex items-center justify-between gap-2">
            <div class="flex items-center gap-2">
              <span
                class="flex h-8 w-8 items-center justify-center rounded-xl shadow-2xs"
                :class="getCardTheme(item.number).iconBg"
              >
                <component
                  :is="getCardTheme(item.number).icon"
                  class="h-4 w-4"
                  :stroke-width="2.2"
                />
              </span>
              <span class="text-xs font-extrabold text-[#9A94AD] tabular-nums">
                #{{ item.number }}
              </span>
            </div>

            <span
              v-if="isHeuristicDone(item.missionCode)"
              class="inline-flex items-center gap-1 rounded-full bg-[#D8F8EC] px-2.5 py-0.5 text-[11px] font-extrabold text-[#047857]"
            >
              <Check class="h-3 w-3" :stroke-width="2.5" />
              Selesai
            </span>
            <span
              v-else
              class="rounded-full bg-[#F5F2EB] px-2.5 py-0.5 text-[11px] font-bold text-[#656178] tabular-nums"
            >
              {{ getTopicProgress(item).done }}/{{
                getTopicProgress(item).total
              }}
              soal
            </span>
          </div>

          <!-- Title & Summary (High Contrast on White) -->
          <h2
            class="mt-3 line-clamp-2 min-h-[2.5rem] text-sm font-extrabold leading-snug text-[#1E1B2E]"
          >
            {{ item.title }}
          </h2>
          <p class="mt-1.5 line-clamp-3 text-xs leading-relaxed text-[#656178]">
            {{ item.shortSummary }}
          </p>
        </div>

        <!-- Bottom Bar -->
        <div class="mt-3.5">
          <div class="h-1.5 w-full overflow-hidden rounded-full bg-[#F0EAE0]">
            <div
              class="h-full rounded-full transition-all duration-300"
              :class="getCardTheme(item.number).bar"
              :style="{ width: `${getTopicProgress(item).pct}%` }"
            />
          </div>

          <div class="mt-2.5 flex items-center justify-between gap-2">
            <span class="text-xs font-extrabold text-[#656178] tabular-nums">
              {{ getTopicProgress(item).pct }}%
            </span>
            <span
              class="inline-flex items-center gap-1 rounded-full border border-[#1E1B2E] bg-[#EAE6FD] px-3 py-1 text-[11px] font-extrabold text-[#1E1B2E] transition-colors group-hover:bg-[#FFD43B]"
            >
              <span>Mulai</span>
              <ArrowRight class="h-3 w-3" :stroke-width="2.2" />
            </span>
          </div>
        </div>
      </button>
    </div>

    <TheoryDetailModal
      :is-open="theoryModalOpen"
      :initial-heuristic-number="selectedHeuristicNumber"
      :allow-launch-simulation="true"
      @close="theoryModalOpen = false"
      @start-mission="handleStartMissionFromTheory"
    />
  </div>
</template>
