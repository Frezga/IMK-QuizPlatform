<script setup>
/**
 * FeTaskManager.vue — Simulasi Interaktif H7_01 (Heuristik #07: Flexibility and Efficiency of Use)
 * Tema: Aplikasi Manajemen Proyek "SprintDesk"
 * Cacat: Tidak ada checkbox multi-select, tidak ada bulk action, tidak ada shortcut keyboard —
 *        pengguna mahir harus menutup/membuka setiap task satu per satu untuk mengubah statusnya.
 */
import { ref, watch, computed } from 'vue'
import { CheckSquare, Square, ChevronDown, ChevronUp, Zap, Users2, Flag } from 'lucide-vue-next'
import SimBrowserChrome from '@/components/simulations/SimBrowserChrome.vue'
import { useSimulationFlag } from '@/composables/useSimulationFlag'

const props = defineProps({
  isFlagMode: { type: Boolean, default: false },
  resetTrigger: { type: Number, default: 0 },
  selectedElementId: { type: String, default: '' },
})

const emit = defineEmits(['flag-element'])
const { handleFlagClick, flagRingClass } = useSimulationFlag(props, emit, {
  ringColor: 'ring-lime-600',
  hoverRingColor: 'hover:ring-lime-400',
  selectedBg: 'bg-lime-50',
})

const tasks = ref([
  { id: 1, title: 'Desain wireframe halaman login', assignee: 'Rafi', status: 'todo', priority: 'High', expanded: false },
  { id: 2, title: 'Review komponen button library', assignee: 'Nisa', status: 'todo', priority: 'Medium', expanded: false },
  { id: 3, title: 'Setup CI/CD pipeline staging', assignee: 'Bagas', status: 'todo', priority: 'High', expanded: false },
  { id: 4, title: 'Tulis unit test auth module', assignee: 'Rafi', status: 'todo', priority: 'Low', expanded: false },
  { id: 5, title: 'Presentasi sprint ke stakeholder', assignee: 'Nisa', status: 'todo', priority: 'High', expanded: false },
])
const statusMsg = ref('')
const actionCount = ref(0)

function resetSimulation() {
  tasks.value = tasks.value.map(t => ({ ...t, status: 'todo', expanded: false }))
  statusMsg.value = ''
  actionCount.value = 0
}
watch(() => props.resetTrigger, resetSimulation)

const doneCount = computed(() => tasks.value.filter(t => t.status === 'done').length)

function handleToggleExpand(taskId, event) {
  if (props.isFlagMode) {
    handleFlagClick('no-bulk-task-list', 'Daftar Task Tanpa Checkbox & Bulk Action', event)
    return
  }
  event.stopPropagation()
  tasks.value = tasks.value.map(t =>
    t.id === taskId ? { ...t, expanded: !t.expanded } : t
  )
  statusMsg.value = `Task ${taskId} dikembangkan. Harus buka satu per satu untuk ubah status.`
  actionCount.value++
}

function handleMarkDone(taskId, event) {
  if (props.isFlagMode) {
    handleFlagClick('no-bulk-task-list', 'Daftar Task Tanpa Checkbox & Bulk Action', event)
    return
  }
  event.stopPropagation()
  tasks.value = tasks.value.map(t =>
    t.id === taskId ? { ...t, status: t.status === 'done' ? 'todo' : 'done' } : t
  )
  actionCount.value++
  if (actionCount.value >= 3) {
    statusMsg.value = `Sudah ${actionCount.value} kali klik. Bayangkan mengelola 50+ task tanpa checkbox massal!`
  } else {
    statusMsg.value = `Task diperbarui. Klik ${3 - actionCount.value} kali lagi untuk merasakan perbedaannya.`
  }
}

function handleSprintBtn(event) {
  if (props.isFlagMode) {
    handleFlagClick('sprint-header-bar', 'Header Sprint & Tombol Sprint Baru', event)
    return
  }
  statusMsg.value = 'Sprint baru dimulai.'
}

const priorityColor = {
  High: 'bg-rose-50 text-rose-600',
  Medium: 'bg-amber-50 text-amber-600',
  Low: 'bg-slate-100 text-slate-500',
}
</script>

<template>
  <SimBrowserChrome
    url="https://app.sprintdesk.io/project/heurilab/backlog"
    app-name="SprintDesk"
    chrome-class="bg-lime-950 border-lime-900 text-lime-200"
    url-pill-class="bg-lime-900 border-lime-800 text-lime-100"
    surface-class="bg-slate-50 text-slate-900"
  >
    <!-- Header -->
    <div class="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-5 py-3.5">
      <div class="flex items-center gap-2.5">
        <span class="flex h-9 w-9 items-center justify-center rounded-lg bg-lime-600 text-white">
          <Zap class="h-4 w-4" />
        </span>
        <div>
          <p class="text-sm font-extrabold text-slate-900">SprintDesk</p>
          <p class="text-[11px] text-slate-500">Manajemen Proyek Agile</p>
        </div>
      </div>
      <div
        class="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs text-slate-600 transition-shadow"
        :class="flagRingClass('team-pill')"
        @click="isFlagMode && handleFlagClick('team-pill', 'Info Anggota Tim', $event)"
      >
        <Users2 class="h-3.5 w-3.5" />
        3 Anggota
      </div>
    </div>

    <div class="p-4 space-y-3">
      <!-- Sprint Header Decoy -->
      <div
        class="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 transition-shadow"
        :class="flagRingClass('sprint-header-bar')"
        @click="isFlagMode && handleFlagClick('sprint-header-bar', 'Header Sprint & Tombol Sprint Baru', $event)"
      >
        <div>
          <p class="text-xs font-bold text-slate-800">Sprint 7 · 25 Nov – 8 Des 2026</p>
          <p class="text-[11px] text-slate-400">{{ doneCount }}/{{ tasks.length }} task selesai</p>
        </div>
        <button
          type="button"
          class="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-lime-50 hover:text-lime-700 hover:border-lime-200 transition-colors"
          :class="{ 'pointer-events-none': isFlagMode }"
          @click.stop="handleSprintBtn($event)"
        >
          + Sprint Baru
        </button>
      </div>

      <!-- TARGET CACAT: Task list tanpa bulk action -->
      <div
        class="rounded-xl border border-slate-200 bg-white overflow-hidden transition-shadow"
        :class="flagRingClass('no-bulk-task-list')"
        @click="isFlagMode && handleFlagClick('no-bulk-task-list', 'Daftar Task Tanpa Checkbox & Bulk Action', $event)"
      >
        <div class="border-b border-slate-100 bg-slate-50 px-4 py-2.5">
          <p class="text-xs font-bold text-slate-700">Backlog Tasks ({{ tasks.length }})</p>
          <!-- CACAT: tidak ada "Select All" checkbox di sini -->
        </div>
        <div class="divide-y divide-slate-100">
          <div
            v-for="task in tasks"
            :key="task.id"
            class="px-4 py-2.5"
          >
            <div class="flex items-center gap-3">
              <!-- CACAT: tidak ada checkbox untuk multi-select -->
              <button
                type="button"
                class="shrink-0 text-slate-300 hover:text-lime-600 transition-colors"
                :class="[task.status === 'done' ? 'text-lime-500' : '', { 'pointer-events-none': isFlagMode }]"
                @click.stop="handleMarkDone(task.id, $event)"
              >
                <component :is="task.status === 'done' ? CheckSquare : Square" class="h-4 w-4" />
              </button>
              <p
                class="flex-1 text-xs"
                :class="task.status === 'done' ? 'text-slate-400 line-through' : 'font-semibold text-slate-800'"
              >
                {{ task.title }}
              </p>
              <span class="rounded-full px-2 py-0.5 text-[11px] font-medium" :class="priorityColor[task.priority]">
                {{ task.priority }}
              </span>
              <!-- Harus klik per task untuk expand detail — tidak ada shortcut -->
              <button
                type="button"
                class="text-slate-400 hover:text-slate-600"
                :class="{ 'pointer-events-none': isFlagMode }"
                @click.stop="handleToggleExpand(task.id, $event)"
              >
                <component :is="task.expanded ? ChevronUp : ChevronDown" class="h-3.5 w-3.5" />
              </button>
            </div>
            <div v-if="task.expanded" class="ml-7 mt-2 text-[11px] text-slate-500">
              Assignee: {{ task.assignee }} · Status: {{ task.status === 'done' ? 'Selesai' : 'Belum' }}
            </div>
          </div>
        </div>
      </div>

      <p v-if="statusMsg && !isFlagMode" class="rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-xs text-slate-700">
        {{ statusMsg }}
      </p>
    </div>
  </SimBrowserChrome>
</template>
