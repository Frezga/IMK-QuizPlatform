<script setup>
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import { AnimatePresence, Motion } from 'motion-v'
import { LayoutGrid, Menu, X, User, LogOut } from 'lucide-vue-next'
import { useGameSession } from '@/composables/useGameSession'

const route = useRoute()
const { currentUser, totalScore, userBadges, openGuestModal, logoutSession } = useGameSession()
const mobileMenuOpen = ref(false)

const currentLevel = computed(() => Math.floor(totalScore.value / 200) + 1)

function isActiveRoute(path) {
  if (path === '/') {
    return route.path === '/'
  }
  return route.path.startsWith(path)
}
</script>

<template>
  <header class="sticky top-0 z-30 border-b border-[#E5E5E0] bg-[#FFFFFF]">
    <div class="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
      <!-- Logo & Brand -->
      <RouterLink
        to="/"
        class="flex items-center gap-2.5 text-[#20211F] transition-opacity hover:opacity-85"
      >
        <span class="flex h-8 w-8 items-center justify-center rounded-md bg-[#526B58] text-white">
          <LayoutGrid class="h-4 w-4" :stroke-width="1.85" />
        </span>
        <div class="flex items-baseline gap-2">
          <span class="text-base font-bold tracking-tight text-[#20211F]">HeuriLab</span>
          <span class="hidden text-[11px] font-medium text-[#777873] sm:inline">
            · Usability Studio
          </span>
        </div>
      </RouterLink>

      <!-- Navigasi Desktop -->
      <nav class="hidden h-full items-center gap-6 md:flex" aria-label="Navigasi utama">
        <RouterLink
          to="/"
          class="relative flex h-full items-center px-1 text-sm font-medium transition-colors"
          :class="
            isActiveRoute('/')
              ? 'text-[#20211F]'
              : 'text-[#777873] hover:text-[#20211F]'
          "
        >
          <span>Beranda</span>
          <span
            v-if="isActiveRoute('/')"
            class="absolute inset-x-0 bottom-0 h-0.5 bg-[#526B58]"
          />
        </RouterLink>

        <RouterLink
          to="/materi"
          class="relative flex h-full items-center px-1 text-sm font-medium transition-colors"
          :class="
            isActiveRoute('/materi')
              ? 'text-[#20211F]'
              : 'text-[#777873] hover:text-[#20211F]'
          "
        >
          <span>Materi 10 Heuristik</span>
          <span
            v-if="isActiveRoute('/materi')"
            class="absolute inset-x-0 bottom-0 h-0.5 bg-[#526B58]"
          />
        </RouterLink>

        <RouterLink
          to="/leaderboard"
          class="relative flex h-full items-center px-1 text-sm font-medium transition-colors"
          :class="
            isActiveRoute('/leaderboard')
              ? 'text-[#20211F]'
              : 'text-[#777873] hover:text-[#20211F]'
          "
        >
          <span>Leaderboard</span>
          <span
            v-if="isActiveRoute('/leaderboard')"
            class="absolute inset-x-0 bottom-0 h-0.5 bg-[#526B58]"
          />
        </RouterLink>
      </nav>

      <!-- Telemetry User & Aksi Akun -->
      <div class="flex items-center gap-2">
        <div
          v-if="currentUser"
          class="hidden items-center gap-2.5 rounded-lg border border-[#E5E5E0] bg-[#F7F7F4] py-1 pl-3 pr-1.5 text-xs sm:flex"
        >
          <span class="rounded bg-[#EAE6DA] px-1.5 py-0.5 font-semibold text-[#20211F] tabular-nums">
            Lv.{{ currentLevel }}
          </span>
          <span class="max-w-[110px] truncate font-semibold text-[#20211F]">
            {{ currentUser.name }}
          </span>
          <span class="text-[#E5E5E0]" aria-hidden="true">|</span>
          <span class="tabular-nums text-[#777873]">
            <strong class="font-semibold text-[#526B58]">{{ totalScore }}</strong> XP
            ·
            <strong class="font-semibold text-[#20211F]">{{ userBadges.length }}</strong> Badges
          </span>
          <button
            type="button"
            title="Keluar atau ganti akun"
            aria-label="Keluar dari akun"
            class="ml-0.5 rounded-md p-1 text-[#777873] transition-colors hover:bg-white hover:text-[#20211F]"
            @click="logoutSession"
          >
            <LogOut class="h-3.5 w-3.5" :stroke-width="1.75" />
          </button>
        </div>

        <button
          v-else
          type="button"
          class="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E5E0] bg-[#FFFFFF] px-3.5 py-1.5 text-xs font-semibold text-[#20211F] transition-colors hover:border-[#526B58] hover:text-[#526B58]"
          @click="openGuestModal"
        >
          <User class="h-3.5 w-3.5" :stroke-width="1.75" />
          <span>Masuk Akun</span>
        </button>

        <button
          type="button"
          class="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E5E5E0] bg-[#FFFFFF] text-[#20211F] transition-colors hover:bg-[#F7F7F4] md:hidden"
          aria-label="Buka menu navigasi"
          @click="mobileMenuOpen = !mobileMenuOpen"
        >
          <X v-if="mobileMenuOpen" class="h-4 w-4" :stroke-width="1.75" />
          <Menu v-else class="h-4 w-4" :stroke-width="1.75" />
        </button>
      </div>
    </div>

    <!-- Menu Mobile -->
    <AnimatePresence>
      <Motion
        v-if="mobileMenuOpen"
        as="div"
        :initial="{ opacity: 0, y: -6 }"
        :animate="{ opacity: 1, y: 0 }"
        :exit="{ opacity: 0, y: -6 }"
        :transition="{ duration: 0.16 }"
        class="border-t border-[#E5E5E0] bg-[#FFFFFF] px-4 py-3 md:hidden"
      >
        <div class="flex flex-col gap-1">
          <RouterLink
            to="/"
            class="rounded-md px-3 py-2 text-sm font-medium transition-colors"
            :class="isActiveRoute('/') ? 'bg-[#EAE6DA]/60 text-[#20211F]' : 'text-[#777873] hover:bg-[#F7F7F4] hover:text-[#20211F]'"
            @click="mobileMenuOpen = false"
          >
            Beranda
          </RouterLink>
          <RouterLink
            to="/materi"
            class="rounded-md px-3 py-2 text-sm font-medium transition-colors"
            :class="isActiveRoute('/materi') ? 'bg-[#EAE6DA]/60 text-[#20211F]' : 'text-[#777873] hover:bg-[#F7F7F4] hover:text-[#20211F]'"
            @click="mobileMenuOpen = false"
          >
            Materi 10 Heuristik
          </RouterLink>
          <RouterLink
            to="/leaderboard"
            class="rounded-md px-3 py-2 text-sm font-medium transition-colors"
            :class="isActiveRoute('/leaderboard') ? 'bg-[#EAE6DA]/60 text-[#20211F]' : 'text-[#777873] hover:bg-[#F7F7F4] hover:text-[#20211F]'"
            @click="mobileMenuOpen = false"
          >
            Leaderboard
          </RouterLink>
        </div>

        <div
          v-if="currentUser"
          class="mt-3 flex items-center justify-between rounded-lg border border-[#E5E5E0] bg-[#F7F7F4] px-3 py-2 text-xs"
        >
          <div class="flex items-center gap-2">
            <span class="rounded bg-[#EAE6DA] px-1.5 py-0.5 font-semibold text-[#20211F] tabular-nums">
              Lv.{{ currentLevel }}
            </span>
            <span class="font-semibold text-[#20211F]">{{ currentUser.name }}</span>
            <span class="tabular-nums text-[#777873]">
              {{ totalScore }} XP · {{ userBadges.length }} Badges
            </span>
          </div>
          <button
            type="button"
            class="inline-flex items-center gap-1 rounded-md border border-[#E5E5E0] bg-white px-2.5 py-1 text-[11px] font-medium text-[#20211F]"
            @click="() => { mobileMenuOpen = false; logoutSession() }"
          >
            <LogOut class="h-3 w-3" :stroke-width="1.75" />
            Keluar
          </button>
        </div>
      </Motion>
    </AnimatePresence>
  </header>
</template>
