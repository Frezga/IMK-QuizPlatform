<script setup>
/**
 * EpFlightBooking.vue — Simulasi Interaktif #2 (Heuristik #05: Error Prevention)
 * Gaya Web: Travel OTA "SkyPass Travel" (Sky Blue & Coral Orange)
 */
import { ref, watch } from 'vue'
import { Plane, ArrowLeftRight, Calendar, Users, Briefcase, Search, AlertCircle } from 'lucide-vue-next'
import SimBrowserChrome from '@/components/simulations/SimBrowserChrome.vue'
import { useSimulationFlag } from '@/composables/useSimulationFlag'

const props = defineProps({
  isFlagMode: { type: Boolean, default: false },
  resetTrigger: { type: Number, default: 0 },
  selectedElementId: { type: String, default: '' },
})

const emit = defineEmits(['flag-element'])
const { handleFlagClick, flagRingClass } = useSimulationFlag(props, emit, {
  ringColor: 'ring-sky-600',
  hoverRingColor: 'hover:ring-sky-400',
  selectedBg: 'bg-sky-50',
})

const origin = ref('Jakarta (CGK)')
const destination = ref('Denpasar (DPS)')
const departDate = ref('2026-12-20')
const returnDate = ref('2026-12-15') // Default sengaja rawan: pulang lebih awal dari berangkat!
const passengers = ref(1)
const extraBaggage = ref(false)
const searchAttempted = ref(false)
const isInvalidSchedule = ref(false)
const selectedFlightCode = ref('')

const SAMPLE_FLIGHTS = [
  { code: 'GA-402', airline: 'Garuda Indonesia', depart: '07:15', arrive: '10:05', price: 1450000 },
  { code: 'QG-680', airline: 'Citilink', depart: '10:30', arrive: '13:20', price: 980000 },
  { code: 'ID-6510', airline: 'Batik Air', depart: '15:45', arrive: '18:35', price: 1180000 },
]

function resetSimulation() {
  origin.value = 'Jakarta (CGK)'
  destination.value = 'Denpasar (DPS)'
  departDate.value = '2026-12-20'
  returnDate.value = '2026-12-15'
  passengers.value = 1
  extraBaggage.value = false
  searchAttempted.value = false
  isInvalidSchedule.value = false
  selectedFlightCode.value = ''
}

watch(() => props.resetTrigger, resetSimulation)

function swapRoute() {
  if (props.isFlagMode) return
  const temp = origin.value
  origin.value = destination.value
  destination.value = temp
  searchAttempted.value = false
}

function changePassengers(delta) {
  if (props.isFlagMode) return
  const next = passengers.value + delta
  if (next >= 1 && next <= 6) passengers.value = next
}

function handleSearchFlights(event) {
  if (props.isFlagMode) {
    handleFlagClick('search-flight-cta', 'Tombol "Cari Tiket Pesawat"', event)
    return
  }

  searchAttempted.value = true
  selectedFlightCode.value = ''
  isInvalidSchedule.value = returnDate.value < departDate.value || departDate.value < '2026-11-29'
}
</script>

<template>
  <SimBrowserChrome
    url="https://skypass.travel/flights/search"
    app-name="SkyPass Travel"
    chrome-class="bg-sky-950 border-sky-900 text-sky-200"
    url-pill-class="bg-sky-900/70 border-sky-800 text-sky-100"
    surface-class="bg-sky-50/60 text-slate-900"
  >
    <!-- Hero Travel Banner -->
    <div class="bg-gradient-to-r from-sky-600 to-cyan-600 px-5 py-4 text-white">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="flex items-center gap-2">
          <span class="flex h-8 w-8 items-center justify-center rounded-lg bg-white/20">
            <Plane class="h-4 w-4" />
          </span>
          <div>
            <h3 class="text-sm font-extrabold tracking-tight">SkyPass Tiket Pesawat</h3>
            <p class="text-[11px] text-sky-100">Cari &amp; pesan tiket pulang-pergi domestik</p>
          </div>
        </div>
        <span class="rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-medium">
          Pulang-Pergi
        </span>
      </div>
    </div>

    <div class="p-4 sm:p-6">
      <div class="rounded-xl border border-sky-200/80 bg-white p-4 shadow-xs sm:p-5">
        <div class="grid gap-4 md:grid-cols-12">
          <!-- Decoy 1: Rute Penerbangan -->
          <div
            class="flex items-center justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 transition-shadow md:col-span-5"
            :class="flagRingClass('route-swap-bar')"
            @click="isFlagMode && handleFlagClick('route-swap-bar', 'Pemilih Rute Asal & Tujuan Penerbangan', $event)"
          >
            <div class="min-w-0">
              <p class="text-[10px] font-semibold uppercase text-slate-400">Dari</p>
              <p class="truncate text-xs font-bold text-slate-900">{{ origin }}</p>
            </div>
            <button
              type="button"
              class="shrink-0 rounded-full border border-slate-200 bg-white p-1.5 text-sky-600 hover:bg-sky-50"
              :class="{ 'pointer-events-none': isFlagMode }"
              aria-label="Tukar kota asal dan tujuan"
              @click.stop="swapRoute"
            >
              <ArrowLeftRight class="h-3.5 w-3.5" />
            </button>
            <div class="min-w-0 text-right">
              <p class="text-[10px] font-semibold uppercase text-slate-400">Ke</p>
              <p class="truncate text-xs font-bold text-slate-900">{{ destination }}</p>
            </div>
          </div>

          <!-- CACAT DESAIN INTI (#05): Input tanggal membiarkan tanggal lampau & tanggal pulang lebih awal dari tanggal berangkat -->
          <div
            class="grid grid-cols-2 gap-2.5 rounded-lg border border-slate-200 bg-slate-50 p-2.5 transition-shadow md:col-span-7"
            :class="flagRingClass('date-picker-group')"
            @click="isFlagMode && handleFlagClick('date-picker-group', 'Pemilih Tanggal Berangkat & Pulang', $event)"
          >
            <div>
              <label class="flex items-center gap-1 text-[10px] font-semibold uppercase text-slate-500">
                <Calendar class="h-3 w-3 text-sky-600" />
                Tanggal Berangkat
              </label>
              <input
                v-model="departDate"
                type="date"
                :disabled="isFlagMode"
                class="mt-1 w-full rounded border border-slate-200 bg-white px-2 py-1 text-xs font-medium text-slate-800 focus:border-sky-500 focus:outline-none"
                @click.stop
              />
            </div>
            <div>
              <label class="flex items-center gap-1 text-[10px] font-semibold uppercase text-slate-500">
                <Calendar class="h-3 w-3 text-orange-500" />
                Tanggal Pulang
              </label>
              <input
                v-model="returnDate"
                type="date"
                :disabled="isFlagMode"
                class="mt-1 w-full rounded border border-slate-200 bg-white px-2 py-1 text-xs font-medium text-slate-800 focus:border-sky-500 focus:outline-none"
                @click.stop
              />
            </div>
          </div>
        </div>

        <div class="mt-4 flex flex-col gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:items-center sm:justify-between">
          <div class="flex flex-wrap items-center gap-2.5">
            <!-- Decoy 2: Penumpang -->
            <div
              class="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs transition-shadow"
              :class="flagRingClass('passenger-counter')"
              @click="isFlagMode && handleFlagClick('passenger-counter', 'Pengatur Jumlah Penumpang Kabin', $event)"
            >
              <Users class="h-3.5 w-3.5 text-sky-600" />
              <span class="font-semibold text-slate-800">{{ passengers }} Dewasa</span>
              <div class="flex items-center gap-1 pl-1">
                <button
                  type="button"
                  class="h-5 w-5 rounded border border-slate-300 bg-white text-[11px] font-bold"
                  :class="{ 'pointer-events-none': isFlagMode }"
                  @click.stop="changePassengers(-1)"
                >
                  -
                </button>
                <button
                  type="button"
                  class="h-5 w-5 rounded border border-slate-300 bg-white text-[11px] font-bold"
                  :class="{ 'pointer-events-none': isFlagMode }"
                  @click.stop="changePassengers(1)"
                >
                  +
                </button>
              </div>
            </div>

            <!-- Decoy 3: Bagasi Tambahan -->
            <label
              class="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 transition-shadow"
              :class="flagRingClass('baggage-addon-toggle')"
              @click="isFlagMode && handleFlagClick('baggage-addon-toggle', 'Opsi Tambahan Bagasi 20kg', $event)"
            >
              <input
                v-model="extraBaggage"
                type="checkbox"
                :disabled="isFlagMode"
                class="accent-sky-600"
                @click.stop
              />
              <Briefcase class="h-3.5 w-3.5 text-slate-500" />
              <span>Tambah Bagasi 20 kg</span>
            </label>
          </div>

          <!-- Decoy 4: Tombol Cari -->
          <button
            type="button"
            class="inline-flex items-center justify-center gap-2 rounded-lg bg-orange-500 px-4 py-2 text-xs font-bold text-white shadow-xs transition-colors hover:bg-orange-600"
            :class="flagRingClass('search-flight-cta')"
            @click="handleSearchFlights($event)"
          >
            <Search class="h-3.5 w-3.5" />
            <span>Cari Tiket Pesawat</span>
          </button>
        </div>

        <!-- Hasil Pencarian Penerbangan -->
        <div v-if="searchAttempted && !isFlagMode" class="mt-4">
          <div
            v-if="isInvalidSchedule"
            class="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs text-slate-700"
          >
            <AlertCircle class="mt-0.5 h-4 w-4 shrink-0 text-rose-500" />
            <div>
              <p class="font-bold text-slate-900">0 Penerbangan Ditemukan</p>
              <p class="mt-0.5 text-[11px] text-slate-600">
                Tidak ada rute tersedia untuk {{ origin }} → {{ destination }} dengan jadwal berangkat <strong>{{ departDate }}</strong> dan pulang <strong>{{ returnDate }}</strong>.
              </p>
            </div>
          </div>

          <div v-else class="space-y-2">
            <p class="text-[11px] font-bold text-slate-600">
              Penerbangan Tersedia ({{ origin }} → {{ destination }} · {{ passengers }} Dewasa{{ extraBaggage ? ' + Bagasi 20kg' : '' }})
            </p>
            <div
              v-for="fl in SAMPLE_FLIGHTS"
              :key="fl.code"
              class="flex flex-wrap items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-xs transition-colors"
              :class="selectedFlightCode === fl.code ? 'border-sky-500 bg-sky-50' : 'border-slate-200 bg-white'"
            >
              <div>
                <p class="font-bold text-slate-900">{{ fl.airline }} ({{ fl.code }})</p>
                <p class="text-[11px] text-slate-500">{{ fl.depart }} – {{ fl.arrive }} · Langsung</p>
              </div>
              <div class="flex items-center gap-2.5">
                <span class="font-extrabold text-orange-600 tabular-nums">
                  Rp{{ ((fl.price + (extraBaggage ? 180000 : 0)) * passengers).toLocaleString('id-ID') }}
                </span>
                <button
                  type="button"
                  class="rounded-lg px-2.5 py-1 text-[11px] font-bold transition-colors"
                  :class="selectedFlightCode === fl.code ? 'bg-emerald-600 text-white' : 'bg-sky-600 text-white hover:bg-sky-700'"
                  @click="selectedFlightCode = fl.code"
                >
                  {{ selectedFlightCode === fl.code ? 'Dipilih ✓' : 'Pilih' }}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </SimBrowserChrome>
</template>
