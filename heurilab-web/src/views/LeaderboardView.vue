<script setup>
import { computed, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import {
  Award,
  Crown,
  Eye,
  Lock,
  SearchCheck,
  ShieldAlert,
  Trophy,
  Zap,
  ArrowRight,
} from 'lucide-vue-next'
import { BADGES_CATALOG, HEURISTICS_DATA } from '@/data/missionsData'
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
  fetchClassLeaderboard,
} = useGameSession()

const leaderboardRows = ref([])
const isLoadingLeaderboard = ref(true)

const currentLevel = computed(() => Math.floor(totalScore.value / 200) + 1)

const badgeIcons = {
  SearchCheck,
  ShieldAlert,
  Award,
  Eye,
  Zap,
  Crown,
}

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
    query: { mission: target.missionCode },
  })
}
</script>

<template>
  <div class="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
    <!-- Header Halaman & Ringkasan Metrik -->
    <div class="flex flex-col gap-5 border-b border-[#E5E5E0] pb-7 lg:flex-row lg:items-end lg:justify-between">
      <div>
        <p class="text-xs font-semibold uppercase tracking-[0.14em] text-[#526B58]">
          LAPORAN PENCAPAIAN &amp; PERINGKAT
        </p>
        <h1 class="mt-2 text-2xl font-bold tracking-tight text-[#20211F] sm:text-3xl">
          Progres Penguasaan &amp; Papan Peringkat
        </h1>
      </div>

      <div class="grid grid-cols-3 divide-x divide-[#E5E5E0] rounded-lg border border-[#E5E5E0] bg-[#FFFFFF]">
        <div class="px-4 py-2.5">
          <p class="text-[11px] font-medium text-[#777873]">Total XP</p>
          <p class="mt-0.5 text-base font-bold text-[#526B58] tabular-nums">
            {{ totalScore }}
          </p>
        </div>
        <div class="px-4 py-2.5">
          <p class="text-[11px] font-medium text-[#777873]">Level</p>
          <p class="mt-0.5 text-base font-bold text-[#20211F] tabular-nums">
            Lv.{{ currentLevel }}
          </p>
        </div>
        <div class="px-4 py-2.5">
          <p class="text-[11px] font-medium text-[#777873]">Dikuasai</p>
          <p class="mt-0.5 text-base font-bold text-[#20211F] tabular-nums">
            {{ completedCount }}/10
          </p>
        </div>
      </div>
    </div>

    <!-- Layout 2 Kolom -->
    <div class="mt-8 grid gap-6 lg:grid-cols-12">
      <!-- Kolom Kiri -->
      <div class="space-y-6 lg:col-span-5">
        <!-- Progres Penguasaan 10 Heuristik -->
        <section class="rounded-lg border border-[#E5E5E0] bg-[#FFFFFF] p-5">
          <div class="flex items-center justify-between border-b border-[#E5E5E0] pb-3.5">
            <h2 class="text-sm font-bold text-[#20211F]">
              Progres Penguasaan 10 Heuristik
            </h2>
            <span class="text-xs font-medium text-[#777873] tabular-nums">0%–100%</span>
          </div>

          <div class="mt-4 divide-y divide-[#E5E5E0]">
            <div
              v-for="item in HEURISTICS_DATA"
              :key="item.number"
              class="py-3 first:pt-0 last:pb-0"
            >
              <div class="flex items-center justify-between gap-2 text-xs">
                <div class="flex min-w-0 items-center gap-2">
                  <span class="font-bold text-[#526B58] tabular-nums">
                    #{{ item.number }}
                  </span>
                  <span class="truncate font-medium text-[#20211F]">
                    {{ item.title }}
                  </span>
                </div>
                <span class="shrink-0 font-bold text-[#20211F] tabular-nums">
                  {{ heuristicMasteryMap[item.missionCode] ?? 0 }}%
                </span>
              </div>

              <ProgressBar
                class="mt-2"
                :value="heuristicMasteryMap[item.missionCode] ?? 0"
              />
            </div>
          </div>
        </section>

        <!-- Badges Pencapaian (6 Slot Minimalis Geometris) -->
        <section class="rounded-lg border border-[#E5E5E0] bg-[#FFFFFF] p-5">
          <div class="flex items-center justify-between border-b border-[#E5E5E0] pb-3.5">
            <h2 class="text-sm font-bold text-[#20211F]">Badges Pencapaian</h2>
            <span class="text-xs font-semibold text-[#526B58] tabular-nums">
              {{ userBadges.length }}/{{ BADGES_CATALOG.length }} Terbuka
            </span>
          </div>

          <div class="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
            <div
              v-for="badge in BADGES_CATALOG"
              :key="badge.id"
              class="flex flex-col justify-between rounded-md border p-3 transition-colors"
              :class="
                isBadgeUnlocked(badge.id)
                  ? 'border-[#526B58]/40 bg-[#FFFFFF]'
                  : 'border-dashed border-[#E5E5E0] bg-[#F7F7F4] opacity-75'
              "
            >
              <div class="flex items-center justify-between">
                <span
                  class="flex h-8 w-8 items-center justify-center rounded border"
                  :class="
                    isBadgeUnlocked(badge.id)
                      ? 'border-[#526B58] bg-[#526B58] text-white'
                      : 'border-[#E5E5E0] bg-[#FFFFFF] text-[#777873]'
                  "
                >
                  <component
                    :is="isBadgeUnlocked(badge.id) ? badgeIcons[badge.icon] : Lock"
                    class="h-4 w-4"
                    :stroke-width="1.75"
                  />
                </span>
              </div>

              <div class="mt-3">
                <p class="text-xs font-bold text-[#20211F]">
                  {{ badge.name }}
                </p>
                <p class="mt-1 text-[11px] leading-snug text-[#777873]">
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
        <section class="overflow-hidden rounded-lg border border-[#E5E5E0] bg-[#FFFFFF]">
          <div class="flex items-center justify-between border-b border-[#E5E5E0] px-5 py-4">
            <div class="flex items-center gap-2">
              <Trophy class="h-4 w-4 text-[#526B58]" :stroke-width="1.75" />
              <h2 class="text-sm font-bold text-[#20211F]">Leaderboard Kelas IMK</h2>
            </div>
            <span class="text-xs text-[#777873]">Urutan XP Tertinggi</span>
          </div>

          <div v-if="isLoadingLeaderboard" class="p-6 text-center text-xs text-[#777873]">
            Memuat data peringkat kelas...
          </div>

          <div v-else class="overflow-x-auto">
            <table class="w-full border-collapse text-left text-sm">
              <thead>
                <tr class="border-b border-[#E5E5E0] bg-[#F7F7F4] text-xs font-semibold text-[#777873]">
                  <th class="px-5 py-3">Peringkat</th>
                  <th class="px-5 py-3">Nama mahasiswa</th>
                  <th class="px-5 py-3 text-right">Kuasai %</th>
                  <th class="px-5 py-3 text-right">Total XP</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-[#E5E5E0]">
                <tr
                  v-for="row in leaderboardRows"
                  :key="row.id"
                  :class="
                    row.isCurrentUser
                      ? 'bg-[#EAE6DA]/55 font-semibold'
                      : 'bg-[#FFFFFF] hover:bg-[#F7F7F4]'
                  "
                >
                  <td class="px-5 py-3.5 text-xs tabular-nums">
                    <span
                      class="inline-flex h-6 min-w-6 items-center justify-center rounded px-1.5 font-bold"
                      :class="
                        row.rank === 1
                          ? 'bg-[#526B58] text-white'
                          : row.rank <= 3
                            ? 'bg-[#EAE6DA] text-[#20211F]'
                            : 'text-[#777873]'
                      "
                    >
                      #{{ row.rank }}
                    </span>
                  </td>
                  <td class="px-5 py-3.5 text-sm text-[#20211F]">
                    <div class="flex items-center gap-2">
                      <span>{{ row.name }}</span>
                      <span
                        v-if="row.isCurrentUser"
                        class="rounded bg-[#526B58] px-1.5 py-0.5 text-[10px] font-semibold text-white"
                      >
                        Anda
                      </span>
                    </div>
                  </td>
                  <td class="px-5 py-3.5 text-right text-xs text-[#777873] tabular-nums">
                    {{ row.masteryPercent }}%
                  </td>
                  <td class="px-5 py-3.5 text-right text-sm font-bold text-[#20211F] tabular-nums">
                    {{ row.total_score }}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <!-- Kartu Rekomendasi Latihan Berikutnya -->
        <section class="rounded-lg border border-[#526B58]/40 bg-[#EAE6DA]/55 p-6">
          <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p class="text-[11px] font-semibold uppercase tracking-wider text-[#526B58]">
                LATIHAN BERIKUTNYA
              </p>
              <h2 class="mt-1.5 text-lg font-bold text-[#20211F]">
                #{{ recommendedNextHeuristic.number }} · {{ recommendedNextHeuristic.title }}
              </h2>
              <p class="mt-1 text-sm leading-relaxed text-[#777873]">
                {{
                  completedCount >= 10
                    ? 'Seluruh 10 heuristik telah Anda kuasai. Ulangi studi kasus mana saja untuk memantapkan pemahaman.'
                    : `Penguasaan prinsip ini masih ${heuristicMasteryMap[recommendedNextHeuristic.missionCode] ?? 0}%. Selesaikan simulasinya untuk menambah +100 XP.`
                }}
              </p>
            </div>

            <button
              type="button"
              class="inline-flex shrink-0 items-center justify-center gap-2 rounded-md bg-[#526B58] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#3F5444]"
              @click="goToRecommendedMission"
            >
              <span>Mulai Latihan Ini</span>
              <ArrowRight class="h-4 w-4" :stroke-width="1.75" />
            </button>
          </div>
        </section>

        <p v-if="currentUser" class="text-xs text-[#777873]">
          Masuk sebagai <strong class="text-[#20211F]">{{ currentUser.name }}</strong> · Progres otomatis tersimpan ke akun Anda.
        </p>
      </div>
    </div>
  </div>
</template>
