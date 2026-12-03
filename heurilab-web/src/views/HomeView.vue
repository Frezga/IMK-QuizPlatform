<script setup>
import { computed } from "vue";
import { useRouter } from "vue-router";
import {
  ArrowRight,
  BookOpen,
  Heart,
  Trophy,
  Check,
  Sparkles,
  Zap,
  MousePointerClick,
} from "lucide-vue-next";
import { HEURISTICS_DATA, MISSIONS_DATA } from "@/data/missionsData";
import { useGameSession } from "@/composables/useGameSession";
import ProgressBar from "@/components/ui/ProgressBar.vue";

const router = useRouter();
const {
  currentUser,
  completedCount,
  heuristicMasteryMap,
  userBadges,
  totalScore,
  recommendedNextHeuristic,
  startChallengeSession,
} = useGameSession();

const currentLevel = computed(() => Math.floor(totalScore.value / 200) + 1);
const xpIntoLevel = computed(() => totalScore.value % 200);
const levelProgressPercent = computed(() =>
  Math.round((xpIntoLevel.value / 200) * 100),
);
const masteryPercent = computed(() =>
  Math.round((completedCount.value / 10) * 100),
);
const totalMissionsCount = computed(() => MISSIONS_DATA.length);

const PATH_PASTEL_TINTS = [
  "bg-[#DDF3FF] text-[#0369A1]",
  "bg-[#D8F8EC] text-[#047857]",
  "bg-[#FCE7F3] text-[#BE185D]",
  "bg-[#FFE8EC] text-[#BE123C]",
  "bg-[#FEF3C7] text-[#B45309]",
  "bg-[#E0E7FF] text-[#4338CA]",
  "bg-[#D8F8EC] text-[#047857]",
  "bg-[#FCE7F3] text-[#BE185D]",
  "bg-[#FFE8EC] text-[#BE123C]",
  "bg-[#FEF3C7] text-[#B45309]",
];

function handleStartChallenge() {
  startChallengeSession();
  router.push({ path: "/arena", query: { mode: "challenge" } });
}

function launchMission(missionCode) {
  router.push({
    path: "/arena",
    query: { mode: "practice", mission: missionCode },
  });
}
</script>

<template>
  <div class="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
    <!-- Hero Section -->
    <section class="grid items-center gap-8 pb-12 lg:grid-cols-12 lg:gap-10">
      <div class="lg:col-span-7">
        <h1
          class="mt-4 text-3xl font-extrabold tracking-tight text-[#1E1B2E] sm:text-4xl lg:text-[2.85rem] lg:leading-[1.16]"
        >
          Pelajari 10 Heuristik
          <span class="block sm:inline">
            lewat
            <span
              class="inline-block rounded-2xl bg-[#7C5CFF] px-3.5 py-0.5 text-white shadow-[3px_3px_0_#1E1B2E]"
            >
              simulasi
            </span>
          </span>
          <span> kasus nyata </span>
        </h1>

        <p
          class="mt-5 max-w-xl text-sm leading-relaxed text-[#656178] sm:text-base"
        >
          Uji kepekaan UX-mu lewat <strong>10 soal tantangan acak terstruktur</strong>
          yang mencakup seluruh 10 prinsip Jakob Nielsen dalam satu sesi singkat
          (±10 menit), atau pelajari teorinya secara bebas di perpustakaan materi.
        </p>

        <div class="mt-7 flex flex-wrap items-center gap-3.5">
          <button
            type="button"
            class="cta-challenge-btn group relative inline-flex cursor-pointer items-center gap-2.5 overflow-hidden rounded-full border-2 border-[#1E1B2E] bg-[#38BDF8] px-6 py-3 text-sm font-extrabold text-[#1E1B2E] shadow-[4px_4px_0_#1E1B2E] transition-colors hover:bg-[#58C9FA] active:translate-y-0.5"
            @click="handleStartChallenge"
          >
            <span
              class="cta-shine-sweep pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 bg-gradient-to-r from-transparent via-white/75 to-transparent"
              aria-hidden="true"
            />
            <span class="relative">Mulai Kuis Tantangan (10 Soal)</span>
            <ArrowRight class="cta-arrow-nudge relative h-4 w-4 transition-transform group-hover:translate-x-1" :stroke-width="2.5" />
          </button>

          <RouterLink
            to="/materi"
            class="inline-flex items-center gap-2 rounded-full border-2 border-[#1E1B2E] bg-white px-5 py-2.5 text-sm font-bold text-[#1E1B2E] shadow-[3px_3px_0_#1E1B2E] transition-transform hover:-translate-y-0.5 hover:bg-[#FFF3CC]"
          >
            <BookOpen class="h-4 w-4 text-[#7C5CFF]" :stroke-width="2.2" />
            <span>Jelajahi Materi</span>
          </RouterLink>
        </div>

        <!-- Ringkasan Pill Statistik -->
        <div class="mt-6 flex flex-wrap items-center gap-2">
          <span
            class="rounded-full bg-[#DDF3FF] px-3 py-1 text-xs font-bold text-[#0369A1]"
          >
            10 soal acak · 10 prinsip
          </span>
          <span
            class="rounded-full bg-[#D8F8EC] px-3 py-1 text-xs font-bold text-[#047857]"
          >
            {{ totalMissionsCount }} kasus latihan bebas
          </span>
          <span
            class="rounded-full bg-[#FEF3C7] px-3 py-1 text-xs font-bold text-[#B45309]"
          >
            6 badges instan
          </span>
        </div>
      </div>

      <!-- Panel Telemetry Belajar -->
      <div class="lg:col-span-5">
        <div
          class="rounded-3xl border-2 border-[#1E1B2E] bg-white p-6 shadow-[6px_6px_0_#7C5CFF]"
        >
          <div class="flex items-start justify-between gap-3">
            <div>
              <p
                class="text-[11px] font-extrabold uppercase tracking-wider text-[#656178]"
              >
                STATUS PEMBELAJARAN
              </p>
              <p class="mt-1 text-base font-extrabold text-[#1E1B2E]">
                {{ currentUser ? currentUser.name : "Mode Eksplorasi" }}
              </p>
              <p class="text-xs text-[#656178]">
                {{ currentUser ? "Progres tersinkron otomatis" : "Tanpa akun" }}
              </p>
            </div>
            <span
              class="inline-flex items-center gap-1 rounded-full bg-[#FFD43B] px-3 py-1 text-xs font-extrabold text-[#1E1B2E] tabular-nums shadow-[2px_2px_0_#1E1B2E]"
            >
              <Zap class="h-3.5 w-3.5 fill-current" />
              Level {{ currentLevel }}
            </span>
          </div>

          <!-- XP & Level Progress -->
          <div class="mt-5">
            <div class="flex items-baseline justify-between text-xs">
              <span class="font-extrabold text-[#1E1B2E] tabular-nums">
                {{ totalScore }} XP
              </span>
              <span class="font-medium text-[#656178] tabular-nums">
                {{ xpIntoLevel }}/200 ke Level {{ currentLevel + 1 }}
              </span>
            </div>
            <ProgressBar
              class="mt-2"
              height-class="h-2.5"
              :value="levelProgressPercent"
            />
          </div>

          <!-- 3 Pastel Metric Boxes -->
          <div class="mt-5 grid grid-cols-3 gap-2.5 text-center">
            <div class="rounded-2xl bg-[#DDF3FF] px-2 py-3">
              <p class="text-[11px] font-bold text-[#0369A1]">Materi</p>
              <p
                class="mt-0.5 text-base font-extrabold text-[#1E1B2E] tabular-nums"
              >
                {{ completedCount }}/10
              </p>
            </div>
            <div class="rounded-2xl bg-[#D8F8EC] px-2 py-3">
              <p class="text-[11px] font-bold text-[#047857]">Badges</p>
              <p
                class="mt-0.5 text-base font-extrabold text-[#1E1B2E] tabular-nums"
              >
                {{ userBadges.length }}/6
              </p>
            </div>
            <div class="rounded-2xl bg-[#FFE6E6] px-2 py-3">
              <p class="text-[11px] font-bold text-[#BE123C]">Nyawa</p>
              <div
                class="mt-1.5 flex items-center justify-center gap-1"
                aria-label="3 nyawa per misi"
              >
                <Heart
                  v-for="n in 3"
                  :key="n"
                  class="h-3.5 w-3.5 fill-[#FB7185] text-[#FB7185]"
                  :stroke-width="2"
                />
              </div>
            </div>
          </div>

          <!-- Jalur Belajar Matrix 01-10 -->
          <div class="mt-5 border-t border-[#F0EAE0] pt-4">
            <div class="flex items-center justify-between text-xs">
              <span class="font-bold text-[#1E1B2E]">Jalur belajar</span>
              <span class="font-bold text-[#656178] tabular-nums"
                >{{ masteryPercent }}% selesai</span
              >
            </div>

            <div class="mt-3 grid grid-cols-5 gap-2">
              <button
                v-for="(item, idx) in HEURISTICS_DATA"
                :key="item.number"
                type="button"
                :title="`#${item.number} · ${item.title}`"
                class="flex items-center justify-center gap-1 rounded-full py-1.5 text-xs font-extrabold tabular-nums transition-transform hover:-translate-y-0.5"
                :class="
                  (heuristicMasteryMap[item.missionCode] ?? 0) === 100
                    ? 'bg-[#20D49B] text-[#1E1B2E] border-2 border-[#1E1B2E]'
                    : item.number === recommendedNextHeuristic.number
                      ? 'bg-[#FFD43B] text-[#1E1B2E] border-2 border-[#1E1B2E]'
                      : PATH_PASTEL_TINTS[idx % PATH_PASTEL_TINTS.length]
                "
                @click="launchMission(item.missionCode)"
              >
                <Check
                  v-if="(heuristicMasteryMap[item.missionCode] ?? 0) === 100"
                  class="h-3 w-3"
                  :stroke-width="2.5"
                />
                <span>{{ item.number }}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Alur Belajarmu: 4 Colorful Cards -->
    <section class="pt-2">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <h2
          class="text-xl font-extrabold tracking-tight text-[#1E1B2E] sm:text-2xl"
        >
          Alur belajarmu
        </h2>
        <span
          class="rounded-full border-2 border-[#1E1B2E] bg-white px-3.5 py-1 text-xs font-bold text-[#1E1B2E]"
        >
          3 tahap evaluasi
        </span>
      </div>

      <div class="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <!-- Langkah 01 -->
        <div
          class="flex flex-col rounded-3xl border-2 border-[#1E1B2E] bg-white p-5 shadow-[4px_4px_0_#32B5F6]"
        >
          <div class="flex items-center justify-between">
            <span
              class="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#32B5F6] text-white shadow-2xs"
            >
              <BookOpen class="h-5 w-5" :stroke-width="2.2" />
            </span>
            <span
              class="rounded-full bg-[#DDF3FF] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#0369A1]"
            >
              LANGKAH 01
            </span>
          </div>
          <h3 class="mt-4 text-base font-extrabold leading-snug text-[#1E1B2E]">
            Baca ringkasan teori
          </h3>
          <p class="mt-1.5 text-xs leading-relaxed text-[#656178]">
            Pahami prinsip dasar serta indikator cacat antarmuka pada halaman
            Materi.
          </p>
        </div>

        <!-- Langkah 02 -->
        <div
          class="flex flex-col rounded-3xl border-2 border-[#1E1B2E] bg-white p-5 shadow-[4px_4px_0_#20D49B]"
        >
          <div class="flex items-center justify-between">
            <span
              class="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#20D49B] text-white shadow-2xs"
            >
              <MousePointerClick class="h-5 w-5" :stroke-width="2.2" />
            </span>
            <span
              class="rounded-full bg-[#D8F8EC] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#047857]"
            >
              LANGKAH 02
            </span>
          </div>
          <h3 class="mt-4 text-base font-extrabold leading-snug text-[#1E1B2E]">
            Coba &amp; tandai pelanggaran
          </h3>
          <p class="mt-1.5 text-xs leading-relaxed text-[#656178]">
            Jalankan prototipe di Arena, aktifkan Mode Tandai untuk memilih
            elemen bermasalah.
          </p>
        </div>

        <!-- Langkah 03 -->
        <div
          class="flex flex-col rounded-3xl border-2 border-[#1E1B2E] bg-white p-5 shadow-[4px_4px_0_#FF7BC3]"
        >
          <div class="flex items-center justify-between">
            <span
              class="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#FF7BC3] text-white shadow-2xs"
            >
              <Trophy class="h-5 w-5" :stroke-width="2.2" />
            </span>
            <span
              class="rounded-full bg-[#FCE7F3] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#BE185D]"
            >
              LANGKAH 03
            </span>
          </div>
          <h3 class="mt-4 text-base font-extrabold leading-snug text-[#1E1B2E]">
            Konfirmasi &amp; raih XP
          </h3>
          <p class="mt-1.5 text-xs leading-relaxed text-[#656178]">
            Kirim jawabanmu, dapatkan umpan balik perbaikan desain, XP, dan
            lencana.
          </p>
        </div>

        <!-- Kartu Mode Tantangan (Jalur Utama) -->
        <div
          class="flex flex-col justify-between rounded-3xl border-2 border-[#1E1B2E] bg-[#F7F4FF] p-5 shadow-[4px_4px_0_#7C5CFF]"
        >
          <div>
            <p
              class="inline-flex items-center gap-1 rounded-full bg-[#EAE6FD] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#5B3DF5]"
            >
              <Sparkles class="h-3 w-3 text-[#7C5CFF]" />
              <span>MODE TANTANGAN</span>
            </p>
            <h3
              class="mt-3 text-base font-extrabold leading-snug text-[#1E1B2E]"
            >
              10 Soal Acak Terstruktur
            </h3>
            <p
              class="mt-1.5 text-xs leading-relaxed text-[#656178]"
            >
              1 kasus acak dari setiap prinsip #01–#10 dengan 3 nyawa bonus, XP
              dinamis, dan 6 badges yang bisa diraih dalam 1 sesi main.
            </p>
          </div>

          <button
            type="button"
            class="mt-4 inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-full border-2 border-[#1E1B2E] bg-[#FFD43B] px-4 py-2 text-xs font-extrabold text-[#1E1B2E] shadow-[2px_2px_0_#1E1B2E] transition-transform hover:-translate-y-0.5"
            @click="handleStartChallenge"
          >
            <span>Mulai Tantangan</span>
            <ArrowRight class="h-3.5 w-3.5" :stroke-width="2.25" />
          </button>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
@keyframes ctaFloat {
  0%,
  100% {
    transform: translateY(0) scale(1);
    box-shadow: 4px 4px 0 #1e1b2e;
  }
  50% {
    transform: translateY(-6px) scale(1.02);
    box-shadow: 6px 9px 0 #1e1b2e;
  }
}

@keyframes ctaShine {
  0% {
    transform: translateX(-140%) skewX(-20deg);
  }
  55%,
  100% {
    transform: translateX(360%) skewX(-20deg);
  }
}

@keyframes ctaArrowNudge {
  0%,
  100% {
    transform: translateX(0);
  }
  50% {
    transform: translateX(5px);
  }
}

.cta-challenge-btn {
  animation: ctaFloat 1.8s ease-in-out infinite;
  will-change: transform;
}

.cta-challenge-btn:hover {
  animation-play-state: paused;
  transform: translateY(-5px) scale(1.02);
  box-shadow: 6px 8px 0 #1e1b2e;
}

.cta-shine-sweep {
  animation: ctaShine 2.4s ease-in-out infinite;
  will-change: transform;
}

.cta-arrow-nudge {
  animation: ctaArrowNudge 1.1s ease-in-out infinite;
}
</style>
