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
  <div class="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
    <!-- Knowledge Library Header -->
    <div
      class="flex flex-col gap-6 border-b border-[#E5E5E0] pb-7 lg:flex-row lg:items-end lg:justify-between"
    >
      <div class="max-w-2xl">
        <h1
          class="mt-2 text-2xl font-bold tracking-tight text-[#20211F] sm:text-3xl"
        >
          Materi 10 Usability Heuristics
        </h1>
        <p class="mt-2 text-sm leading-relaxed text-[#777873]">
          Pelajari setiap prinsip evaluasi antarmuka di bawah ini, lalu buka
          simulasi kasus untuk menguji pemahaman Anda secara langsung.
        </p>
      </div>

      <!-- Overall Mastery Strip -->
      <div
        class="w-full rounded-lg border border-[#E5E5E0] bg-[#FFFFFF] p-4 lg:w-72"
      >
        <div class="flex items-center justify-between text-xs">
          <span class="font-semibold text-[#20211F]">Penguasaan Materi</span>
          <span class="font-bold text-[#526B58] tabular-nums">
            {{ completedCount }}/10 ({{ masteryPercent }}%)
          </span>
        </div>
        <ProgressBar class="mt-2.5" :value="masteryPercent" />
      </div>
    </div>

    <!-- Filter Bar -->
    <div class="mt-6 flex flex-wrap items-center justify-between gap-3">
      <div
        class="inline-flex rounded-md border border-[#E5E5E0] bg-[#FFFFFF] p-1"
        role="tablist"
      >
        <button
          type="button"
          role="tab"
          :aria-selected="activeFilter === 'all'"
          class="rounded px-3 py-1.5 text-xs font-semibold transition-colors"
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
          class="rounded px-3 py-1.5 text-xs font-semibold transition-colors"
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
          class="rounded px-3 py-1.5 text-xs font-semibold transition-colors"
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
        Klik salah satu baris prinsip untuk membaca teori &amp; membuka
        simulasi.
      </span>
    </div>

    <!-- Empty Filter State -->
    <div
      v-if="filteredHeuristics.length === 0"
      class="mt-8 rounded-lg border border-dashed border-[#E5E5E0] bg-[#FFFFFF] px-6 py-12 text-center"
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

    <!-- Structured 2-Column Editorial Knowledge Catalogue -->
    <div v-else class="mt-6 grid grid-cols-1 gap-3.5 md:grid-cols-2">
      <button
        v-for="item in filteredHeuristics"
        :key="item.number"
        type="button"
        class="group flex items-start justify-between gap-4 rounded-lg border bg-[#FFFFFF] p-5 text-left transition-colors"
        :class="
          isHeuristicDone(item.missionCode)
            ? 'border-[#526B58]/35 bg-[#FFFFFF] hover:border-[#526B58]'
            : 'border-[#E5E5E0] hover:border-[#20211F]'
        "
        @click="openTheoryModal(item.number)"
      >
        <div class="flex items-start gap-4">
          <!-- Editorial Index Marker -->
          <div
            class="flex h-10 w-10 shrink-0 items-center justify-center rounded-md text-xs font-bold tabular-nums transition-colors"
            :class="
              isHeuristicDone(item.missionCode)
                ? 'bg-[#526B58] text-white'
                : 'bg-[#EAE6DA] text-[#20211F] group-hover:bg-[#20211F] group-hover:text-white'
            "
          >
            {{ item.number }}
          </div>

          <div class="min-w-0">
            <div class="flex flex-wrap items-center gap-2">
              <h2
                class="text-sm font-bold leading-snug text-[#20211F] sm:text-base"
              >
                {{ item.title }}
              </h2>
            </div>
            <p class="mt-1.5 text-xs leading-relaxed text-[#777873] sm:text-sm">
              {{ item.shortSummary }}
            </p>

            <div class="mt-3 flex flex-wrap items-center gap-3">
              <span
                v-if="isHeuristicDone(item.missionCode)"
                class="inline-flex items-center gap-1 rounded bg-[#EDF3EE] px-2 py-0.5 text-[11px] font-semibold text-[#526B58]"
              >
                <Check class="h-3 w-3" :stroke-width="2.25" />
                Dikuasai
              </span>
              <span
                v-else
                class="inline-flex items-center rounded bg-[#F7F7F4] px-2 py-0.5 text-[11px] font-medium text-[#777873]"
              >
                Belum Selesai
              </span>

              <span
                class="inline-flex items-center rounded px-2 py-0.5 text-[11px] font-medium"
                :class="
                  item.quizType === 'interactive'
                    ? 'bg-[#EAE6DA] text-[#20211F]'
                    : 'border border-[#E5E5E0] bg-[#FFFFFF] text-[#777873]'
                "
              >
                {{
                  item.quizType === "interactive"
                    ? "Simulasi Interaktif"
                    : "Kasus Statis"
                }}
                · {{ getMissionsByTopic(item.number).length }} Soal
              </span>

              <span
                class="inline-flex items-center gap-1 text-xs font-semibold text-[#20211F] transition-colors group-hover:text-[#526B58]"
              >
                <span>Baca &amp; Simulasi</span>
                <ArrowRight
                  class="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                  :stroke-width="1.75"
                />
              </span>
            </div>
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
