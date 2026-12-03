<script setup>
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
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
} from 'lucide-vue-next'
import { HEURISTICS_DATA, getMissionsByTopic } from '@/data/missionsData'
import { useGameSession } from '@/composables/useGameSession'
import TheoryDetailModal from '@/components/common/TheoryDetailModal.vue'
import ProgressBar from '@/components/ui/ProgressBar.vue'

const router = useRouter()
const { completedCount, heuristicMasteryMap } = useGameSession()

const theoryModalOpen = ref(false)
const selectedHeuristicNumber = ref('01')
const activeFilter = ref('all') // 'all' | 'pending' | 'done'

const CARD_PALETTES = {
  '01': { bg: 'bg-[#32B5F6]', iconColor: 'text-[#0284C7]', icon: BarChart3 },
  '02': { bg: 'bg-[#FFC83D]', iconColor: 'text-[#B45309]', icon: Globe },
  '03': { bg: 'bg-[#FF7BC3]', iconColor: 'text-[#BE185D]', icon: RotateCcw },
  '04': { bg: 'bg-[#20D49B]', iconColor: 'text-[#047857]', icon: Equal },
  '05': { bg: 'bg-[#9B82FF]', iconColor: 'text-[#6D28D9]', icon: ShieldAlert },
  '06': { bg: 'bg-[#FF9D6E]', iconColor: 'text-[#C2410C]', icon: Eye },
  '07': { bg: 'bg-[#84DC44]', iconColor: 'text-[#3F6212]', icon: Gauge },
  '08': { bg: 'bg-[#FF6B6B]', iconColor: 'text-[#BE123C]', icon: Sparkles },
  '09': { bg: 'bg-[#4EBDF7]', iconColor: 'text-[#0369A1]', icon: LifeBuoy },
  '10': { bg: 'bg-[#FFD55A]', iconColor: 'text-[#B45309]', icon: HelpCircle },
}

function getCardTheme(number) {
  return CARD_PALETTES[number] || CARD_PALETTES['01']
}

function isHeuristicDone(missionCode) {
  return (heuristicMasteryMap.value[missionCode] ?? 0) === 100
}

const masteryPercent = computed(() => Math.round((completedCount.value / 10) * 100))

const filteredHeuristics = computed(() => {
  if (activeFilter.value === 'done') {
    return HEURISTICS_DATA.filter((h) => isHeuristicDone(h.missionCode))
  }
  if (activeFilter.value === 'pending') {
    return HEURISTICS_DATA.filter((h) => !isHeuristicDone(h.missionCode))
  }
  return HEURISTICS_DATA
})

function getTopicProgress(item) {
  const missions = getMissionsByTopic(item.number)
  const total = missions.length
  const pct = heuristicMasteryMap.value[item.missionCode] ?? 0
  const done = Math.round((pct / 100) * total)
  return { done, total, pct }
}

function openTheoryModal(heuristicNumber) {
  selectedHeuristicNumber.value = heuristicNumber
  theoryModalOpen.value = true
}

function handleStartMissionFromTheory(missionCode) {
  theoryModalOpen.value = false
  router.push({ path: '/arena', query: { mission: missionCode } })
}
</script>

<template>
  <div class="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
    <!-- Header & Overall Mastery -->
    <div class="flex flex-col gap-4 pb-5 lg:flex-row lg:items-center lg:justify-between">
      <div class="max-w-2xl">
        <h1 class="text-2xl font-extrabold tracking-tight text-[#1E1B2E] sm:text-3xl">
          Materi 10
          <span class="inline-block rounded-xl bg-[#FFD43B] px-3 py-0.5 text-[#1E1B2E] shadow-[2px_2px_0_#1E1B2E]">
            Heuristics
          </span>
        </h1>
        <p class="mt-2 text-xs leading-relaxed text-[#656178] sm:text-sm">
          Pilih satu prinsip untuk membaca ringkasan teori dan mencoba simulasinya.
        </p>
      </div>

      <!-- Penguasaan Materi Card -->
      <div class="w-full rounded-2xl border-2 border-[#1E1B2E] bg-white px-4 py-3 shadow-[4px_4px_0_#20D49B] lg:w-72">
        <div class="flex items-center justify-between text-xs">
          <span class="font-bold text-[#1E1B2E]">Penguasaan materi</span>
          <span class="font-extrabold text-[#1E1B2E] tabular-nums">
            {{ completedCount }}/10
          </span>
        </div>
        <ProgressBar
          class="mt-2"
          height-class="h-2.5"
          track-class="bg-[#E6FAF3]"
          fill-class="bg-[#20D49B]"
          :value="masteryPercent"
        />
      </div>
    </div>

    <!-- Filter Pills Bar -->
    <div class="flex flex-wrap items-center justify-between gap-3">
      <div class="flex flex-wrap items-center gap-2" role="tablist">
        <button
          type="button"
          role="tab"
          :aria-selected="activeFilter === 'all'"
          class="rounded-full px-4 py-1.5 text-xs font-bold transition-all"
          :class="
            activeFilter === 'all'
              ? 'bg-[#1E1B2E] text-white shadow-[2px_2px_0_#7C5CFF]'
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
          class="rounded-full px-4 py-1.5 text-xs font-bold transition-all"
          :class="
            activeFilter === 'pending'
              ? 'bg-[#1E1B2E] text-white shadow-[2px_2px_0_#FFD43B]'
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
          class="rounded-full px-4 py-1.5 text-xs font-bold transition-all"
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
      class="mt-6 rounded-3xl border-2 border-dashed border-[#1E1B2E]/30 bg-white px-6 py-12 text-center"
    >
      <BookOpenCheck class="mx-auto h-7 w-7 text-[#7C5CFF]" :stroke-width="2" />
      <p class="mt-3 text-sm font-bold text-[#1E1B2E]">
        {{
          activeFilter === 'pending'
            ? 'Seluruh 10 prinsip heuristik sudah Anda kuasai.'
            : 'Belum ada materi yang diselesaikan.'
        }}
      </p>
      <button
        type="button"
        class="mt-3 rounded-full bg-[#1E1B2E] px-4 py-1.5 text-xs font-bold text-white"
        @click="activeFilter = 'all'"
      >
        Tampilkan semua materi
      </button>
    </div>

    <!-- Symmetrical 5x2 Colorful Bento Cards -->
    <div
      v-else
      class="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-5"
    >
      <button
        v-for="item in filteredHeuristics"
        :key="item.number"
        type="button"
        :title="item.title"
        class="group relative flex h-full min-h-[245px] flex-col justify-between overflow-hidden rounded-3xl border-2 border-[#1E1B2E] p-4 text-left shadow-[4px_4px_0_#1E1B2E] transition-transform hover:-translate-y-1"
        :class="getCardTheme(item.number).bg"
        @click="openTheoryModal(item.number)"
      >
        <div>
          <!-- Top Row: Icon + Status Pill -->
          <div class="flex items-center justify-between gap-2">
            <span
              class="flex h-8 w-8 items-center justify-center rounded-xl bg-white shadow-xs"
              :class="getCardTheme(item.number).iconColor"
            >
              <component :is="getCardTheme(item.number).icon" class="h-4 w-4" :stroke-width="2.2" />
            </span>

            <span
              v-if="isHeuristicDone(item.missionCode)"
              class="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-0.5 text-[10px] font-extrabold text-[#047857]"
            >
              <Check class="h-3 w-3" :stroke-width="2.5" />
              Selesai
            </span>
            <span
              v-else
              class="rounded-full bg-white/90 px-2.5 py-0.5 text-[10px] font-extrabold text-[#1E1B2E] tabular-nums"
            >
              {{ getTopicProgress(item).done }}/{{ getTopicProgress(item).total }} soal
            </span>
          </div>

          <!-- Big Translucent Number -->
          <p class="mt-3 text-2xl font-extrabold leading-none tracking-tight text-[#1E1B2E]/35 tabular-nums">
            {{ item.number }}
          </p>

          <!-- Title & Summary -->
          <h2 class="mt-1.5 line-clamp-2 min-h-[2.35rem] text-[13px] font-extrabold leading-snug text-[#1E1B2E]">
            {{ item.title }}
          </h2>
          <p class="mt-1.5 line-clamp-3 text-[11px] font-medium leading-relaxed text-[#1E1B2E]/80">
            {{ item.shortSummary }}
          </p>
        </div>

        <!-- Bottom Bar -->
        <div class="mt-4">
          <div class="h-1.5 w-full overflow-hidden rounded-full bg-white/55">
            <div
              class="h-full rounded-full bg-[#1E1B2E] transition-all duration-300"
              :style="{ width: `${getTopicProgress(item).pct}%` }"
            />
          </div>

          <div class="mt-2.5 flex items-center justify-between gap-2">
            <span class="text-[11px] font-extrabold text-[#1E1B2E] tabular-nums">
              {{ getTopicProgress(item).pct }}%
            </span>
            <span class="inline-flex items-center gap-1 rounded-full bg-[#1E1B2E] px-3 py-1 text-[11px] font-bold text-white transition-transform group-hover:translate-x-0.5">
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
