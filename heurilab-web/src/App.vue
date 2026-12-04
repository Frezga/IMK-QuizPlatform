<script setup>
import { computed, onMounted, onUnmounted } from "vue";
import { useRoute } from "vue-router";
import { Motion, MotionConfig } from "motion-v";
import Navbar from "@/components/common/Navbar.vue";
import GuestLoginModal from "@/components/common/GuestLoginModal.vue";
import BadgeToast from "@/components/common/BadgeToast.vue";
import SurveyFloatingWidget from "@/components/common/SurveyFloatingWidget.vue";
import { useGameSession } from "@/composables/useGameSession";
import { useSoundEffects } from "@/composables/useSoundEffects";

const route = useRoute();
const { initSession } = useGameSession();
const { playClick } = useSoundEffects();

const showTopNavbar = computed(() => route.name !== "arena");

function handleGlobalButtonClick(event) {
  const target = event.target;
  if (!(target instanceof Element)) return;
  if (target.closest("[data-simulation-canvas]")) return;

  const control = target.closest(
    'button, a[href], [role="button"], [role="tab"]',
  );
  if (!control) return;
  if (control.hasAttribute("disabled") || control.getAttribute("aria-disabled") === "true") {
    return;
  }
  playClick();
}

onMounted(() => {
  initSession();
  document.addEventListener("click", handleGlobalButtonClick, { passive: true });
});

onUnmounted(() => {
  document.removeEventListener("click", handleGlobalButtonClick);
});
</script>

<template>
  <MotionConfig reduced-motion="never">
    <div class="min-h-screen bg-[#FFF9EE] text-[#1E1B2E]">
      <Navbar v-if="showTopNavbar" />
      <main>
        <RouterView v-slot="{ Component, route: currentRoute }">
          <Motion
            :key="currentRoute.path"
            as="div"
            :initial="{ opacity: 0, y: 6 }"
            :animate="{ opacity: 1, y: 0 }"
            :transition="{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }"
          >
            <component :is="Component" />
          </Motion>
        </RouterView>
      </main>
      <GuestLoginModal v-if="route.name !== 'research-data'" />
      <BadgeToast />
      <SurveyFloatingWidget />
    </div>
  </MotionConfig>
</template>
