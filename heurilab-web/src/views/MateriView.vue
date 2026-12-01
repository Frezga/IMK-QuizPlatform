<script setup>
import { computed, ref } from "vue";
import { useRouter } from "vue-router";
import { Check, ArrowRight, BookOpenCheck } from "lucide-vue-next";
import { HEURISTICS_DATA, getMissionsByTopic } from "@/data/missionsData";
import { useGameSession } from "@/composables/useGameSession";
import TheoryDetailModal from "@/components/common/TheoryDetailModal.vue";
import ProgressBar from "@/components/ui/ProgressBar.vue";

const router = useRouter();
const { completedCount, heuristicMasteryMap } = useGameSession();

const theoryModalOpen = ref(false);
const selectedHeuristicNumber = ref("01");
const activeFilter = ref("all"); // 'all' | 'pending' | 'done'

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
  router.push({ path: "/arena", query: { mission: missionCode } });
}
</script>

<template>
  <div class="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-7">
    <!-- Compact Knowledge Library Header -->
    <div
      class="flex flex-col gap-4 border-b border-[#E5E5E0] pb-4 lg:flex-row lg:items-center lg:justify-between"
    >
      <div class="max-w-2xl">
        <h1
          class="text-xl font-bold tracking-tight text-[#20211F] sm:text-2xl"
        >
          Materi 10 Usability Heuristics
        </h1>
        <p class="mt-1 text-xs leading-relaxed text-[#777873] sm:text-sm">
          Pilih salah satu prinsip di bawah untuk membaca ringkasan teori dan langsung mencoba simulasinya.
        </p>
      </div>

      <!-- Compact Mastery Strip -->
      <div
        class="w-full rounded-lg border border-[#E5E5E0] bg-[#FFFFFF] px-4 py-3 lg:w-68"
      >
        <div class="flex items-center justify-between text-xs">
          <span class="font-semibold text-[#20211F]">Penguasaan Materi</span>
          <span class="font-bold text-[#526B58] tabular-nums">
            {{ completedCount }}/10 ({{ masteryPercent }}%)
          </span>
        </div>
        <ProgressBar class="mt-2" :value="masteryPercent" />
      </div>
    </div>

    <!-- Filter Bar -->
    <div class="mt-4 flex flex-wrap items-center justify-between gap-2.5">
      <div
        class="inline-flex rounded-md border border-[#E5E5E0] bg-[#FFFFFF] p-0.5"
        role="tablist"
      >
        <button
          type="button"
          role="tab"
          :aria-selected="activeFilter === 'all'"
          class="rounded px-3 py-1 text-xs font-semibold transition-colors"
          :class="
            activeFilter === 'all'
              ? 'bg-[#20211F] text-white'
              : 'text-[#777873] hover:text-[#20211F]'
          "
          @click="activeFilter = 'all'"
        >
          Semua (10)
        </button>
        <button
          type="button"
          role="tab"
          :aria-selected="activeFilter === 'pending'"
          class="rounded px-3 py-1 text-xs font-semibold transition-colors"
          :class="
            activeFilter === 'pending'
              ? 'bg-[#20211F] text-white'
              : 'text-[#777873] hover:text-[#20211F]'
          "
          @click="activeFilter = 'pending'"
        >
          Belum Selesai ({{ 10 - completedCount }})
        </button>
        <button
          type="button"
          role="tab"
          :aria-selected="activeFilter === 'done'"
          class="rounded px-3 py-1 text-xs font-semibold transition-colors"
          :class="
            activeFilter === 'done'
              ? 'bg-[#526B58] text-white'
              : 'text-[#777873] hover:text-[#20211F]'
          "
          @click="activeFilter = 'done'"
        >
          Dikuasai ({{ completedCount }})
        </button>
      </div>

      <span class="text-xs text-[#777873]">
        10 Prinsip Jakob Nielsen · Klik kartu untuk mulai
      </span>
    </div>

    <!-- Empty Filter State -->
    <div
      v-if="filteredHeuristics.length === 0"
      class="mt-6 rounded-lg border border-dashed border-[#E5E5E0] bg-[#FFFFFF] px-6 py-10 text-center"
    >
      <BookOpenCheck
        class="mx-auto h-6 w-6 text-[#526B58]"
        :stroke-width="1.75"
      />
      <p class="mt-3 text-sm font-semibold text-[#20211F]">
        {{
          activeFilter === "pending"
            ? "Seluruh 10 prinsip heuristik sudah Anda kuasai."
            : "Belum ada materi yang diselesaikan."
        }}
      </p>
      <button
        type="button"
        class="mt-3 text-xs font-semibold text-[#526B58] underline underline-offset-4"
        @click="activeFilter = 'all'"
      >
        Tampilkan semua materi
      </button>
    </div>

    <!-- Symmetrical 5x2 Matrix Grid (All 10 cards visible without scrolling) -->
    <div
      v-else
      class="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5"
    >
      <button
        v-for="item in filteredHeuristics"
        :key="item.number"
        type="button"
        :title="item.title"
        class="group relative flex h-full flex-col justify-between overflow-hidden rounded-lg border bg-[#FFFFFF] p-4 text-left transition-all hover:-translate-y-0.5"
        :class="
          isHeuristicDone(item.missionCode)
            ? 'border-[#526B58]/45 hover:border-[#526B58]'
            : 'border-[#E5E5E0] hover:border-[#20211F]'
        "
        @click="openTheoryModal(item.number)"
      >
        <div>
          <!-- Top Row: Index + Status -->
          <div class="flex items-center justify-between gap-2">
            <span
              class="flex h-7 w-7 items-center justify-center rounded text-[11px] font-bold tabular-nums transition-colors"
              :class="
                isHeuristicDone(item.missionCode)
                  ? 'bg-[#526B58] text-white'
                  : 'bg-[#EAE6DA] text-[#20211F] group-hover:bg-[#20211F] group-hover:text-white'
              "
            >
              {{ item.number }}
            </span>

            <span
              v-if="isHeuristicDone(item.missionCode)"
              class="inline-flex items-center gap-1 rounded bg-[#EDF3EE] px-1.5 py-0.5 text-[10px] font-semibold text-[#526B58]"
            >
              <Check class="h-2.5 w-2.5" :stroke-width="2.5" />
              Selesai
            </span>
            <span
              v-else
              class="text-[11px] font-medium text-[#777873] tabular-nums"
            >
              {{ getTopicProgress(item).done }}/{{ getTopicProgress(item).total }} Soal
            </span>
          </div>

          <!-- Title & Summary -->
          <h2
            class="mt-3 line-clamp-2 min-h-[2.35rem] text-[13px] font-bold leading-snug text-[#20211F]"
          >
            {{ item.title }}
          </h2>
          <p class="mt-1.5 line-clamp-3 text-[11px] leading-relaxed text-[#777873]">
            {{ item.shortSummary }}
          </p>
        </div>

        <!-- Bottom Action & Progress Strip -->
        <div class="mt-4">
          <div class="flex items-center justify-between border-t border-[#F0F0EC] pt-2.5 text-[11px]">
            <span class="font-medium text-[#777873] tabular-nums">
              {{ getTopicProgress(item).pct }}%
            </span>
            <span
              class="inline-flex items-center gap-1 font-semibold text-[#20211F] transition-colors group-hover:text-[#526B58]"
            >
              <span>Mulai</span>
              <ArrowRight
                class="h-3 w-3 transition-transform group-hover:translate-x-0.5"
                :stroke-width="2"
              />
            </span>
          </div>

          <div class="mt-2 h-1 w-full overflow-hidden rounded-full bg-[#F0F0EC]">
            <div
              class="h-full rounded-full bg-[#526B58] transition-all duration-300"
              :style="{ width: `${getTopicProgress(item).pct}%` }"
            />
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
