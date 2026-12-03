<script setup>
import { computed, nextTick, onUnmounted, ref, watch } from 'vue'
import gsap from 'gsap'
import { Award, Sparkles, X } from 'lucide-vue-next'
import { useGameSession } from '@/composables/useGameSession'
import { useSoundEffects } from '@/composables/useSoundEffects'
import { BADGE_ICONS } from '@/lib/badgeIcons'
import { prefersReducedMotion } from '@/lib/motionUtils'

const { toastBadgeQueue, dismissToastBadge } = useGameSession()
const { playBadge } = useSoundEffects()

const toastEl = ref(null)
let dismissTimer = null
let activeTween = null

const activeBadge = computed(() => toastBadgeQueue.value[0] || null)

function clearTimers() {
  if (dismissTimer) {
    clearTimeout(dismissTimer)
    dismissTimer = null
  }
  if (activeTween) {
    activeTween.kill()
    activeTween = null
  }
}

function handleDismiss() {
  const badge = activeBadge.value
  if (!badge) return
  clearTimers()

  if (toastEl.value && !prefersReducedMotion()) {
    activeTween = gsap.to(toastEl.value, {
      opacity: 0,
      x: 24,
      scale: 0.94,
      duration: 0.22,
      ease: 'power2.in',
      onComplete: () => {
        dismissToastBadge(badge.id)
      },
    })
  } else {
    dismissToastBadge(badge.id)
  }
}

watch(
  activeBadge,
  async (badge) => {
    clearTimers()
    if (!badge) return

    playBadge()
    await nextTick()
    if (toastEl.value && !prefersReducedMotion()) {
      activeTween = gsap.fromTo(
        toastEl.value,
        { opacity: 0, x: 48, scale: 0.86 },
        {
          opacity: 1,
          x: 0,
          scale: 1,
          duration: 0.45,
          ease: 'back.out(1.7)',
        }
      )
    }

    dismissTimer = setTimeout(() => {
      handleDismiss()
    }, 3000)
  },
  { immediate: true }
)

onUnmounted(() => {
  clearTimers()
})
</script>

<template>
  <Teleport to="body">
    <div
      v-if="activeBadge"
      class="pointer-events-none fixed right-4 top-20 z-[60] max-w-sm sm:right-6"
      role="status"
      aria-live="polite"
    >
      <div
        ref="toastEl"
        class="pointer-events-auto flex items-start gap-3 rounded-2xl border-2 border-[#1E1B2E] bg-white p-3.5 shadow-[5px_5px_0_#FFD43B]"
      >
        <span
          class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 border-[#1E1B2E] text-[#1E1B2E]"
          :class="activeBadge.colorAccent || 'bg-[#7C5CFF]'"
        >
          <component
            :is="BADGE_ICONS[activeBadge.icon] || Award"
            class="h-5 w-5"
            :stroke-width="2.2"
          />
        </span>

        <div class="min-w-0 flex-1 pr-1">
          <p class="inline-flex items-center gap-1 rounded-full bg-[#FEF3C7] px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#92400E]">
            <Sparkles class="h-3 w-3" />
            <span>Badge Terbuka!</span>
          </p>
          <p class="mt-1 text-sm font-extrabold leading-tight text-[#1E1B2E]">
            {{ activeBadge.name }}
          </p>
          <p class="mt-0.5 text-[11px] font-semibold leading-snug text-[#4A465C]">
            {{ activeBadge.description }}
          </p>
        </div>

        <button
          type="button"
          class="shrink-0 rounded-full border border-[#1E1B2E]/25 p-1 text-[#656178] transition-colors hover:border-[#E11D48] hover:bg-[#FFE5E5] hover:text-[#E11D48]"
          aria-label="Tutup notifikasi badge"
          @click="handleDismiss"
        >
          <X class="h-3.5 w-3.5" :stroke-width="2" />
        </button>
      </div>
    </div>
  </Teleport>
</template>
