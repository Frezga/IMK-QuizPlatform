<script setup>
/**
 * MwCalendar.vue — Simulasi Interaktif H2_01 (Heuristik #02: Match Between System & Real World)
 * Tema: Aplikasi Kalender / Jadwal Meeting "TeamCal"
 * Cacat: Tombol navigasi bulan menggunakan ikon panah yang terbalik (< = maju, > = mundur).
 */
import { ref, computed, watch } from 'vue'
import { CalendarDays, ChevronLeft, ChevronRight, Users, Clock, Plus, X } from 'lucide-vue-next'
import SimBrowserChrome from '@/components/simulations/SimBrowserChrome.vue'
import { useSimulationFlag } from '@/composables/useSimulationFlag'

const props = defineProps({
  isFlagMode: { type: Boolean, default: false },
  resetTrigger: { type: Number, default: 0 },
  selectedElementId: { type: String, default: '' },
})

const emit = defineEmits(['flag-element'])
const { handleFlagClick, flagRingClass } = useSimulationFlag(props, emit, {
  ringColor: 'ring-teal-600',
  hoverRingColor: 'hover:ring-teal-400',
  selectedBg: 'bg-teal-50',
})

const currentOffset = ref(0) // 0 = Nov 2026
const selectedDay = ref(null)
const newEventTitle = ref('')

const INITIAL_EVENTS = [
  { day: 5, title: 'Sprint Review', timeRange: '09:00 – 11:00 WIB' },
  { day: 12, title: 'Demo Produk', timeRange: '13:00 – 15:00 WIB' },
  { day: 20, title: 'Retrospective', timeRange: '15:30 – 16:30 WIB' },
]
const events = ref(INITIAL_EVENTS.map((e) => ({ ...e })))

const MONTHS = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember']

const monthLabel = computed(() => {
  const d = new Date(2026, 10 + currentOffset.value, 1)
  return `${MONTHS[d.getMonth()]} ${d.getFullYear()}`
})

/* CACAT: tombol < dan > dipasang terbalik — < seharusnya mundur tapi malah maju */
function handlePrev(event) {
  if (props.isFlagMode) {
    handleFlagClick('month-nav-arrows', 'Tombol Navigasi Bulan (Panah < >)', event)
    return
  }
  currentOffset.value += 1
  selectedDay.value = null
}
function handleNext(event) {
  if (props.isFlagMode) {
    handleFlagClick('month-nav-arrows', 'Tombol Navigasi Bulan (Panah < >)', event)
    return
  }
  currentOffset.value -= 1
  selectedDay.value = null
}

const days = computed(() => {
  const year = 2026
  const month = 10 + currentOffset.value
  const first = new Date(year, month, 1).getDay()
  const total = new Date(year, month + 1, 0).getDate()
  const cells = []
  for (let i = 0; i < first; i++) cells.push(null)
  for (let d = 1; d <= total; d++) cells.push(d)
  return cells
})

const selectedDayEvent = computed(() => {
  if (!selectedDay.value) return null
  return events.value.find((e) => e.day === selectedDay.value) || null
})

function handleDayClick(day, event) {
  if (props.isFlagMode) {
    handleFlagClick('calendar-grid', 'Grid Tanggal Kalender', event)
    return
  }
  if (!day) return
  selectedDay.value = selectedDay.value === day ? null : day
  newEventTitle.value = ''
}

function addQuickEvent() {
  if (!selectedDay.value || !newEventTitle.value.trim()) return
  events.value.push({
    day: selectedDay.value,
    title: newEventTitle.value.trim(),
    timeRange: '10:00 – 11:00 WIB',
  })
  events.value.sort((a, b) => a.day - b.day)
  newEventTitle.value = ''
}

function handleEventRowClick(day, event) {
  if (props.isFlagMode) {
    handleFlagClick('event-schedule-list', 'Daftar Jadwal Acara Bulan Ini', event)
    return
  }
  selectedDay.value = day
}

function resetSimulation() {
  currentOffset.value = 0
  selectedDay.value = null
  newEventTitle.value = ''
  events.value = INITIAL_EVENTS.map((e) => ({ ...e }))
}
watch(() => props.resetTrigger, resetSimulation)
</script>

<template>
  <SimBrowserChrome
    url="https://app.teamcal.io/calendar/november"
    app-name="TeamCal"
    chrome-class="bg-teal-900 border-teal-800 text-teal-200"
    url-pill-class="bg-teal-800 border-teal-700 text-teal-100"
    surface-class="bg-white text-slate-900"
  >
    <!-- Header -->
    <div class="flex items-center justify-between gap-3 border-b border-slate-200 px-5 py-3.5">
      <div class="flex items-center gap-2.5">
        <span class="flex h-9 w-9 items-center justify-center rounded-lg bg-teal-600 text-white">
          <CalendarDays class="h-4 w-4" />
        </span>
        <div>
          <p class="text-sm font-extrabold text-slate-900">TeamCal</p>
          <p class="text-[11px] text-slate-500">Jadwal Tim &amp; Meeting</p>
        </div>
      </div>
      <div
        class="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs text-slate-600 transition-shadow"
        :class="flagRingClass('team-members-pill')"
        @click="isFlagMode && handleFlagClick('team-members-pill', 'Info Anggota Tim Aktif', $event)"
      >
        <Users class="h-3.5 w-3.5" />
        5 Anggota
      </div>
    </div>

    <div class="p-5 space-y-4">
      <!-- Month Navigator — TARGET CACAT (panah terbalik) -->
      <div class="flex items-center justify-between">
        <button
          type="button"
          class="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-teal-50 hover:text-teal-700 hover:border-teal-200"
          :class="flagRingClass('month-nav-arrows')"
          @click="handlePrev($event)"
        >
          <ChevronLeft class="h-3.5 w-3.5" />
          Sebelumnya
        </button>
        <p class="text-sm font-bold text-slate-800">{{ monthLabel }}</p>
        <button
          type="button"
          class="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-teal-50 hover:text-teal-700 hover:border-teal-200"
          :class="flagRingClass('month-nav-arrows')"
          @click="handleNext($event)"
        >
          Berikutnya
          <ChevronRight class="h-3.5 w-3.5" />
        </button>
      </div>

      <!-- Calendar Grid -->
      <div
        class="rounded-xl border border-slate-200 overflow-hidden transition-shadow"
        :class="flagRingClass('calendar-grid')"
        @click="isFlagMode && handleFlagClick('calendar-grid', 'Grid Tanggal Kalender', $event)"
      >
        <!-- Day headers -->
        <div class="grid grid-cols-7 border-b border-slate-100 bg-slate-50">
          <div v-for="d in ['Min','Sen','Sel','Rab','Kam','Jum','Sab']" :key="d"
            class="py-2 text-center text-[11px] font-bold text-slate-500">{{ d }}</div>
        </div>
        <!-- Day cells -->
        <div class="grid grid-cols-7">
          <div
            v-for="(day, idx) in days"
            :key="idx"
            class="relative flex flex-col items-center border-b border-r border-slate-100 py-2 text-xs last:border-r-0"
            :class="[
              day ? 'cursor-pointer hover:bg-teal-50' : '',
              selectedDay === day && day && !isFlagMode ? 'bg-teal-600 font-bold text-white hover:bg-teal-600' : 'text-slate-700',
              { 'pointer-events-none': isFlagMode },
            ]"
            @click.stop="handleDayClick(day, $event)"
          >
            <span>{{ day || '' }}</span>
            <span
              v-if="day && events.find(e => e.day === day)"
              class="mt-0.5 h-1.5 w-1.5 rounded-full"
              :class="selectedDay === day && !isFlagMode ? 'bg-white' : 'bg-teal-500'"
            />
          </div>
        </div>
      </div>

      <!-- Detail Tanggal Terpilih — langsung tampil tepat di bawah kalender -->
      <div
        v-if="selectedDay && !isFlagMode"
        class="rounded-xl border border-teal-200 bg-teal-50/70 p-3.5 text-xs space-y-2"
      >
        <div class="flex items-center justify-between gap-2">
          <p class="font-bold text-teal-900">
            {{ selectedDay }} {{ monthLabel }}
          </p>
          <button
            type="button"
            class="text-teal-700 hover:text-teal-950"
            @click="selectedDay = null"
          >
            <X class="h-3.5 w-3.5" />
          </button>
        </div>
        <div v-if="selectedDayEvent" class="flex items-center gap-2 rounded-lg bg-white border border-teal-100 px-3 py-2">
          <Clock class="h-3.5 w-3.5 shrink-0 text-teal-600" />
          <div>
            <p class="font-bold text-slate-800">{{ selectedDayEvent.title }}</p>
            <p class="text-[11px] text-slate-500">{{ selectedDayEvent.timeRange }}</p>
          </div>
        </div>
        <div v-else class="space-y-2">
          <p class="text-[11px] text-slate-600">Tidak ada acara terjadwal pada tanggal ini.</p>
          <div class="flex gap-2">
            <input
              v-model="newEventTitle"
              type="text"
              placeholder="Tambah agenda rapat baru..."
              class="flex-1 rounded-lg border border-teal-200 bg-white px-2.5 py-1.5 text-xs focus:border-teal-500 focus:outline-none"
              @keyup.enter="addQuickEvent"
            />
            <button
              type="button"
              class="inline-flex items-center gap-1 rounded-lg bg-teal-600 px-3 py-1.5 text-[11px] font-bold text-white hover:bg-teal-700"
              @click="addQuickEvent"
            >
              <Plus class="h-3 w-3" /> Tambah
            </button>
          </div>
        </div>
      </div>

      <!-- Event List (Waktu Manusiawi) -->
      <div
        class="rounded-xl border border-slate-200 bg-white transition-shadow"
        :class="flagRingClass('event-schedule-list')"
        @click="isFlagMode && handleFlagClick('event-schedule-list', 'Daftar Jadwal Acara Bulan Ini', $event)"
      >
        <div class="border-b border-slate-100 px-4 py-2.5">
          <p class="text-xs font-bold text-slate-700">Jadwal Bulan Ini</p>
        </div>
        <div class="divide-y divide-slate-100">
          <button
            v-for="ev in events"
            :key="`${ev.day}-${ev.title}`"
            type="button"
            class="flex w-full items-center gap-3 px-4 py-3 text-left transition-colors"
            :class="[
              selectedDay === ev.day && !isFlagMode ? 'bg-teal-50/70' : 'hover:bg-slate-50',
              { 'pointer-events-none': isFlagMode },
            ]"
            @click.stop="handleEventRowClick(ev.day, $event)"
          >
            <Clock class="h-3.5 w-3.5 shrink-0 text-teal-500" />
            <div class="min-w-0 flex-1">
              <p class="text-xs font-semibold text-slate-800">{{ ev.title }}</p>
              <p class="text-[11px] text-slate-400">Tanggal {{ ev.day }} · {{ ev.timeRange }}</p>
            </div>
          </button>
        </div>
      </div>
    </div>
  </SimBrowserChrome>
</template>
