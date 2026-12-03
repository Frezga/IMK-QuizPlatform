<script setup>
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import { AnimatePresence, Motion } from 'motion-v'
import { FlaskConical, Menu, X, User, LogOut, Volume2, VolumeX } from 'lucide-vue-next'
import { useGameSession } from '@/composables/useGameSession'
import { useSoundEffects } from '@/composables/useSoundEffects'

const route = useRoute()
const { currentUser, totalScore, userBadges, openGuestModal, logoutSession } = useGameSession()
const { isMuted, toggleMute } = useSoundEffects()
const mobileMenuOpen = ref(false)
const logoutConfirmOpen = ref(false)

function requestLogout() {
  mobileMenuOpen.value = false
  logoutConfirmOpen.value = true
}

function confirmLogout() {
  logoutConfirmOpen.value = false
  logoutSession()
}

const currentLevel = computed(() => Math.floor(totalScore.value / 200) + 1)

function isActiveRoute(path) {
  if (path === '/') {
    return route.path === '/'
  }
  return route.path.startsWith(path)
}
</script>

<template>
  <header class="sticky top-0 z-30 border-b border-[#EDE3D2] bg-[#FFF9EE]/95 backdrop-blur-sm">
    <div class="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
      <!-- Logo & Brand -->
      <RouterLink
        to="/"
        class="flex items-center gap-3 text-[#1E1B2E] transition-transform hover:-translate-y-0.5"
      >
        <span class="flex h-11 w-11 items-center justify-center rounded-xl border-2 border-[#1E1B2E] bg-[#7C5CFF] text-white shadow-[2px_2px_0_#1E1B2E]">
          <FlaskConical class="h-5 w-5" :stroke-width="2.3" />
        </span>
        <span class="text-xl font-extrabold tracking-tight text-[#1E1B2E]">HeuriLab</span>
      </RouterLink>

      <!-- Navigasi Desktop (Pill Style sesuai Mockup) -->
      <nav class="hidden items-center gap-2 md:flex" aria-label="Navigasi utama">
        <RouterLink
          to="/"
          class="rounded-full px-4 py-1.5 text-xs font-bold transition-all"
          :class="
            isActiveRoute('/')
              ? 'bg-[#FFD43B] text-[#1E1B2E] shadow-[2px_2px_0_#1E1B2E]'
              : 'text-[#656178] hover:bg-white/70 hover:text-[#1E1B2E]'
          "
        >
          Beranda
        </RouterLink>

        <RouterLink
          to="/materi"
          class="rounded-full px-4 py-1.5 text-xs font-bold transition-all"
          :class="
            isActiveRoute('/materi')
              ? 'bg-[#20D49B] text-[#1E1B2E] shadow-[2px_2px_0_#1E1B2E]'
              : 'text-[#656178] hover:bg-white/70 hover:text-[#1E1B2E]'
          "
        >
          Materi
        </RouterLink>

        <RouterLink
          to="/leaderboard"
          class="rounded-full px-4 py-1.5 text-xs font-bold transition-all"
          :class="
            isActiveRoute('/leaderboard')
              ? 'bg-[#7C5CFF] text-white shadow-[2px_2px_0_#1E1B2E]'
              : 'text-[#656178] hover:bg-white/70 hover:text-[#1E1B2E]'
          "
        >
          Leaderboard
        </RouterLink>
      </nav>

      <!-- Telemetry User & Aksi Akun -->
      <div class="flex items-center gap-2">
        <!-- Tombol Mute / Unmute SFX -->
        <button
          type="button"
          :title="isMuted ? 'Aktifkan efek suara' : 'Bisukan efek suara'"
          :aria-label="isMuted ? 'Aktifkan efek suara' : 'Bisukan efek suara'"
          :aria-pressed="isMuted"
          class="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border-2 border-[#1E1B2E] transition-all hover:-translate-y-0.5"
          :class="
            isMuted
              ? 'bg-[#F5F2EB] text-[#656178] hover:bg-[#FFE5E5] hover:text-[#E11D48]'
              : 'bg-white text-[#1E1B2E] shadow-[2px_2px_0_#1E1B2E] hover:bg-[#D8F8EC]'
          "
          @click="toggleMute"
        >
          <VolumeX v-if="isMuted" class="h-4 w-4" :stroke-width="2.2" />
          <Volume2 v-else class="h-4 w-4" :stroke-width="2.2" />
        </button>

        <div
          v-if="currentUser"
          class="hidden items-center gap-2 rounded-full border-2 border-[#1E1B2E] bg-white py-1 pl-2 pr-1.5 text-xs shadow-[2px_2px_0_#1E1B2E] sm:flex"
        >
          <span class="rounded-full bg-[#FFD43B] px-2 py-0.5 text-[11px] font-extrabold text-[#1E1B2E] tabular-nums">
            Lv.{{ currentLevel }}
          </span>
          <span class="max-w-[105px] truncate font-bold text-[#1E1B2E]">
            {{ currentUser.name }}
          </span>
          <span class="text-[#D9D1C3]" aria-hidden="true">|</span>
          <span class="tabular-nums text-[#656178]">
            <strong class="font-extrabold text-[#7C5CFF]">{{ totalScore }}</strong> XP ·
            <strong class="font-extrabold text-[#1E1B2E]">{{ userBadges.length }}</strong>
          </span>
          <button
            type="button"
            title="Keluar atau ganti akun"
            aria-label="Keluar dari akun"
            class="ml-0.5 cursor-pointer rounded-full p-1 text-[#656178] transition-colors hover:bg-[#FFF0F0] hover:text-[#E11D48]"
            @click="requestLogout"
          >
            <LogOut class="h-3.5 w-3.5" :stroke-width="2" />
          </button>
        </div>

        <button
          v-else
          type="button"
          class="inline-flex items-center gap-1.5 rounded-full border-2 border-[#1E1B2E] bg-white px-4 py-1.5 text-xs font-extrabold text-[#1E1B2E] shadow-[2px_2px_0_#1E1B2E] transition-all hover:-translate-y-0.5 hover:bg-[#FFD43B] hover:shadow-[3px_3px_0_#7C5CFF] active:translate-y-0"
          @click="openGuestModal"
        >
          <User class="h-3.5 w-3.5" :stroke-width="2" />
          <span>Masuk Akun</span>
        </button>

        <button
          type="button"
          class="inline-flex h-9 w-9 items-center justify-center rounded-xl border-2 border-[#1E1B2E] bg-white text-[#1E1B2E] transition-colors hover:bg-[#FFD43B] md:hidden"
          aria-label="Buka menu navigasi"
          @click="mobileMenuOpen = !mobileMenuOpen"
        >
          <X v-if="mobileMenuOpen" class="h-4 w-4" :stroke-width="2" />
          <Menu v-else class="h-4 w-4" :stroke-width="2" />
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
        class="border-t border-[#EDE3D2] bg-white px-4 py-3 md:hidden"
      >
        <div class="flex flex-col gap-1.5">
          <RouterLink
            to="/"
            class="rounded-full px-4 py-2 text-sm font-bold transition-colors"
            :class="isActiveRoute('/') ? 'bg-[#FFD43B] text-[#1E1B2E]' : 'text-[#656178] hover:bg-[#FFF9EE] hover:text-[#1E1B2E]'"
            @click="mobileMenuOpen = false"
          >
            Beranda
          </RouterLink>
          <RouterLink
            to="/materi"
            class="rounded-full px-4 py-2 text-sm font-bold transition-colors"
            :class="isActiveRoute('/materi') ? 'bg-[#20D49B] text-[#1E1B2E]' : 'text-[#656178] hover:bg-[#FFF9EE] hover:text-[#1E1B2E]'"
            @click="mobileMenuOpen = false"
          >
            Materi
          </RouterLink>
          <RouterLink
            to="/leaderboard"
            class="rounded-full px-4 py-2 text-sm font-bold transition-colors"
            :class="isActiveRoute('/leaderboard') ? 'bg-[#7C5CFF] text-white' : 'text-[#656178] hover:bg-[#FFF9EE] hover:text-[#1E1B2E]'"
            @click="mobileMenuOpen = false"
          >
            Leaderboard
          </RouterLink>
        </div>

        <div
          v-if="currentUser"
          class="mt-3 flex items-center justify-between rounded-2xl border-2 border-[#1E1B2E] bg-[#FFF9EE] px-3.5 py-2 text-xs"
        >
          <div class="flex items-center gap-2">
            <span class="rounded-full bg-[#FFD43B] px-2 py-0.5 font-extrabold text-[#1E1B2E] tabular-nums">
              Lv.{{ currentLevel }}
            </span>
            <span class="font-bold text-[#1E1B2E]">{{ currentUser.name }}</span>
            <span class="tabular-nums text-[#656178]">
              {{ totalScore }} XP · {{ userBadges.length }} Badges
            </span>
          </div>
          <button
            type="button"
            class="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#1E1B2E] bg-white px-2.5 py-1 text-[11px] font-bold text-[#1E1B2E] transition-colors hover:border-[#E11D48] hover:bg-[#FFE5E5] hover:text-[#E11D48]"
            @click="requestLogout"
          >
            <LogOut class="h-3 w-3" :stroke-width="2" />
            Keluar
          </button>
        </div>
      </Motion>
    </AnimatePresence>

    <!-- Modal Konfirmasi Log Out -->
    <Teleport to="body">
      <AnimatePresence>
        <Motion
          v-if="logoutConfirmOpen && currentUser"
          as="div"
          :initial="{ opacity: 0 }"
          :animate="{ opacity: 1 }"
          :exit="{ opacity: 0 }"
          :transition="{ duration: 0.16 }"
          class="fixed inset-0 z-50 flex items-center justify-center bg-[#1E1B2E]/50 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="logout-confirm-title"
          @click.self="logoutConfirmOpen = false"
        >
          <Motion
            as="div"
            :initial="{ opacity: 0, scale: 0.96, y: 10 }"
            :animate="{ opacity: 1, scale: 1, y: 0 }"
            :exit="{ opacity: 0, scale: 0.96, y: 8 }"
            :transition="{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }"
            class="w-full max-w-md overflow-hidden rounded-3xl border-2 border-[#1E1B2E] bg-white shadow-[6px_6px_0_#FF6B6B]"
          >
            <div class="flex items-center justify-between border-b-2 border-[#1E1B2E] bg-[#FFE5E5] px-5 py-4">
              <div class="flex items-center gap-2.5">
                <span class="flex h-9 w-9 items-center justify-center rounded-xl border-2 border-[#1E1B2E] bg-[#FF6B6B] text-white">
                  <LogOut class="h-4 w-4" :stroke-width="2.2" />
                </span>
                <h2 id="logout-confirm-title" class="text-base font-extrabold text-[#1E1B2E]">
                  Keluar dari Akun?
                </h2>
              </div>

              <button
                type="button"
                class="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#1E1B2E] bg-white text-[#1E1B2E] transition-colors hover:border-[#E11D48] hover:bg-[#FFE5E5] hover:text-[#E11D48]"
                aria-label="Tutup konfirmasi keluar"
                @click="logoutConfirmOpen = false"
              >
                <X class="h-4 w-4" :stroke-width="2" />
              </button>
            </div>

            <div class="px-5 py-4">
              <p class="text-sm leading-relaxed text-[#1E1B2E]">
                Kamu sedang masuk sebagai <strong>{{ currentUser.name }}</strong>. Yakin ingin keluar dari akun ini?
              </p>
              <p class="mt-2 text-xs leading-relaxed text-[#656178]">
                Progres XP, badge, dan riwayat soalmu tetap tersimpan aman dan bisa diakses lagi kapan saja dengan username &amp; PIN.
              </p>
            </div>

            <div class="flex items-center justify-end gap-2.5 border-t border-[#EDE3D2] bg-[#FFF9EE] px-5 py-3.5">
              <button
                type="button"
                class="cursor-pointer rounded-full border-2 border-[#1E1B2E] bg-white px-4 py-2 text-xs font-extrabold text-[#1E1B2E] transition-colors hover:bg-[#F5F2EB]"
                @click="logoutConfirmOpen = false"
              >
                Batal
              </button>
              <button
                type="button"
                class="inline-flex cursor-pointer items-center gap-1.5 rounded-full border-2 border-[#1E1B2E] bg-[#FF6B6B] px-5 py-2 text-xs font-extrabold text-white shadow-[2px_2px_0_#1E1B2E] transition-transform hover:-translate-y-0.5 hover:bg-[#FF5252]"
                @click="confirmLogout"
              >
                <LogOut class="h-3.5 w-3.5" :stroke-width="2.2" />
                <span>Ya, Keluar</span>
              </button>
            </div>
          </Motion>
        </Motion>
      </AnimatePresence>
    </Teleport>
  </header>
</template>
