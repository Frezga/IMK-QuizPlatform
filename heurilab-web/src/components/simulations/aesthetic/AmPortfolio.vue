<script setup>
/**
 * AmPortfolio.vue — Simulasi Interaktif H8_01 (Heuristik #08: Aesthetic and Minimalist Design)
 * Tema: Halaman Profil Portofolio Freelancer "TalentFolio"
 * Cacat: Profil dipenuhi badge, label status, dan metadata tidak relevan yang mengalihkan
 *        perhatian dari informasi utama (nama, keahlian, tombol hubungi).
 */
import { ref, watch } from 'vue'
import { Star, Award, Zap, Shield, Mail, Globe, Briefcase, TrendingUp, Coffee } from 'lucide-vue-next'
import SimBrowserChrome from '@/components/simulations/SimBrowserChrome.vue'
import { useSimulationFlag } from '@/composables/useSimulationFlag'

const props = defineProps({
  isFlagMode: { type: Boolean, default: false },
  resetTrigger: { type: Number, default: 0 },
  selectedElementId: { type: String, default: '' },
})

const emit = defineEmits(['flag-element'])
const { handleFlagClick, flagRingClass } = useSimulationFlag(props, emit, {
  ringColor: 'ring-amber-600',
  hoverRingColor: 'hover:ring-amber-400',
  selectedBg: 'bg-amber-50',
})

const statusMsg = ref('')

function resetSimulation() { statusMsg.value = '' }
watch(() => props.resetTrigger, resetSimulation)

function handleContactClick(event) {
  if (props.isFlagMode) {
    handleFlagClick('contact-btn', 'Tombol "Hubungi Saya"', event)
    return
  }
  statusMsg.value = 'Form kontak dibuka. Tombol ini sulit ditemukan di antara banyak badge dan dekorasi.'
}

function handleBadgeClutter(event) {
  if (props.isFlagMode) {
    handleFlagClick('badge-clutter-section', 'Blok Badge & Dekorasi Berlebihan', event)
    return
  }
  statusMsg.value = 'Area badge dipilih. Badge ini tidak menambah informasi nyata bagi klien potensial.'
}

function handlePortfolioPrev(event) {
  if (props.isFlagMode) {
    handleFlagClick('portfolio-grid', 'Grid Portofolio Proyek', event)
    return
  }
  statusMsg.value = 'Portofolio proyek dilihat.'
}
</script>

<template>
  <SimBrowserChrome
    url="https://talentfolio.id/profile/dewi-anggraeni"
    app-name="TalentFolio"
    chrome-class="bg-amber-950 border-amber-900 text-amber-200"
    url-pill-class="bg-amber-900 border-amber-800 text-amber-100"
    surface-class="bg-slate-50 text-slate-900"
  >
    <!-- Profile Header -->
    <div class="bg-gradient-to-r from-amber-500 to-orange-500 px-5 py-5">
      <div class="flex flex-wrap items-start gap-3">
        <div class="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-white text-2xl font-extrabold text-amber-600 shadow">
          DA
        </div>
        <div class="flex-1 min-w-0">
          <div class="flex flex-wrap items-center gap-2">
            <p class="text-base font-extrabold text-white">Dewi Anggraeni</p>
            <!-- CACAT: badge berlebihan berjejer di nama -->
            <span class="rounded-full bg-white/20 px-2 py-0.5 text-[11px] font-bold text-white">PRO ✓</span>
            <span class="rounded-full bg-yellow-300/30 px-2 py-0.5 text-[11px] font-bold text-yellow-100">TOP 5%</span>
            <span class="rounded-full bg-white/10 px-2 py-0.5 text-[11px] text-white">ID: TF-002841</span>
          </div>
          <p class="mt-0.5 text-sm text-amber-100">UI/UX Designer · Freelancer</p>
        </div>
      </div>
    </div>

    <div class="p-5 space-y-4">
      <!-- TARGET CACAT: Blok badge dan metadata tidak relevan -->
      <div
        class="rounded-xl border border-amber-200 bg-amber-50 p-4 transition-shadow"
        :class="flagRingClass('badge-clutter-section')"
        @click="handleBadgeClutter($event)"
      >
        <p class="mb-3 text-xs font-bold text-amber-700">Pencapaian &amp; Statistik</p>
        <div class="flex flex-wrap gap-2">
          <span class="inline-flex items-center gap-1 rounded-full border border-amber-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-amber-700">
            <Star class="h-3 w-3 fill-current" /> 4.98/5.0
          </span>
          <span class="inline-flex items-center gap-1 rounded-full border border-orange-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-orange-700">
            <Award class="h-3 w-3" /> Best Designer 2025
          </span>
          <span class="inline-flex items-center gap-1 rounded-full border border-yellow-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-yellow-700">
            <Zap class="h-3 w-3" /> Fast Responder
          </span>
          <span class="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[11px] text-slate-600">
            <Shield class="h-3 w-3" /> Verified Identity
          </span>
          <span class="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[11px] text-slate-600">
            <TrendingUp class="h-3 w-3" /> 231 proyek selesai
          </span>
          <span class="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[11px] text-slate-600">
            <Coffee class="h-3 w-3" /> Tersedia 24/7
          </span>
          <span class="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[11px] text-slate-500">
            Member sejak: Mar 2019
          </span>
          <span class="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[11px] text-slate-500">
            Akun ID: TF-002841
          </span>
        </div>
      </div>

      <!-- Portfolio Grid Decoy -->
      <div
        class="rounded-xl border border-slate-200 bg-white transition-shadow"
        :class="flagRingClass('portfolio-grid')"
        @click="handlePortfolioPrev($event)"
      >
        <div class="border-b border-slate-100 px-4 py-2.5">
          <p class="text-xs font-bold text-slate-700">Portofolio Terbaru</p>
        </div>
        <div class="grid grid-cols-3 gap-2 p-3">
          <div v-for="(color, i) in ['bg-sky-100', 'bg-rose-100', 'bg-teal-100']" :key="i"
            class="flex items-center justify-center rounded-lg p-3 text-xs font-bold text-slate-500"
            :class="[color, { 'pointer-events-none': isFlagMode }]"
            style="aspect-ratio:1"
          >
            <Briefcase class="h-5 w-5 opacity-50" />
          </div>
        </div>
        <p class="pb-3 text-center text-[11px] text-slate-400">... dan 228 proyek lainnya</p>
      </div>

      <!-- Contact Button — sulit ditemukan karena tenggelam -->
      <div class="flex gap-2">
        <button
          type="button"
          class="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-amber-600 py-2.5 text-xs font-bold text-white hover:bg-amber-700 transition-colors"
          :class="flagRingClass('contact-btn')"
          @click="handleContactClick($event)"
        >
          <Mail class="h-3.5 w-3.5" />
          Hubungi Saya
        </button>
        <button
          type="button"
          class="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 transition-colors"
          :class="flagRingClass('website-btn')"
          @click="isFlagMode && handleFlagClick('website-btn', 'Tombol Kunjungi Website', $event)"
        >
          <Globe class="h-3.5 w-3.5" />
          Website
        </button>
      </div>

      <p v-if="statusMsg && !isFlagMode" class="rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-xs text-slate-700">
        {{ statusMsg }}
      </p>
    </div>
  </SimBrowserChrome>
</template>
