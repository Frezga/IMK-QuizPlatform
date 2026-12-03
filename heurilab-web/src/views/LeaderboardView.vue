<script setup>
import { computed, onMounted, ref } from "vue";
import { useRouter } from "vue-router";
import { Lock, Trophy, ArrowRight, Star } from "lucide-vue-next";
import { BADGES_CATALOG, HEURISTICS_DATA } from "@/data/missionsData";
import { BADGE_ICONS } from "@/lib/badgeIcons";
import { useGameSession } from "@/composables/useGameSession";
import ProgressBar from "@/components/ui/ProgressBar.vue";
import UserProfileModal from "@/components/common/UserProfileModal.vue";

const router = useRouter();
const {
  currentUser,
  completedCount,
  heuristicMasteryMap,
  userBadges,
  totalScore,
  recommendedNextHeuristic,
  startChallengeSession,
  fetchClassLeaderboard,
} = useGameSession();

const leaderboardRows = ref([]);
const isLoadingLeaderboard = ref(true);
const profileModalOpen = ref(false);
const selectedUserProfile = ref(null);

const currentLevel = computed(() => Math.floor(totalScore.value / 200) + 1);

const badgeIcons = BADGE_ICONS;

async function loadLeaderboard() {
  isLoadingLeaderboard.value = true;
  try {
    leaderboardRows.value = await fetchClassLeaderboard();
  } finally {
    isLoadingLeaderboard.value = false;
  }
}

onMounted(() => {
  loadLeaderboard();
});

function isBadgeUnlocked(badgeId) {
  return userBadges.value.includes(badgeId);
}

function goToRecommendedMission() {
  const target = recommendedNextHeuristic.value;
  router.push({
    path: "/arena",
    query: { mode: "practice", mission: target.missionCode },
  });
}

function handleStartNewChallenge() {
  startChallengeSession();
  router.push({ path: "/arena", query: { mode: "challenge" } });
}

function openUserProfile(row) {
  selectedUserProfile.value = row;
  profileModalOpen.value = true;
}
</script>

<template>
  <div class="mx-auto max-w-7xl px-4 py-4 sm:px-6 sm:py-5">
    <!-- Header Halaman & Ringkasan Metrik -->
    <div
      class="flex flex-col gap-2.5 pb-3 lg:flex-row lg:items-center lg:justify-between"
    >
      <div class="flex flex-wrap items-center gap-3">
        <div>
          <span
            class="inline-flex items-center gap-1.5 rounded-full bg-[#E0E7FF] px-3 py-0.5 text-[11px] font-extrabold text-[#4338CA]"
          >
            <Trophy class="h-3 w-3" />
            <span>LAPORAN PENCAPAIAN &amp; PERINGKAT</span>
          </span>
          <div class="mt-1.5 flex flex-wrap items-center gap-2.5">
            <h1
              class="text-xl font-extrabold tracking-tight text-[#1E1B2E] sm:text-2xl"
            >
              Progres &amp;
              <span
                class="inline-block rounded-xl bg-[#FFD43B] px-2.5 py-0.5 text-[#1E1B2E] shadow-[2px_2px_0_#1E1B2E]"
              >
                Papan Peringkat
              </span>
            </h1>
            <span
              v-if="currentUser"
              class="rounded-full border border-[#DDD3C0] bg-white px-3 py-1 text-[11px] font-semibold text-[#656178]"
            >
              Masuk sebagai
              <strong class="font-bold text-[#1E1B2E]">{{
                currentUser.name
              }}</strong>
            </span>
          </div>
        </div>
      </div>

      <div class="grid grid-cols-3 gap-2.5">
        <div
          class="rounded-2xl border-2 border-[#1E1B2E] bg-[#FFE678] px-3.5 py-2 text-center shadow-[3px_3px_0_#1E1B2E]"
        >
          <p class="text-[10px] font-bold text-[#1E1B2E]">Total XP</p>
          <p
            class="mt-0.5 text-sm font-extrabold text-[#1E1B2E] tabular-nums sm:text-base"
          >
            {{ totalScore }}
          </p>
        </div>
        <div
          class="rounded-2xl border-2 border-[#1E1B2E] bg-[#DDF3FF] px-3.5 py-2 text-center shadow-[3px_3px_0_#1E1B2E]"
        >
          <p class="text-[10px] font-bold text-[#0369A1]">Level</p>
          <p
            class="mt-0.5 text-sm font-extrabold text-[#1E1B2E] tabular-nums sm:text-base"
          >
            Lv.{{ currentLevel }}
          </p>
        </div>
        <div
          class="rounded-2xl border-2 border-[#1E1B2E] bg-[#D8F8EC] px-3.5 py-2 text-center shadow-[3px_3px_0_#1E1B2E]"
        >
          <p class="text-[10px] font-bold text-[#047857]">Dikuasai</p>
          <p
            class="mt-0.5 text-sm font-extrabold text-[#1E1B2E] tabular-nums sm:text-base"
          >
            {{ completedCount }}/10
          </p>
        </div>
      </div>
    </div>

    <!-- Layout Bento 2 Kolom Seimbang agar seluruh card langsung terlihat tanpa scroll panjang -->
    <div class="grid gap-3.5 lg:grid-cols-12 lg:items-start">
      <!-- Kolom Kiri (Leaderboard + Badges Pencapaian) -->
      <div class="flex flex-col gap-3.5 lg:col-span-7">
        <!-- Leaderboard Kelas IMK -->
        <section
          class="overflow-hidden rounded-3xl border-2 border-[#1E1B2E] bg-white shadow-[5px_5px_0_#7C5CFF]"
        >
          <div
            class="flex items-center justify-between border-b border-[#EDE3D2] px-4 py-2.5"
          >
            <div class="flex items-center gap-2">
              <span
                class="flex h-6 w-6 items-center justify-center rounded-lg bg-[#FFD43B] text-[#1E1B2E]"
              >
                <Trophy class="h-3.5 w-3.5" :stroke-width="2.2" />
              </span>
              <h2 class="text-sm font-extrabold text-[#1E1B2E]">
                Leaderboard Kelas IMK
              </h2>
            </div>
            <span class="text-[11px] font-semibold text-[#656178]"
              >Klik nama untuk lihat profil</span
            >
          </div>

          <div
            v-if="isLoadingLeaderboard"
            class="p-5 text-center text-xs text-[#656178]"
          >
            Memuat data peringkat kelas...
          </div>

          <div
            v-else-if="leaderboardRows.length === 0"
            class="px-5 py-8 text-center"
          >
            <p class="text-xs font-extrabold text-[#1E1B2E]">
              Belum ada peserta di papan peringkat.
            </p>
            <p class="mt-1 text-[11px] text-[#656178]">
              Masuk akun dan selesaikan misi atau kuis tantangan untuk mulai mencatat XP.
            </p>
          </div>

          <div v-else class="max-h-[225px] overflow-x-auto overflow-y-auto">
            <table class="w-full border-collapse text-left text-sm">
              <thead class="sticky top-0 z-10">
                <tr
                  class="border-b border-[#EDE3D2] bg-[#FFF9EE] text-[11px] font-extrabold text-[#656178]"
                >
                  <th class="px-4 py-2">Peringkat</th>
                  <th class="px-4 py-2">Nama mahasiswa</th>
                  <th class="px-4 py-2 text-right">Kuasai %</th>
                  <th class="px-4 py-2 text-right">Total XP</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-[#F0EAE0]">
                <tr
                  v-for="row in leaderboardRows"
                  :key="row.id"
                  tabindex="0"
                  role="button"
                  :aria-label="`Lihat profil ${row.name}`"
                  class="cursor-pointer transition-colors"
                  :class="
                    row.isCurrentUser
                      ? 'bg-[#FEF3C7]/70 font-bold hover:bg-[#FEF3C7]'
                      : 'bg-white hover:bg-[#F7F4FF]'
                  "
                  @click="openUserProfile(row)"
                  @keydown.enter.prevent="openUserProfile(row)"
                  @keydown.space.prevent="openUserProfile(row)"
                >
                  <td class="px-4 py-2 text-xs tabular-nums">
                    <span
                      class="inline-flex h-6 min-w-7 items-center justify-center rounded-full px-2 font-extrabold"
                      :class="
                        row.rank === 1
                          ? 'border border-[#1E1B2E] bg-[#FFD43B] text-[#1E1B2E]'
                          : row.rank <= 3
                            ? 'bg-[#EAE6FD] text-[#7C5CFF]'
                            : 'text-[#656178]'
                      "
                    >
                      #{{ row.rank }}
                    </span>
                  </td>
                  <td class="px-4 py-2 text-xs text-[#1E1B2E] sm:text-sm">
                    <div class="flex items-center gap-2">
                      <span class="font-bold">{{ row.name }}</span>
                      <span
                        v-if="row.isCurrentUser"
                        class="rounded-full bg-[#7C5CFF] px-2 py-0.5 text-[10px] font-extrabold text-white"
                      >
                        Kamu
                      </span>
                    </div>
                  </td>
                  <td
                    class="px-4 py-2 text-right text-xs font-bold text-[#656178] tabular-nums"
                  >
                    {{ row.masteryPercent }}%
                  </td>
                  <td
                    class="px-4 py-2 text-right text-xs font-extrabold text-[#1E1B2E] tabular-nums sm:text-sm"
                  >
                    {{ row.total_score }}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <!-- Badges Pencapaian (Balanced 3x2 with prominent icons) -->
        <section
          class="rounded-3xl border-2 border-[#1E1B2E] bg-white p-4 shadow-[5px_5px_0_#FFD43B]"
        >
          <div
            class="flex items-center justify-between border-b border-[#F0EAE0] pb-2.5"
          >
            <h2 class="text-sm font-extrabold text-[#1E1B2E]">
              Badges Pencapaian
            </h2>
            <span
              class="rounded-full bg-[#FFE678] px-2.5 py-0.5 text-[11px] font-extrabold text-[#1E1B2E] tabular-nums"
            >
              {{ userBadges.length }}/{{ BADGES_CATALOG.length }} Terbuka
            </span>
          </div>

          <div class="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
            <div
              v-for="badge in BADGES_CATALOG"
              :key="badge.id"
              class="flex flex-col items-center justify-start rounded-2xl border-2 p-3 text-center transition-transform hover:-translate-y-0.5"
              :class="
                isBadgeUnlocked(badge.id)
                  ? 'border-[#1E1B2E] bg-[#FFF9EE] shadow-[2px_2px_0_#7C5CFF]'
                  : 'border-dashed border-[#D6CFE2] bg-[#FAF7F2] opacity-80'
              "
            >
              <span
                class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2"
                :class="
                  isBadgeUnlocked(badge.id)
                    ? [
                        'border-[#1E1B2E] text-[#1E1B2E] shadow-[2px_2px_0_#1E1B2E]',
                        badge.colorAccent || 'bg-[#7C5CFF]',
                      ]
                    : 'border-[#E5DEC9] bg-white text-[#8E89A0]'
                "
              >
                <component
                  :is="
                    isBadgeUnlocked(badge.id)
                      ? badgeIcons[badge.icon] || badgeIcons.Award
                      : Lock
                  "
                  class="h-5 w-5"
                  :stroke-width="2.2"
                />
              </span>

              <p
                class="mt-2 text-xs font-extrabold leading-tight text-[#1E1B2E]"
              >
                {{ badge.name }}
              </p>
              <p
                class="mt-1 text-[11px] font-semibold leading-snug text-[#4A465C]"
              >
                {{
                  isBadgeUnlocked(badge.id)
                    ? badge.description
                    : badge.unlockHint
                }}
              </p>
            </div>
          </div>
        </section>
      </div>

      <!-- Kolom Kanan (Progres 10 Heuristik 2-Kolom Kompak + Rekomendasi Latihan) -->
      <div class="flex flex-col gap-3.5 lg:col-span-5">
        <!-- Progres Penguasaan 10 Heuristik -->
        <section
          class="rounded-3xl border-2 border-[#1E1B2E] bg-white p-3.5 shadow-[5px_5px_0_#20D49B]"
        >
          <div
            class="flex items-center justify-between border-b border-[#F0EAE0] pb-2"
          >
            <h2 class="text-sm font-extrabold text-[#1E1B2E]">
              Progres 10 Heuristik
            </h2>
            <span
              class="rounded-full bg-[#F5F2EB] px-2.5 py-0.5 text-[11px] font-bold text-[#656178] tabular-nums"
            >
              0%–100%
            </span>
          </div>

          <div class="mt-2.5 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
            <div
              v-for="item in HEURISTICS_DATA"
              :key="item.number"
              class="rounded-xl border border-[#EDE3D2] bg-[#FFFDF9] px-2.5 py-1.5"
            >
              <div class="flex items-center justify-between gap-1.5 text-xs">
                <span
                  class="rounded-md bg-[#EAE6FD] px-1.5 py-0.5 text-[10px] font-extrabold text-[#7C5CFF] tabular-nums"
                >
                  #{{ item.number }}
                </span>
                <span
                  class="text-[11px] font-extrabold text-[#1E1B2E] tabular-nums"
                >
                  {{ heuristicMasteryMap[item.missionCode] ?? 0 }}%
                </span>
              </div>

              <p
                class="mt-0.5 truncate text-[11px] font-bold text-[#1E1B2E]"
                :title="item.title"
              >
                {{ item.title }}
              </p>

              <ProgressBar
                class="mt-1"
                height-class="h-1.5"
                fill-class="bg-[#20D49B]"
                :value="heuristicMasteryMap[item.missionCode] ?? 0"
              />
            </div>
          </div>
        </section>

        <!-- Kartu Rekomendasi Latihan Berikutnya -->
        <section
          class="rounded-3xl border-2 border-[#1E1B2E] bg-[#7C5CFF] p-4 text-white shadow-[5px_5px_0_#1E1B2E]"
        >
          <div>
            <p
              class="inline-flex items-center gap-1 text-[11px] font-extrabold uppercase tracking-wider text-[#FFD43B]"
            >
              <Star class="h-3.5 w-3.5 fill-current" />
              <span>LATIHAN BERIKUTNYA</span>
            </p>
            <h2 class="mt-1 text-base font-extrabold leading-snug">
              #{{ recommendedNextHeuristic.number }} ·
              {{ recommendedNextHeuristic.title }}
            </h2>
            <p class="mt-1 text-xs leading-relaxed text-white/85">
              {{
                completedCount >= 10
                  ? "Seluruh 10 heuristik telah Kamu kuasai. Ulangi studi kasus mana saja untuk memantapkan pemahaman."
                  : `Penguasaan prinsip ini masih ${heuristicMasteryMap[recommendedNextHeuristic.missionCode] ?? 0}%. Selesaikan simulasinya untuk menambah +100 XP.`
              }}
            </p>
          </div>

          <div class="mt-4 flex flex-wrap items-center gap-2">
            <button
              type="button"
              class="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full border-2 border-[#1E1B2E] bg-[#FFD43B] px-4 py-2 text-xs font-extrabold text-[#1E1B2E] shadow-[2px_2px_0_#1E1B2E] transition-transform hover:-translate-y-0.5"
              @click="handleStartNewChallenge"
            >
              <span>Main Tantangan (10 Soal)</span>
              <ArrowRight class="h-3.5 w-3.5" :stroke-width="2.2" />
            </button>

            <button
              type="button"
              class="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full border-2 border-[#1E1B2E] bg-white px-4 py-2 text-xs font-extrabold text-[#1E1B2E] shadow-[2px_2px_0_#1E1B2E] transition-transform hover:-translate-y-0.5"
              @click="goToRecommendedMission"
            >
              <span>Latihan #{{ recommendedNextHeuristic.number }}</span>
            </button>
          </div>
        </section>
      </div>
    </div>

    <!-- Modal Profil & Achievement Peserta Leaderboard -->
    <UserProfileModal
      :is-open="profileModalOpen"
      :user="selectedUserProfile"
      @close="profileModalOpen = false"
    />
  </div>
</template>
