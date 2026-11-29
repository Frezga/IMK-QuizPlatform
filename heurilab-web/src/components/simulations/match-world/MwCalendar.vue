<script setup>
/**
 * MwCalendar.vue — Simulasi Interaktif H2_01 (Heuristik #02: Match Between System & Real World)
 * Tema: Aplikasi Kalender / Jadwal Meeting "TeamCal"
 * Cacat: Tombol navigasi bulan menggunakan ikon panah yang terbalik (< = maju, > = mundur)
 *        dan tanggal ditampilkan dalam format epoch Unix yang tidak dimengerti pengguna awam.
 */
import { ref, computed, watch } from 'vue'
import { CalendarDays, ChevronLeft, ChevronRight, Users, Clock } from 'lucide-vue-next'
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
const statusMsg = ref('')
const selectedDay = ref(null)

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
  currentOffset.value += 1 // CACAT: harusnya -1
  statusMsg.value = `Tombol "‹" ditekan → kalender malah berpindah ke depan ke ${monthLabel.value}.`
}
function handleNext(event) {
  if (props.isFlagMode) {
    handleFlagClick('month-nav-arrows', 'Tombol Navigasi Bulan (Panah < >)', event)
    return
  }
  currentOffset.value -= 1 // CACAT: harusnya +1
  statusMsg.value = `Tombol "›" ditekan → kalender malah mundur ke ${monthLabel.value}.`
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

/* CACAT: event ditampilkan dalam format epoch */
const events = [
  { day: 5, title: 'Sprint Review', epochStart: 1762300800, epochEnd: 1762308000 },
  { day: 12, title: 'Demo Produk', epochStart: 1762905600, epochEnd: 1762912800 },
  { day: 20, title: 'Retrospective', epochStart: 1763596800, epochEnd: 1763604000 },
]

function handleDayClick(day, event) {
  if (props.isFlagMode) {
    handleFlagClick('calendar-grid', 'Grid Tanggal Kalender', event)
    return
  }
  if (!day) return
  selectedDay.value = day
  const ev = events.find(e => e.day === day)
  if (ev) {
    statusMsg.value = `Acara: ${ev.title} · Mulai: ${ev.epochStart} · Selesai: ${ev.epochEnd}`
  } else {
    statusMsg.value = `Tanggal ${day} dipilih. Tidak ada acara terjadwal.`
  }
}

function handleEventBadgeClick(event) {
  if (props.isFlagMode) {
    handleFlagClick('epoch-event-badge', 'Badge Event dengan Format Epoch', event)
    return
  }
  statusMsg.value = 'Waktu event: 1762300800 s/d 1762308000. Format epoch tidak terbaca pengguna awam.'
}

function resetSimulation() {
  currentOffset.value = 0
  statusMsg.value = ''
  selectedDay.value = null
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
          <p class="text-[11px] text-slate-500">Jadwal Tim & Meeting</p>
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
              selectedDay === day && day ? 'bg-teal-100 font-bold text-teal-700' : 'text-slate-700',
              { 'pointer-events-none': isFlagMode },
            ]"
            @click.stop="handleDayClick(day, $event)"
          >
            <span>{{ day || '' }}</span>
            <span
              v-if="day && events.find(e => e.day === day)"
              class="mt-0.5 h-1.5 w-1.5 rounded-full bg-teal-500"
            />
          </div>
        </div>
      </div>

      <!-- Event List — TARGET CACAT (epoch format) -->
      <div
        class="rounded-xl border border-slate-200 bg-white transition-shadow"
        :class="flagRingClass('epoch-event-badge')"
        @click="handleEventBadgeClick($event)"
      >
        <div class="border-b border-slate-100 px-4 py-2.5">
          <p class="text-xs font-bold text-slate-700">Jadwal Bulan Ini</p>
        </div>
        <div class="divide-y divide-slate-100">
          <div v-for="ev in events" :key="ev.day" class="flex items-center gap-3 px-4 py-3">
            <Clock class="h-3.5 w-3.5 shrink-0 text-teal-500" />
            <div class="min-w-0 flex-1">
              <p class="text-xs font-semibold text-slate-800">{{ ev.title }}</p>
              <!-- CACAT: waktu ditampilkan dalam format epoch -->
              <p class="text-[11px] text-slate-400">{{ ev.epochStart }} – {{ ev.epochEnd }}</p>
            </div>
          </div>
        </div>
      </div>

      <p v-if="statusMsg && !isFlagMode" class="rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs text-slate-700">
        {{ statusMsg }}
      </p>
    </div>
  </SimBrowserChrome>
</template>
