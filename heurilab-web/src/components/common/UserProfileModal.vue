<script setup>
import { computed, nextTick, onUnmounted, ref, watch } from 'vue'
import gsap from 'gsap'
import { Award, Lock, Sparkles, Star, Target, Trophy, User, X, Zap } from 'lucide-vue-next'
import { BADGES_CATALOG } from '@/data/missionsData'
import { BADGE_ICONS } from '@/lib/badgeIcons'
import { prefersReducedMotion } from '@/lib/motionUtils'

const props = defineProps({
  isOpen: { type: Boolean, default: false },
  user: {
    type: Object,
    default: null,
  },
})

const emit = defineEmits(['close'])

const modalCardRef = ref(null)
let gsContext = null

const userBadgeIds = computed(() =>
  Array.isArray(props.user?.badges) ? props.user.badges : []
)

const userLevel = computed(
  () => Math.floor((Number(props.user?.total_score) || 0) / 200) + 1
)

const unlockedCount = computed(() =>
  BADGES_CATALOG.filter((b) => userBadgeIds.value.includes(b.id)).length
)

function isUnlocked(badgeId) {
  return userBadgeIds.value.includes(badgeId)
}

function cleanupAnimations() {
  if (gsContext) {
    gsContext.revert()
    gsContext = null
  }
}

watch(
  () => props.isOpen,
  async (open) => {
    cleanupAnimations()
    if (!open || prefersReducedMotion()) return

    await nextTick()
    if (!modalCardRef.value) return

    gsContext = gsap.context(() => {
      gsap.fromTo(
        modalCardRef.value,
        { opacity: 0, scale: 0.94, y: 14 },
        { opacity: 1, scale: 1, y: 0, duration: 0.34, ease: 'back.out(1.4)' }
      )

      const statCards = modalCardRef.value.querySelectorAll('[data-profile-stat]')
      if (statCards.length > 0) {
        gsap.fromTo(
          statCards,
          { opacity: 0, y: 10 },
          {
            opacity: 1,
            y: 0,
            duration: 0.3,
            stagger: 0.05,
            ease: 'power2.out',
          }
        )
      }

      const badgeCards = modalCardRef.value.querySelectorAll('[data-profile-badge]')
      if (badgeCards.length > 0) {
        gsap.fromTo(
          badgeCards,
          { opacity: 0, scale: 0.92, y: 8 },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 0.32,
            delay: 0.1,
            stagger: 0.04,
            ease: 'back.out(1.5)',
          }
        )
      }
    }, modalCardRef)
  }
)

onUnmounted(() => {
  cleanupAnimations()
})
</script>

<template>
  <Teleport to="body">
    <div
      v-if="isOpen && user"
      class="fixed inset-0 z-50 flex items-center justify-center bg-[#1E1B2E]/55 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="user-profile-modal-title"
      @click.self="emit('close')"
    >
      <div
        ref="modalCardRef"
        class="relative flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border-2 border-[#1E1B2E] bg-white shadow-[7px_7px_0_#FFD43B]"
      >
        <!-- Tombol Close -->
        <button
          type="button"
          class="absolute right-4 top-4 z-10 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border-2 border-[#1E1B2E] bg-white text-[#1E1B2E] transition-colors hover:border-[#E11D48] hover:bg-[#FFE5E5] hover:text-[#E11D48]"
          aria-label="Tutup profil peserta"
          @click="emit('close')"
        >
          <X class="h-4 w-4" :stroke-width="2.2" />
        </button>

        <!-- Header Profil -->
        <div class="border-b-2 border-[#1E1B2E] bg-[#EAE6FD] px-6 py-5 text-center">
          <div class="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-[#1E1B2E] bg-[#FFD43B] text-[#1E1B2E] shadow-[3px_3px_0_#1E1B2E]">
            <Trophy v-if="user.rank <= 3" class="h-6 w-6" :stroke-width="2.2" />
            <User v-else class="h-6 w-6" :stroke-width="2.2" />
          </div>

          <div class="mt-3 flex flex-wrap items-center justify-center gap-1.5">
            <span class="inline-flex items-center gap-1 rounded-full bg-white px-3 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-[#7C5CFF]">
              <Sparkles class="h-3 w-3" />
              <span>Peringkat #{{ user.rank }}</span>
            </span>
            <span
              v-if="user.isCurrentUser"
              class="rounded-full bg-[#7C5CFF] px-2.5 py-0.5 text-[11px] font-extrabold text-white"
            >
              Profil Anda
            </span>
          </div>

          <h2 id="user-profile-modal-title" class="mt-2 text-2xl font-extrabold tracking-tight text-[#1E1B2E]">
            {{ user.name }}
          </h2>
          <p class="mt-1 text-xs font-medium text-[#656178]">
            Ringkasan progres pembelajaran &amp; koleksi achievement di HeuriLab.
          </p>
        </div>

        <!-- Isi Profil -->
        <div class="space-y-5 overflow-y-auto px-6 py-5">
          <!-- 4 Kartu Statistik -->
          <div class="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div
              data-profile-stat
              class="rounded-2xl border-2 border-[#1E1B2E] bg-[#FEF3C7] p-3.5 text-center shadow-[3px_3px_0_#1E1B2E]"
            >
              <p class="flex items-center justify-center gap-1 text-[11px] font-bold text-[#92400E]">
                <Star class="h-3 w-3 fill-current" />
                <span>Total XP</span>
              </p>
              <p class="mt-1 text-lg font-extrabold text-[#1E1B2E] tabular-nums">
                {{ user.total_score }}
              </p>
            </div>

            <div
              data-profile-stat
              class="rounded-2xl border-2 border-[#1E1B2E] bg-[#D8F8EC] p-3.5 text-center shadow-[3px_3px_0_#1E1B2E]"
            >
              <p class="flex items-center justify-center gap-1 text-[11px] font-bold text-[#047857]">
                <Zap class="h-3 w-3 fill-current" />
                <span>Level</span>
              </p>
              <p class="mt-1 text-lg font-extrabold text-[#1E1B2E] tabular-nums">
                Lv.{{ userLevel }}
              </p>
            </div>

            <div
              data-profile-stat
              class="rounded-2xl border-2 border-[#1E1B2E] bg-[#DDF3FF] p-3.5 text-center shadow-[3px_3px_0_#1E1B2E]"
            >
              <p class="flex items-center justify-center gap-1 text-[11px] font-bold text-[#0369A1]">
                <Target class="h-3 w-3" />
                <span>Penguasaan</span>
              </p>
              <p class="mt-1 text-lg font-extrabold text-[#1E1B2E] tabular-nums">
                {{ user.masteryPercent }}%
              </p>
            </div>

            <div
              data-profile-stat
              class="rounded-2xl border-2 border-[#1E1B2E] bg-[#FFE5E5] p-3.5 text-center shadow-[3px_3px_0_#1E1B2E]"
            >
              <p class="flex items-center justify-center gap-1 text-[11px] font-bold text-[#BE123C]">
                <Award class="h-3 w-3" />
                <span>Badges</span>
              </p>
              <p class="mt-1 text-lg font-extrabold text-[#1E1B2E] tabular-nums">
                {{ unlockedCount }}/{{ BADGES_CATALOG.length }}
              </p>
            </div>
          </div>

          <!-- Daftar Achievement / Badges -->
          <div class="rounded-2xl border-2 border-[#EDE3D2] bg-[#FFF9EE] p-4">
            <div class="flex items-center justify-between gap-2">
              <p class="text-xs font-extrabold uppercase tracking-wider text-[#1E1B2E]">
                Achievement &amp; Badges
              </p>
              <span class="rounded-full bg-[#7C5CFF] px-2.5 py-0.5 text-[11px] font-extrabold text-white tabular-nums">
                {{ unlockedCount }}/{{ BADGES_CATALOG.length }} terbuka
              </span>
            </div>

            <div class="mt-3 grid gap-2.5 sm:grid-cols-2">
              <div
                v-for="badge in BADGES_CATALOG"
                :key="badge.id"
                data-profile-badge
                class="flex items-start gap-3 rounded-2xl border-2 p-3"
                :class="
                  isUnlocked(badge.id)
                    ? 'border-[#1E1B2E] bg-white shadow-[3px_3px_0_#1E1B2E]'
                    : 'border-dashed border-[#D6CFE2] bg-[#FAF7F2] opacity-70'
                "
              >
                <span
                  class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border"
                  :class="
                      isUnlocked(badge.id)
                        ? ['border-[#1E1B2E] text-[#1E1B2E]', badge.colorAccent || 'bg-[#7C5CFF]']
                        : 'border-[#E5DEC9] bg-white text-[#8E89A0]'
                  "
                >
                  <component
                    :is="isUnlocked(badge.id) ? (BADGE_ICONS[badge.icon] || Award) : Lock"
                    class="h-4 w-4"
                    :stroke-width="2.2"
                  />
                </span>
                <div class="min-w-0">
                  <p class="text-xs font-extrabold text-[#1E1B2E]">
                    {{ badge.name }}
                  </p>
                  <p class="mt-0.5 text-[11px] font-semibold leading-snug text-[#4A465C]">
                    {{ isUnlocked(badge.id) ? badge.description : badge.unlockHint }}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Footer Aksi -->
        <div class="flex items-center justify-end border-t-2 border-[#EDE3D2] bg-[#FFF9EE] px-6 py-4">
          <button
            type="button"
            class="inline-flex cursor-pointer items-center justify-center rounded-full border-2 border-[#1E1B2E] bg-[#FFD43B] px-6 py-2.5 text-xs font-extrabold text-[#1E1B2E] shadow-[3px_3px_0_#1E1B2E] transition-transform hover:-translate-y-0.5"
            @click="emit('close')"
          >
            Tutup Profil
          </button>
        </div>
      </div>
    </div>
  </Teleport>
</template>
