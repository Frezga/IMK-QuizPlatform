<script setup>
import { computed, onMounted } from "vue";
import { useRoute } from "vue-router";
import { Motion, MotionConfig } from "motion-v";
import Navbar from "@/components/common/Navbar.vue";
import GuestLoginModal from "@/components/common/GuestLoginModal.vue";
import { useGameSession } from "@/composables/useGameSession";

const route = useRoute();
const { initSession } = useGameSession();

const showTopNavbar = computed(() => route.name !== "arena");

onMounted(() => {
  initSession();
});
</script>

<template>
  <MotionConfig reduced-motion="user">
    <div class="min-h-screen bg-[#F7F7F4] text-[#20211F]">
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
    </div>
  </MotionConfig>
</template>
