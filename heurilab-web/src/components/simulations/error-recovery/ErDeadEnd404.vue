<script setup>
/**
 * ErDeadEnd404.vue — Simulasi Interaktif H9_02 (Heuristik #09: Help Users Recognize, Diagnose & Recover)
 * Tema: Halaman 404 Not Found "EduPath LMS"
 * Cacat: Halaman 404 hanya menampilkan kode error tanpa tombol kembali, link ke halaman lain,
 *        atau saran pemulihan — pengguna terjebak tanpa jalan keluar.
 */
import { ref, watch } from 'vue'
import { BookOpen, GraduationCap, ExternalLink, AlertTriangle } from 'lucide-vue-next'
import SimBrowserChrome from '@/components/simulations/SimBrowserChrome.vue'
import { useSimulationFlag } from '@/composables/useSimulationFlag'

const props = defineProps({
  isFlagMode: { type: Boolean, default: false },
  resetTrigger: { type: Number, default: 0 },
  selectedElementId: { type: String, default: '' },
})

const emit = defineEmits(['flag-element'])
const { handleFlagClick, flagRingClass } = useSimulationFlag(props, emit, {
  ringColor: 'ring-purple-600',
  hoverRingColor: 'hover:ring-purple-400',
  selectedBg: 'bg-purple-50',
})

const show404 = ref(false)
const statusMsg = ref('')

function resetSimulation() {
  show404.value = false
  statusMsg.value = ''
}
watch(() => props.resetTrigger, resetSimulation)
watch(() => props.isFlagMode, (flag) => {
  if (flag) show404.value = true
})

function handleCourseClick(id, event) {
  if (props.isFlagMode) {
    handleFlagClick('course-list', 'Daftar Kursus', event)
    return
  }
  if (id === 'broken') {
    show404.value = true
    statusMsg.value = ''
  } else {
    statusMsg.value = `Kursus "${id}" dibuka. Coba klik "Desain UI Lanjutan" untuk melihat halaman bermasalah.`
  }
}

function handle404Click(event) {
  if (props.isFlagMode) {
    handleFlagClick('dead-end-404-page', 'Halaman 404 Buntu (Tanpa Tombol Pemulihan)', event)
    return
  }
  statusMsg.value = 'Halaman 404 diklik. Tidak ada tombol "Kembali", "Ke Beranda", atau saran pencarian di sini.'
}
</script>

<template>
  <SimBrowserChrome
    url="https://edupath.id/courses/ui-advanced"
    app-name="EduPath LMS"
    chrome-class="bg-purple-950 border-purple-900 text-purple-200"
    url-pill-class="bg-purple-900 border-purple-800 text-purple-100"
    surface-class="bg-white text-slate-900"
  >
    <!-- Header -->
    <div class="flex items-center gap-2.5 border-b border-slate-200 bg-white px-5 py-3.5">
      <span class="flex h-9 w-9 items-center justify-center rounded-lg bg-purple-600 text-white">
        <GraduationCap class="h-4 w-4" />
      </span>
      <div>
        <p class="text-sm font-extrabold text-slate-900">EduPath LMS</p>
        <p class="text-[11px] text-slate-500">Platform Pembelajaran Online</p>
      </div>
    </div>

    <!-- Normal course list (before 404) -->
    <div v-if="!show404" class="p-5 space-y-3">
      <p class="text-xs font-bold text-slate-700">Kursus Tersedia</p>
      <div
        class="rounded-xl border border-slate-200 bg-slate-50 overflow-hidden transition-shadow"
        :class="flagRingClass('course-list')"
        @click="isFlagMode && handleFlagClick('course-list', 'Daftar Kursus', $event)"
      >
        <div
          v-for="course in [
            { id: 'ux-basics', title: 'Dasar-Dasar UX Design', lessons: 12, active: true },
            { id: 'broken', title: 'Desain UI Lanjutan ↗', lessons: 18, active: false },
            { id: 'research', title: 'User Research Methods', lessons: 9, active: true },
          ]"
          :key="course.id"
          class="flex items-center justify-between gap-3 border-b border-slate-200 px-4 py-3 last:border-b-0 hover:bg-white transition-colors cursor-pointer"
          :class="{ 'pointer-events-none': isFlagMode }"
          @click.stop="handleCourseClick(course.id, $event)"
        >
          <div class="flex items-center gap-2.5">
            <BookOpen class="h-4 w-4 text-purple-500" />
            <div>
              <p class="text-xs font-semibold text-slate-800">{{ course.title }}</p>
              <p class="text-[11px] text-slate-400">{{ course.lessons }} pelajaran</p>
            </div>
          </div>
          <span
            class="rounded-full px-2 py-0.5 text-[11px] font-medium"
            :class="course.active ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'"
          >
            {{ course.active ? 'Aktif' : 'Klik untuk buka' }}
          </span>
        </div>
      </div>
      <p v-if="statusMsg && !isFlagMode" class="rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs text-slate-700">
        {{ statusMsg }}
      </p>
    </div>

    <!-- TARGET CACAT: Halaman 404 buntu -->
    <div
      v-else
      class="flex flex-col items-center justify-center px-5 py-10 text-center transition-shadow"
      :class="flagRingClass('dead-end-404-page')"
      @click="handle404Click($event)"
    >
      <div class="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-purple-100">
        <AlertTriangle class="h-8 w-8 text-purple-500" />
      </div>
      <!-- CACAT: hanya kode error, tanpa saran pemulihan -->
      <p class="text-4xl font-black text-purple-700">404</p>
      <p class="mt-2 text-sm font-bold text-slate-800">Halaman Tidak Ditemukan</p>
      <p class="mt-1 text-xs text-slate-500">ERR_PAGE_NOT_FOUND · Resource unavailable</p>
      <!-- CACAT: tidak ada tombol "Kembali", "Ke Beranda", atau saran pencarian kursus lain -->
      <div class="mt-6 text-[11px] text-slate-400">
        <!-- Hanya ada tautan kecil tersembunyi yang tidak intuitif -->
        <button
          type="button"
          class="inline-flex items-center gap-1 text-purple-400 hover:text-purple-600 transition-colors"
          :class="flagRingClass('hidden-external-link')"
          @click.stop="isFlagMode && handleFlagClick('hidden-external-link', 'Tautan Tersembunyi Tidak Intuitif', $event)"
        >
          <ExternalLink class="h-3 w-3" />
          support@edupath.id
        </button>
      </div>
      <p v-if="statusMsg && !isFlagMode" class="mt-4 rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs text-slate-700">
        {{ statusMsg }}
      </p>
    </div>
  </SimBrowserChrome>
</template>
