<script setup>
import { computed, onMounted } from "vue";
import { useRoute } from "vue-router";
import { Motion, MotionConfig } from "motion-v";
import Navbar from "@/components/common/Navbar.vue";
import GuestLoginModal from "@/components/common/GuestLoginModal.vue";
import BadgeToast from "@/components/common/BadgeToast.vue";
import { useGameSession } from "@/composables/useGameSession";

const route = useRoute();
const { initSession } = useGameSession();

const showTopNavbar = computed(() => route.name !== "arena");

onMounted(() => {
  initSession();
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
      <GuestLoginModal />
      <BadgeToast />
    </div>
  </MotionConfig>
</template>
