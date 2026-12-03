<script setup>
/**
 * AmPortfolio.vue — Simulasi Interaktif H8_01 (Heuristik #08: Aesthetic and Minimalist Design)
 * Tema: Halaman Profil Portofolio Freelancer "TalentFolio"
 * Cacat: Profil dipenuhi badge, label status, dan metadata tidak relevan yang mengalihkan
 *        perhatian dari informasi utama (nama, keahlian, tombol hubungi).
 */
import { ref, watch } from 'vue'
import { Star, Award, Zap, Shield, Mail, Globe, Briefcase, TrendingUp, Coffee, Send, ExternalLink, X } from 'lucide-vue-next'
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

const PROJECTS = [
  { id: 0, title: 'Redesign Aplikasi Fintech', year: '2025', color: 'bg-sky-100' },
  { id: 1, title: 'Sistem Desain EduApp', year: '2025', color: 'bg-rose-100' },
  { id: 2, title: 'Dashboard Logistik B2B', year: '2024', color: 'bg-teal-100' },
]

const selectedProjectIdx = ref(null)
const showContactDrawer = ref(false)
const contactMessage = ref('')
const messageSent = ref(false)
const showWebsitePreview = ref(false)

function resetSimulation() {
  selectedProjectIdx.value = null
  showContactDrawer.value = false
  contactMessage.value = ''
  messageSent.value = false
  showWebsitePreview.value = false
}
watch(() => props.resetTrigger, resetSimulation)

function handleContactClick(event) {
  if (props.isFlagMode) {
    handleFlagClick('contact-btn', 'Tombol "Hubungi Saya"', event)
    return
  }
  showContactDrawer.value = !showContactDrawer.value
  showWebsitePreview.value = false
  messageSent.value = false
}

function sendContactMessage() {
  if (!contactMessage.value.trim()) return
  messageSent.value = true
  contactMessage.value = ''
}

function handleWebsiteClick(event) {
  if (props.isFlagMode) {
    handleFlagClick('website-btn', 'Tombol Kunjungi Website', event)
    return
  }
  showWebsitePreview.value = !showWebsitePreview.value
  showContactDrawer.value = false
}

function handleBadgeClutter(event) {
  if (props.isFlagMode) {
    handleFlagClick('badge-clutter-section', 'Panel Pencapaian & Statistik', event)
  }
}

function handlePortfolioItemClick(idx, event) {
  if (props.isFlagMode) {
    handleFlagClick('portfolio-grid', 'Grid Portofolio Proyek', event)
    return
  }
  selectedProjectIdx.value = selectedProjectIdx.value === idx ? null : idx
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
        @click="isFlagMode && handleFlagClick('portfolio-grid', 'Grid Portofolio Proyek', $event)"
      >
        <div class="border-b border-slate-100 px-4 py-2.5">
          <p class="text-xs font-bold text-slate-700">Portofolio Terbaru</p>
        </div>
        <div class="grid grid-cols-3 gap-2 p-3">
          <button
            v-for="proj in PROJECTS"
            :key="proj.id"
            type="button"
            class="flex flex-col items-center justify-center rounded-lg p-3 text-xs font-bold text-slate-600 transition-all"
            :class="[
              proj.color,
              selectedProjectIdx === proj.id && !isFlagMode ? 'ring-2 ring-amber-500' : 'hover:opacity-90',
              { 'pointer-events-none': isFlagMode },
            ]"
            style="aspect-ratio:1"
            @click.stop="handlePortfolioItemClick(proj.id, $event)"
          >
            <Briefcase class="h-5 w-5 opacity-60" />
          </button>
        </div>
        <div
          v-if="selectedProjectIdx !== null && !isFlagMode"
          class="mx-3 mb-3 rounded-lg border border-amber-200 bg-amber-50/70 px-3 py-2 text-xs text-slate-700 flex items-center justify-between"
        >
          <span><strong>{{ PROJECTS[selectedProjectIdx].title }}</strong> ({{ PROJECTS[selectedProjectIdx].year }})</span>
          <button type="button" class="text-slate-400 hover:text-slate-700" @click="selectedProjectIdx = null">
            <X class="h-3.5 w-3.5" />
          </button>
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
          @click="handleWebsiteClick($event)"
        >
          <Globe class="h-3.5 w-3.5" />
          Website
        </button>
      </div>

      <!-- Inline Contact Form -->
      <div
        v-if="showContactDrawer && !isFlagMode"
        class="rounded-xl border border-amber-200 bg-white p-3.5 space-y-2.5"
      >
        <div class="flex items-center justify-between">
          <p class="text-xs font-bold text-slate-800">Kirim Pesan ke Dewi Anggraeni</p>
          <button type="button" class="text-slate-400 hover:text-slate-600" @click="showContactDrawer = false">
            <X class="h-3.5 w-3.5" />
          </button>
        </div>
        <p v-if="messageSent" class="rounded-lg bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-700">
          ✓ Pesan Kamu berhasil dikirim! Dewi biasanya membalas dalam 1 jam.
        </p>
        <div v-else class="flex gap-2">
          <input
            v-model="contactMessage"
            type="text"
            placeholder="Tulis kebutuhan proyek Kamu..."
            class="flex-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs focus:border-amber-500 focus:outline-none"
            @keyup.enter="sendContactMessage"
          />
          <button
            type="button"
            class="inline-flex items-center gap-1 rounded-lg bg-amber-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-amber-700"
            @click="sendContactMessage"
          >
            <Send class="h-3 w-3" /> Kirim
          </button>
        </div>
      </div>

      <!-- Inline Website Preview -->
      <div
        v-if="showWebsitePreview && !isFlagMode"
        class="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs text-slate-700"
      >
        <span class="flex items-center gap-1.5 font-mono text-[11px]">
          <ExternalLink class="h-3.5 w-3.5 text-amber-600" /> https://dewi.design — Studio Portofolio
        </span>
        <button type="button" class="text-slate-400 hover:text-slate-600" @click="showWebsitePreview = false">
          <X class="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  </SimBrowserChrome>
</template>
