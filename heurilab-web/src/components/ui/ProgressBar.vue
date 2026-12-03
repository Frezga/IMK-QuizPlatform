<script setup>
import { computed } from 'vue'
import { Motion } from 'motion-v'

const props = defineProps({
  value: {
    type: Number,
    default: 0,
  },
  heightClass: {
    type: String,
    default: 'h-1.5',
  },
  trackClass: {
    type: String,
    default: 'bg-[#EDE6D8]',
  },
  fillClass: {
    type: String,
    default: 'bg-[#7C5CFF]',
  },
})

const clampedValue = computed(() => Math.min(100, Math.max(0, Number(props.value) || 0)))
</script>

<template>
  <div
    class="w-full overflow-hidden rounded-full"
    :class="[heightClass, trackClass]"
    role="progressbar"
    :aria-valuenow="clampedValue"
    aria-valuemin="0"
    aria-valuemax="100"
  >
    <Motion
      as="div"
      class="h-full rounded-full"
      :class="fillClass"
      :initial="{ width: '0%' }"
      :animate="{ width: `${clampedValue}%` }"
      :transition="{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }"
    />
  </div>
</template>
