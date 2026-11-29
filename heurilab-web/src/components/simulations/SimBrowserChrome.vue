<script setup>
defineProps({
  url: {
    type: String,
    required: true,
  },
  appName: {
    type: String,
    default: '',
  },
  chromeClass: {
    type: String,
    default: 'bg-slate-900 border-slate-800 text-slate-300',
  },
  urlPillClass: {
    type: String,
    default: 'bg-slate-800/80 text-slate-300 border-slate-700',
  },
  surfaceClass: {
    type: String,
    default: 'bg-white text-slate-900',
  },
})
</script>

<template>
  <div class="overflow-hidden rounded-xl border border-black/15 shadow-md">
    <!-- Simulasi Browser Top Chrome -->
    <div
      class="flex items-center justify-between gap-3 border-b px-3.5 py-2.5 text-xs"
      :class="chromeClass"
    >
      <div class="flex items-center gap-1.5 shrink-0" aria-hidden="true">
        <span class="h-2.5 w-2.5 rounded-full bg-rose-500/85" />
        <span class="h-2.5 w-2.5 rounded-full bg-amber-400/85" />
        <span class="h-2.5 w-2.5 rounded-full bg-emerald-400/85" />
      </div>

      <div
        class="flex min-w-0 flex-1 items-center justify-center rounded-md border px-3 py-1 font-mono text-[11px] sm:max-w-md"
        :class="urlPillClass"
      >
        <span class="truncate">{{ url }}</span>
      </div>

      <span v-if="appName" class="hidden shrink-0 text-[11px] font-semibold opacity-80 sm:inline">
        {{ appName }}
      </span>
    </div>

    <!-- Konten Website Simulasi -->
    <div :class="surfaceClass">
      <slot />
    </div>
  </div>
</template>
