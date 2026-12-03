<script setup>
import { computed, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import {
  Lock,
  Trophy,
  ArrowRight,
  Star,
} from 'lucide-vue-next'
import { BADGES_CATALOG, HEURISTICS_DATA } from '@/data/missionsData'
import { BADGE_ICONS } from '@/lib/badgeIcons'
import { useGameSession } from '@/composables/useGameSession'
import ProgressBar from '@/components/ui/ProgressBar.vue'

const router = useRouter()
const {
  currentUser,
  completedCount,
  heuristicMasteryMap,
  userBadges,
  totalScore,
  recommendedNextHeuristic,
  startChallengeSession,
  fetchClassLeaderboard,
} = useGameSession()

const leaderboardRows = ref([])
const isLoadingLeaderboard = ref(true)

const currentLevel = computed(() => Math.floor(totalScore.value / 200) + 1)

const badgeIcons = BADGE_ICONS

async function loadLeaderboard() {
  isLoadingLeaderboard.value = true
  try {
    leaderboardRows.value = await fetchClassLeaderboard()
  } finally {
    isLoadingLeaderboard.value = false
  }
}

onMounted(() => {
  loadLeaderboard()
})

function isBadgeUnlocked(badgeId) {
  return userBadges.value.includes(badgeId)
}

function goToRecommendedMission() {
  const target = recommendedNextHeuristic.value
  router.push({
    path: '/arena',
    query: { mode: 'practice', mission: target.missionCode },
  })
}

function handleStartNewChallenge() {
  startChallengeSession()
  router.push({ path: '/arena', query: { mode: 'challenge' } })
}
</script>

<template>
  <div class="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
    <!-- Header Halaman & Ringkasan Metrik -->
    <div class="flex flex-col gap-5 pb-6 lg:flex-row lg:items-center lg:justify-between">
      <div>
        <span class="inline-flex items-center gap-1.5 rounded-full bg-[#E0E7FF] px-3.5 py-1 text-xs font-extrabold text-[#4338CA]">
          <Trophy class="h-3.5 w-3.5" />
          <span>LAPORAN PENCAPAIAN &amp; PERINGKAT</span>
        </span>
        <h1 class="mt-3 text-2xl font-extrabold tracking-tight text-[#1E1B2E] sm:text-3xl">
          Progres &amp;
          <span class="inline-block rounded-xl bg-[#FFD43B] px-3 py-0.5 text-[#1E1B2E] shadow-[2px_2px_0_#1E1B2E]">
            Papan Peringkat
          </span>
        </h1>
      </div>

      <div class="grid grid-cols-3 gap-2.5">
        <div class="rounded-2xl border-2 border-[#1E1B2E] bg-[#FFE678] px-4 py-2.5 text-center shadow-[3px_3px_0_#1E1B2E]">
          <p class="text-[11px] font-bold text-[#1E1B2E]">Total XP</p>
          <p class="mt-0.5 text-base font-extrabold text-[#1E1B2E] tabular-nums">
            {{ totalScore }}
          </p>
        </div>
        <div class="rounded-2xl border-2 border-[#1E1B2E] bg-[#DDF3FF] px-4 py-2.5 text-center shadow-[3px_3px_0_#1E1B2E]">
          <p class="text-[11px] font-bold text-[#0369A1]">Level</p>
          <p class="mt-0.5 text-base font-extrabold text-[#1E1B2E] tabular-nums">
            Lv.{{ currentLevel }}
          </p>
        </div>
        <div class="rounded-2xl border-2 border-[#1E1B2E] bg-[#D8F8EC] px-4 py-2.5 text-center shadow-[3px_3px_0_#1E1B2E]">
          <p class="text-[11px] font-bold text-[#047857]">Dikuasai</p>
          <p class="mt-0.5 text-base font-extrabold text-[#1E1B2E] tabular-nums">
            {{ completedCount }}/10
          </p>
        </div>
      </div>
    </div>

    <!-- Layout 2 Kolom -->
    <div class="mt-4 grid gap-6 lg:grid-cols-12">
      <!-- Kolom Kiri -->
      <div class="space-y-6 lg:col-span-5">
        <!-- Progres Penguasaan 10 Heuristik -->
        <section class="rounded-3xl border-2 border-[#1E1B2E] bg-white p-5 shadow-[5px_5px_0_#20D49B]">
          <div class="flex items-center justify-between border-b border-[#F0EAE0] pb-3.5">
            <h2 class="text-sm font-extrabold text-[#1E1B2E]">
              Progres 10 Heuristik
            </h2>
            <span class="rounded-full bg-[#F5F2EB] px-2.5 py-0.5 text-[11px] font-bold text-[#656178] tabular-nums">
              0%–100%
            </span>
          </div>

          <div class="mt-4 divide-y divide-[#F0EAE0]">
            <div
              v-for="item in HEURISTICS_DATA"
              :key="item.number"
              class="py-3 first:pt-0 last:pb-0"
            >
              <div class="flex items-center justify-between gap-2 text-xs">
                <div class="flex min-w-0 items-center gap-2">
                  <span class="rounded-md bg-[#EAE6FD] px-1.5 py-0.5 text-[11px] font-extrabold text-[#7C5CFF] tabular-nums">
                    #{{ item.number }}
                  </span>
                  <span class="truncate font-bold text-[#1E1B2E]">
                    {{ item.title }}
                  </span>
                </div>
                <span class="shrink-0 font-extrabold text-[#1E1B2E] tabular-nums">
                  {{ heuristicMasteryMap[item.missionCode] ?? 0 }}%
                </span>
              </div>

              <ProgressBar
                class="mt-2"
                fill-class="bg-[#20D49B]"
                :value="heuristicMasteryMap[item.missionCode] ?? 0"
              />
            </div>
          </div>
        </section>

        <!-- Badges Pencapaian -->
        <section class="rounded-3xl border-2 border-[#1E1B2E] bg-white p-5 shadow-[5px_5px_0_#FFD43B]">
          <div class="flex items-center justify-between border-b border-[#F0EAE0] pb-3.5">
            <h2 class="text-sm font-extrabold text-[#1E1B2E]">Badges Pencapaian</h2>
            <span class="rounded-full bg-[#FFE678] px-2.5 py-0.5 text-[11px] font-extrabold text-[#1E1B2E] tabular-nums">
              {{ userBadges.length }}/{{ BADGES_CATALOG.length }} Terbuka
            </span>
          </div>

          <div class="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
            <div
              v-for="badge in BADGES_CATALOG"
              :key="badge.id"
              class="flex flex-col justify-between rounded-2xl border-2 p-3 transition-transform hover:-translate-y-0.5"
              :class="
                isBadgeUnlocked(badge.id)
                  ? 'border-[#1E1B2E] bg-[#FFF9EE] shadow-[2px_2px_0_#7C5CFF]'
                  : 'border-dashed border-[#D6CFE2] bg-[#FAF7F2] opacity-75'
              "
            >
              <div class="flex items-center justify-between">
                <span
                  class="flex h-8 w-8 items-center justify-center rounded-xl border"
                  :class="
                    isBadgeUnlocked(badge.id)
                      ? 'border-[#1E1B2E] bg-[#7C5CFF] text-white'
                      : 'border-[#E5DEC9] bg-white text-[#8E89A0]'
                  "
                >
                  <component
                    :is="isBadgeUnlocked(badge.id) ? (badgeIcons[badge.icon] || badgeIcons.Award) : Lock"
                    class="h-4 w-4"
                    :stroke-width="2"
                  />
                </span>
              </div>

              <div class="mt-3">
                <p class="text-xs font-extrabold text-[#1E1B2E]">
                  {{ badge.name }}
                </p>
                <p class="mt-1 text-[11px] leading-snug text-[#656178]">
                  {{ isBadgeUnlocked(badge.id) ? badge.description : badge.unlockHint }}
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>

      <!-- Kolom Kanan -->
      <div class="space-y-6 lg:col-span-7">
        <!-- Leaderboard Kelas IMK -->
        <section class="overflow-hidden rounded-3xl border-2 border-[#1E1B2E] bg-white shadow-[5px_5px_0_#7C5CFF]">
          <div class="flex items-center justify-between border-b border-[#EDE3D2] px-5 py-4">
            <div class="flex items-center gap-2">
              <span class="flex h-7 w-7 items-center justify-center rounded-lg bg-[#FFD43B] text-[#1E1B2E]">
                <Trophy class="h-4 w-4" :stroke-width="2.2" />
              </span>
              <h2 class="text-sm font-extrabold text-[#1E1B2E]">Leaderboard Kelas IMK</h2>
            </div>
            <span class="text-xs font-semibold text-[#656178]">Urutan XP Tertinggi</span>
          </div>

          <div v-if="isLoadingLeaderboard" class="p-6 text-center text-xs text-[#656178]">
            Memuat data peringkat kelas...
          </div>

          <div v-else class="overflow-x-auto">
            <table class="w-full border-collapse text-left text-sm">
              <thead>
                <tr class="border-b border-[#EDE3D2] bg-[#FFF9EE] text-xs font-extrabold text-[#656178]">
                  <th class="px-5 py-3">Peringkat</th>
                  <th class="px-5 py-3">Nama mahasiswa</th>
                  <th class="px-5 py-3 text-right">Kuasai %</th>
                  <th class="px-5 py-3 text-right">Total XP</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-[#F0EAE0]">
                <tr
                  v-for="row in leaderboardRows"
                  :key="row.id"
                  :class="
                    row.isCurrentUser
                      ? 'bg-[#FEF3C7]/70 font-bold'
                      : 'bg-white hover:bg-[#FFF9EE]/70'
                  "
                >
                  <td class="px-5 py-3.5 text-xs tabular-nums">
                    <span
                      class="inline-flex h-6 min-w-7 items-center justify-center rounded-full px-2 font-extrabold"
                      :class="
                        row.rank === 1
                          ? 'bg-[#FFD43B] text-[#1E1B2E] border border-[#1E1B2E]'
                          : row.rank <= 3
                            ? 'bg-[#EAE6FD] text-[#7C5CFF]'
                            : 'text-[#656178]'
                      "
                    >
                      #{{ row.rank }}
                    </span>
                  </td>
                  <td class="px-5 py-3.5 text-sm text-[#1E1B2E]">
                    <div class="flex items-center gap-2">
                      <span class="font-bold">{{ row.name }}</span>
                      <span
                        v-if="row.isCurrentUser"
                        class="rounded-full bg-[#7C5CFF] px-2 py-0.5 text-[10px] font-extrabold text-white"
                      >
                        Anda
                      </span>
                    </div>
                  </td>
                  <td class="px-5 py-3.5 text-right text-xs font-bold text-[#656178] tabular-nums">
                    {{ row.masteryPercent }}%
                  </td>
                  <td class="px-5 py-3.5 text-right text-sm font-extrabold text-[#1E1B2E] tabular-nums">
                    {{ row.total_score }}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <!-- Kartu Rekomendasi Latihan Berikutnya -->
        <section class="rounded-3xl border-2 border-[#1E1B2E] bg-[#7C5CFF] p-6 text-white shadow-[5px_5px_0_#1E1B2E]">
          <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p class="inline-flex items-center gap-1 text-[11px] font-extrabold uppercase tracking-wider text-[#FFD43B]">
                <Star class="h-3.5 w-3.5 fill-current" />
                <span>LATIHAN BERIKUTNYA</span>
              </p>
              <h2 class="mt-1.5 text-lg font-extrabold">
                #{{ recommendedNextHeuristic.number }} · {{ recommendedNextHeuristic.title }}
              </h2>
              <p class="mt-1 text-sm leading-relaxed text-white/85">
                {{
                  completedCount >= 10
                    ? 'Seluruh 10 heuristik telah Anda kuasai. Ulangi studi kasus mana saja untuk memantapkan pemahaman.'
                    : `Penguasaan prinsip ini masih ${heuristicMasteryMap[recommendedNextHeuristic.missionCode] ?? 0}%. Selesaikan simulasinya untuk menambah +100 XP.`
                }}
              </p>
            </div>

            <div class="flex flex-wrap items-center gap-2.5 sm:shrink-0">
              <button
                type="button"
                class="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border-2 border-[#1E1B2E] bg-[#FFD43B] px-5 py-2.5 text-xs font-extrabold text-[#1E1B2E] shadow-[2px_2px_0_#1E1B2E] transition-transform hover:-translate-y-0.5"
                @click="handleStartNewChallenge"
              >
                <span>Main Tantangan (10 Soal)</span>
                <ArrowRight class="h-4 w-4" :stroke-width="2.2" />
              </button>

              <button
                type="button"
                class="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border-2 border-[#1E1B2E] bg-white px-4 py-2.5 text-xs font-extrabold text-[#1E1B2E] shadow-[2px_2px_0_#1E1B2E] transition-transform hover:-translate-y-0.5"
                @click="goToRecommendedMission"
              >
                <span>Latihan #{{ recommendedNextHeuristic.number }}</span>
              </button>
            </div>
          </div>
        </section>

        <p v-if="currentUser" class="text-xs font-medium text-[#656178]">
          Masuk sebagai <strong class="font-bold text-[#1E1B2E]">{{ currentUser.name }}</strong> · Progres otomatis tersimpan ke akun Anda.
        </p>
      </div>
    </div>
  </div>
</template>
