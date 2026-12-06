<script setup>
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue'
import { ArrowRight, Check, PanelsTopLeft, RotateCcw, X } from 'lucide-vue-next'
import { HEURISTICS_DATA } from '@/data/missionsData'
import { getCardTheme } from '@/data/heuristicThemes'
import HeuristicVisualExample, { isInteractive } from './HeuristicVisualExample.vue'

const props = defineProps({
  isOpen: Boolean,
  initialHeuristicNumber: { type: String, default: null },
  allowLaunchSimulation: { type: Boolean, default: true },
})
const emit = defineEmits(['close', 'start-mission'])

const dialog = ref(null)
const sheet = ref(null)
const title = ref(null)
const content = ref(null)
const example = ref(null)
const exampleButton = ref(null)
const showingExample = ref(false)
const number = ref('01')
const current = computed(() => HEURISTICS_DATA.find(h => h.number === number.value) ?? HEURISTICS_DATA[0])
const theme = computed(() => getCardTheme(current.value.number))
let previousScroll = 0
let previousFocus
let pressedBackdrop = false

function closeDialog() {
  if (!dialog.value?.open) return
  dialog.value.close()
  previousFocus?.focus({ preventScroll: true })
  previousFocus = null
}

watch(() => [props.isOpen, props.initialHeuristicNumber], async ([open, initial]) => {
  if (!open) {
    closeDialog()
    showingExample.value = false
    return
  }
  number.value = initial || '01'
  showingExample.value = false
  await nextTick()
  if (!props.isOpen || !dialog.value) return
  if (!dialog.value.open) {
    previousFocus = document.activeElement
    dialog.value.showModal()
  }
  sheet.value.scrollTop = 0
  content.value.scrollTop = 0
  title.value.focus({ preventScroll: true })
}, { immediate: true })

onBeforeUnmount(closeDialog)

async function selectPrinciple(value) {
  if (number.value === value) return
  showingExample.value = false
  number.value = value
  await nextTick()
  content.value.scrollTop = 0
  sheet.value.scrollTop = 0
  dialog.value.querySelector('[aria-pressed="true"]')?.scrollIntoView({ block: 'nearest' })
}

async function toggleExample(show) {
  const scroller = getComputedStyle(content.value).overflowY === 'auto' ? content.value : sheet.value
  if (show) previousScroll = scroller.scrollTop
  showingExample.value = show
  await nextTick()
  scroller.scrollTop = show ? 0 : previousScroll
  if (show) {
    example.value.focusTitle()
  } else {
    exampleButton.value.focus({ preventScroll: true })
    exampleButton.value.scrollIntoView({ block: 'nearest' })
  }
}

async function replay() {
  example.value.reset()
  await nextTick()
  example.value.focusTitle()
}

function cycleFocus(event) {
  const buttons = dialog.value.querySelectorAll('button:not(:disabled)')
  const first = buttons[0]
  const last = buttons[buttons.length - 1]
  if (event.shiftKey && (document.activeElement === first || document.activeElement === title.value)) {
    event.preventDefault()
    last.focus()
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault()
    first.focus()
  }
}
</script>

<template>
  <Teleport to="body">
    <dialog
      ref="dialog"
      role="dialog"
      aria-modal="true"
      aria-labelledby="theory-modal-title"
      :style="{ '--principle-accent': theme.accent }"
      class="theory m-auto overflow-hidden rounded-3xl border-2 border-hl-ink bg-white text-hl-ink"
      @cancel.prevent="emit('close')"
      @keydown.tab="cycleFocus"
      @pointerdown="pressedBackdrop = $event.target === dialog"
      @click.self="pressedBackdrop && emit('close')"
    >
      <div ref="sheet" class="sheet flex max-h-[calc(90dvh-4px)] flex-col">
        <header class="flex shrink-0 items-start gap-3 border-b-2 border-hl-ink p-4 sm:items-center sm:gap-4 sm:px-6 sm:py-5">
          <span class="hidden size-14 shrink-0 place-items-center rounded-2xl border-2 border-hl-ink bg-white shadow-[3px_3px_0_#1E1B2E] sm:grid">
            <component :is="theme.icon" aria-hidden="true" :size="28" :stroke-width="2.4" />
          </span>
          <div class="min-w-0 flex-1">
            <span class="inline-flex items-center gap-1.5 rounded-full border-2 border-hl-ink bg-white px-2.5 py-0.5 text-xs font-extrabold tabular-nums">
              <component :is="theme.icon" aria-hidden="true" class="sm:hidden" :size="15" />
              Prinsip #{{ current.number }}
            </span>
            <h2 id="theory-modal-title" ref="title" tabindex="-1" autofocus
              class="mt-1.5 text-xl leading-tight font-extrabold tracking-tight focus-visible:outline-hl-ink sm:text-2xl">
              {{ current.title }}
            </h2>
          </div>
          <button type="button" class="action size-11 shrink-0 bg-white" aria-label="Tutup materi" @click="emit('close')">
            <X aria-hidden="true" :size="22" :stroke-width="2.5" />
          </button>
        </header>

        <div ref="content" class="reading min-h-0 overflow-y-auto overscroll-contain">
          <div v-if="!initialHeuristicNumber" role="group" aria-label="Pilih prinsip"
            class="flex flex-wrap justify-center gap-1.5 border-b-2 border-hl-ink bg-hl-bg px-3 py-3 sm:gap-2">
            <button v-for="h in HEURISTICS_DATA" :key="h.number" type="button"
              class="action size-11 bg-white tabular-nums" :aria-pressed="number === h.number"
              :aria-label="'Prinsip ' + h.number" @click="selectPrinciple(h.number)">
              {{ h.number }}
            </button>
          </div>

          <div class="p-4 sm:p-6">
            <HeuristicVisualExample v-if="showingExample" :key="current.number" ref="example"
              :heuristic="current" @back="toggleExample(false)" />
            <div v-else class="space-y-5">
              <div>
                <p class="rounded-2xl border-2 border-hl-ink bg-hl-bg px-4 py-3 text-base leading-snug font-extrabold sm:text-lg">
                  {{ current.shortSummary }}
                </p>
                <p class="mt-3 text-sm leading-relaxed text-hl-muted sm:text-base">{{ current.theoryExplanation }}</p>
              </div>
              <section>
                <h3 class="text-base font-extrabold">Yang perlu dicek di layar</h3>
                <ul class="mt-2.5 space-y-2.5">
                  <li v-for="indicator in current.uiIndicators" :key="indicator" class="flex items-start gap-2.5 text-sm leading-relaxed">
                    <span class="tick mt-0.5 grid size-5 shrink-0 place-items-center rounded-md border-2 border-hl-ink">
                      <Check :size="13" :stroke-width="3.5" aria-hidden="true" />
                    </span>
                    {{ indicator }}
                  </li>
                </ul>
              </section>
              <button type="button" ref="exampleButton" class="action bg-hl-yellow px-4" @click="toggleExample(true)">
                <PanelsTopLeft aria-hidden="true" :size="18" /> Lihat contoh visual
              </button>
            </div>
          </div>
        </div>

        <footer class="flex shrink-0 flex-wrap items-center justify-end gap-3 border-t-2 border-hl-ink bg-hl-bg p-4 sm:px-6">
          <button type="button" class="action bg-white px-4" @click="emit('close')">Tutup</button>
          <button v-if="showingExample && isInteractive(current.number)" type="button" class="action bg-white px-4" @click="replay">
            <RotateCcw aria-hidden="true" :size="16" /> Ulangi contoh
          </button>
          <button v-if="!showingExample && allowLaunchSimulation" type="button" class="action bg-[#38BDF8] px-4"
            @click="emit('start-mission', current.missionCode)">
            Coba simulasi terkait <ArrowRight aria-hidden="true" :size="17" />
          </button>
        </footer>
      </div>
    </dialog>
  </Teleport>
</template>

<style scoped>
:global(html:has(dialog.theory[open])) { overflow: hidden; }
.theory {
  width: min(48rem, 100% - 2rem);
  max-width: none;
  max-height: 90dvh;
  box-shadow: 6px 6px 0 var(--principle-accent);
  overflow-wrap: anywhere;
}
.theory::backdrop { background: rgb(30 27 46 / 55%); }
header, .tick, .action[aria-pressed="true"] { background: var(--principle-accent); }
.action {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  min-height: 44px;
  border: 2px solid var(--color-hl-ink);
  border-radius: 999px;
  box-shadow: 2px 2px 0 var(--color-hl-ink);
  font-size: 0.875rem;
  font-weight: 800;
  cursor: pointer;
}
.action[aria-pressed="true"] { border-width: 3px; box-shadow: none; }
.theory :deep(button:focus-visible) { outline: 3px solid #1e1b2e; outline-offset: 2px; }
@media (prefers-reduced-motion: no-preference) {
  .theory[open] { animation: arrive 180ms ease-out; }
  .action { transition: transform 150ms ease; }
  .action:hover { transform: translateY(-2px); }
  .action:active { transform: translateY(1px); }
}
@keyframes arrive {
  from { opacity: 0; transform: translateY(6px) scale(.985); }
}
@media (max-height: 650px), (max-width: 480px) {
  .sheet { overflow-y: auto; overscroll-behavior: contain; }
  .reading { flex: none; overflow: visible; }
}
</style>
