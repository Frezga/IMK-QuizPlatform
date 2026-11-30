<script setup>
import { computed } from "vue";
import { useRouter } from "vue-router";
import { ArrowRight, BookOpen, Heart, Trophy, Check } from "lucide-vue-next";
import { HEURISTICS_DATA } from "@/data/missionsData";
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
} = useGameSession();

const currentLevel = computed(() => Math.floor(totalScore.value / 200) + 1);
const xpIntoLevel = computed(() => totalScore.value % 200);
const levelProgressPercent = computed(() =>
  Math.round((xpIntoLevel.value / 200) * 100),
);
const masteryPercent = computed(() =>
  Math.round((completedCount.value / 10) * 100),
);

function launchMission(missionCode) {
  router.push({ path: "/arena", query: { mission: missionCode } });
}
</script>

<template>
  <div class="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
    <!-- Hero Section: Asymmetric Swiss Editorial Grid -->
    <section
      class="grid items-start gap-8 border-b border-[#E5E5E0] pb-10 lg:grid-cols-12 lg:gap-10"
    >
      <div class="lg:col-span-7">
        <p
          class="text-xs font-semibold uppercase tracking-[0.14em] text-[#526B58]"
        >
          LABORATORIUM USABILITY HEURISTICS
        </p>

        <h1
          class="mt-3 text-3xl font-bold tracking-tight text-[#20211F] sm:text-4xl lg:text-[2.5rem] lg:leading-[1.14]"
        >
          Kuasai 10 Usability Heuristics Lewat Simulasi Kasus
        </h1>

        <p
          class="mt-4 max-w-xl text-sm leading-relaxed text-[#777873] sm:text-base"
        >
          Pilih materi prinsip usability Jakob Nielsen, uji prototipe antarmuka
          secara langsung, dan tandai elemen yang melanggar kaidah desain.
        </p>

        <div class="mt-7 flex flex-wrap items-center gap-3">
          <RouterLink
            to="/materi"
            class="inline-flex items-center gap-2 rounded-md bg-[#526B58] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#3F5444]"
          >
            <BookOpen class="h-4 w-4" :stroke-width="1.75" />
            <span>Jelajahi Materi 10 Heuristik</span>
            <ArrowRight class="h-4 w-4" :stroke-width="1.75" />
          </RouterLink>

          <button
            type="button"
            class="inline-flex items-center gap-2 rounded-md border border-[#E5E5E0] bg-[#FFFFFF] px-4 py-2.5 text-sm font-medium text-[#20211F] transition-colors hover:border-[#526B58] hover:text-[#526B58]"
            @click="launchMission(recommendedNextHeuristic.missionCode)"
          >
            <span
              >Langsung ke Arena (#{{ recommendedNextHeuristic.number }})</span
            >
          </button>
        </div>
      </div>

      <!-- Panel Telemetry Belajar (Level, XP, Lives, Learning Path 01-10) -->
      <div class="lg:col-span-5">
        <div class="rounded-lg border border-[#E5E5E0] bg-[#FFFFFF] p-5">
          <div
            class="flex items-center justify-between border-b border-[#E5E5E0] pb-3.5"
          >
            <div>
              <p
                class="text-[11px] font-semibold uppercase tracking-wider text-[#777873]"
              >
                STATUS PEMBELAJAR
              </p>
              <p class="mt-0.5 text-sm font-bold text-[#20211F]">
                {{
                  currentUser
                    ? currentUser.name
                    : "Mode Eksplorasi (Tanpa Akun)"
                }}
              </p>
            </div>
            <span
              class="rounded bg-[#EAE6DA] px-2.5 py-1 text-xs font-bold text-[#20211F] tabular-nums"
            >
              Level {{ currentLevel }}
            </span>
          </div>

          <!-- XP & Level Progress -->
          <div class="mt-4">
            <div class="flex items-baseline justify-between text-xs">
              <span class="font-semibold text-[#20211F] tabular-nums">
                {{ totalScore }} XP
              </span>
              <span class="text-[#777873] tabular-nums">
                {{ xpIntoLevel }}/200 XP ke Level {{ currentLevel + 1 }}
              </span>
            </div>
            <ProgressBar class="mt-2" :value="levelProgressPercent" />
          </div>

          <!-- Ringkasan Angka (Mastery, Badges, Lives) -->
          <div
            class="mt-4 grid grid-cols-3 divide-x divide-[#E5E5E0] rounded-md border border-[#E5E5E0] bg-[#F7F7F4] py-2.5 text-center"
          >
            <div class="px-2">
              <p class="text-[11px] text-[#777873]">Materi</p>
              <p class="mt-0.5 text-sm font-bold text-[#20211F] tabular-nums">
                {{ completedCount }}/10
              </p>
            </div>
            <div class="px-2">
              <p class="text-[11px] text-[#777873]">Badges</p>
              <p class="mt-0.5 text-sm font-bold text-[#20211F] tabular-nums">
                {{ userBadges.length }}/6
              </p>
            </div>
            <div class="px-2">
              <p class="text-[11px] text-[#777873]">Nyawa / Misi</p>
              <div
                class="mt-1 flex items-center justify-center gap-0.5"
                aria-label="3 nyawa per misi"
              >
                <Heart
                  v-for="n in 3"
                  :key="n"
                  class="h-3.5 w-3.5 fill-[#B93829] text-[#B93829]"
                  :stroke-width="1.75"
                />
              </div>
            </div>
          </div>

          <!-- Learning Path 10 Heuristics Matrix -->
          <div class="mt-4 border-t border-[#E5E5E0] pt-4">
            <div class="flex items-center justify-between text-xs">
              <span class="font-semibold text-[#20211F]"
                >Jalur Belajar (01–10)</span
              >
              <span class="font-medium text-[#526B58] tabular-nums"
                >{{ masteryPercent }}% Selesai</span
              >
            </div>

            <div class="mt-2.5 grid grid-cols-5 gap-1.5">
              <button
                v-for="item in HEURISTICS_DATA"
                :key="item.number"
                type="button"
                :title="`#${item.number} · ${item.title}`"
                class="flex items-center justify-center gap-1 rounded border py-1.5 text-xs font-semibold tabular-nums transition-colors"
                :class="
                  (heuristicMasteryMap[item.missionCode] ?? 0) === 100
                    ? 'border-[#526B58] bg-[#526B58] text-white'
                    : 'border-[#E5E5E0] bg-[#F7F7F4] text-[#777873] hover:border-[#526B58] hover:text-[#20211F]'
                "
                @click="launchMission(item.missionCode)"
              >
                <Check
                  v-if="(heuristicMasteryMap[item.missionCode] ?? 0) === 100"
                  class="h-3 w-3"
                  :stroke-width="2.25"
                />
                <span>{{ item.number }}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Editorial Lower Section: Alur Metode + Rekomendasi -->
    <section class="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-10">
      <!-- Alur Metode Inspeksi (Editorial List, bukan card bertumpuk) -->
      <div class="lg:col-span-7">
        <div class="flex items-baseline justify-between">
          <h2 class="text-base font-bold tracking-tight text-[#20211F]">
            Alur Belajarmu
          </h2>
          <span class="text-xs font-medium text-[#777873]"
            >3 Tahap Evaluasi</span
          >
        </div>

        <ol class="mt-4 divide-y divide-[#E5E5E0] border-y border-[#E5E5E0]">
          <li class="flex items-start gap-4 py-4">
            <span class="mt-0.5 text-xs font-bold text-[#526B58] tabular-nums"
              >01</span
            >
            <div>
              <p class="text-sm font-semibold text-[#20211F]">
                Pilih &amp; baca ringkasan teori
              </p>
              <p class="mt-1 text-xs leading-relaxed text-[#777873]">
                Buka halaman Materi 10 Heuristik untuk memahami prinsip dasar
                serta indikator cacat antarmuka.
              </p>
            </div>
          </li>

          <li class="flex items-start gap-4 py-4">
            <span class="mt-0.5 text-xs font-bold text-[#526B58] tabular-nums"
              >02</span
            >
            <div>
              <p class="text-sm font-semibold text-[#20211F]">
                Coba interaksi &amp; tandai pelanggaran
              </p>
              <p class="mt-1 text-xs leading-relaxed text-[#777873]">
                Jalankan prototipe secara langsung di Arena, lalu aktifkan Mode
                Tandai untuk memilih elemen yang bermasalah.
              </p>
            </div>
          </li>

          <li class="flex items-start gap-4 py-4">
            <span class="mt-0.5 text-xs font-bold text-[#526B58] tabular-nums"
              >03</span
            >
            <div>
              <p class="text-sm font-semibold text-[#20211F]">
                Lihat evaluasi &amp; rekomendasi desain
              </p>
              <p class="mt-1 text-xs leading-relaxed text-[#777873]">
                Dapatkan konfirmasi teori, saran perbaikan UX yang konkret,
                tambahan XP, dan lencana pencapaian.
              </p>
            </div>
          </li>
        </ol>
      </div>

      <!-- Rekomendasi Latihan Berikutnya -->
      <div class="lg:col-span-5">
        <div
          class="flex h-full flex-col justify-between rounded-lg border border-[#E5E5E0] bg-[#EAE6DA]/55 p-6"
        >
          <div>
            <p
              class="text-[11px] font-semibold uppercase tracking-wider text-[#526B58]"
            >
              REKOMENDASI MISI BERIKUTNYA
            </p>
            <h2 class="mt-2 text-lg font-bold tracking-tight text-[#20211F]">
              #{{ recommendedNextHeuristic.number }} ·
              {{ recommendedNextHeuristic.title }}
            </h2>
            <p class="mt-2 text-sm leading-relaxed text-[#777873]">
              {{ recommendedNextHeuristic.shortSummary }}
            </p>
          </div>

          <div
            class="mt-6 flex flex-wrap items-center gap-3 border-t border-[#E5E5E0] pt-4"
          >
            <button
              type="button"
              class="inline-flex items-center gap-1.5 rounded-md bg-[#20211F] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#3A3B38]"
              @click="launchMission(recommendedNextHeuristic.missionCode)"
            >
              <span>Mulai Simulasi</span>
              <ArrowRight class="h-3.5 w-3.5" :stroke-width="1.75" />
            </button>

            <RouterLink
              to="/leaderboard"
              class="inline-flex items-center gap-1.5 text-xs font-semibold text-[#20211F] transition-colors hover:text-[#526B58]"
            >
              <Trophy class="h-3.5 w-3.5" :stroke-width="1.75" />
              <span>Papan Peringkat</span>
            </RouterLink>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
