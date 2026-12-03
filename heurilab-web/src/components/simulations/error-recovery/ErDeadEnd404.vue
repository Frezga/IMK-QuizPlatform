<script setup>
/**
 * ErDeadEnd404.vue — Simulasi Interaktif H9_02 (Heuristik #09: Help Users Recognize, Diagnose & Recover)
 * Tema: Halaman 404 Not Found "EduPath LMS"
 * Cacat: Halaman 404 hanya menampilkan kode error tanpa tombol kembali, link ke halaman lain,
 *        atau saran pemulihan — pengguna terjebak tanpa jalan keluar.
 */
import { computed, ref, watch } from 'vue'
import { BookOpen, GraduationCap, ExternalLink, AlertTriangle, ArrowLeft, CheckCircle2 } from 'lucide-vue-next'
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

const COURSES = [
  { id: 'ux-basics', title: 'Dasar-Dasar UX Design', lessons: 12, modules: ['Pengenalan Human-Centered Design', 'Mental Model & Affordance', 'Studi Kasus Navigasi'] },
  { id: 'broken', title: 'Desain UI Lanjutan ↗', lessons: 18, modules: [] },
  { id: 'research', title: 'User Research Methods', lessons: 9, modules: ['Usability Testing Moderated', 'Heuristic Evaluation 101', 'Synthesis & Affinity Map'] },
]

const show404 = ref(false)
const activeCourseId = ref(null)
const supportCopied = ref(false)

const activeCourse = computed(() => COURSES.find((c) => c.id === activeCourseId.value) || null)

function resetSimulation() {
  show404.value = false
  activeCourseId.value = null
  supportCopied.value = false
}
watch(() => props.resetTrigger, resetSimulation)
watch(() => props.isFlagMode, (flag) => {
  if (flag) {
    activeCourseId.value = null
    show404.value = true
  }
})

function handleCourseClick(id, event) {
  if (props.isFlagMode) {
    handleFlagClick('course-list', 'Daftar Kursus', event)
    return
  }
  if (id === 'broken') {
    activeCourseId.value = null
    show404.value = true
  } else {
    activeCourseId.value = id
  }
}

function handle404Click(event) {
  if (props.isFlagMode) {
    handleFlagClick('dead-end-404-page', 'Halaman Error 404', event)
  }
}

function handleSupportLinkClick(event) {
  if (props.isFlagMode) {
    handleFlagClick('hidden-external-link', 'Tautan Email Support', event)
    return
  }
  supportCopied.value = true
}
</script>

<template>
  <SimBrowserChrome
    :url="show404 ? 'https://edupath.id/courses/ui-advanced' : activeCourse ? `https://edupath.id/courses/${activeCourse.id}` : 'https://edupath.id/courses'"
    app-name="EduPath LMS"
    chrome-class="bg-purple-950 border-purple-900 text-purple-200"
    url-pill-class="bg-purple-900 border-purple-800 text-purple-100"
    surface-class="bg-white text-slate-900"
  >
    <!-- Header Decoy -->
    <div
      class="flex items-center gap-2.5 border-b border-slate-200 bg-white px-5 py-3.5 transition-shadow"
      :class="flagRingClass('edupath-header')"
      @click="isFlagMode && handleFlagClick('edupath-header', 'Header EduPath LMS', $event)"
    >
      <span class="flex h-9 w-9 items-center justify-center rounded-lg bg-purple-600 text-white">
        <GraduationCap class="h-4 w-4" />
      </span>
      <div>
        <p class="text-sm font-extrabold text-slate-900">EduPath LMS</p>
        <p class="text-[11px] text-slate-500">Platform Pembelajaran Online</p>
      </div>
    </div>

    <!-- Active Course Detail View -->
    <div v-if="!show404 && activeCourse" class="p-5 space-y-3">
      <button
        type="button"
        class="inline-flex items-center gap-1.5 text-xs font-semibold text-purple-700 hover:underline"
        @click="activeCourseId = null"
      >
        <ArrowLeft class="h-3.5 w-3.5" /> Kembali ke Daftar Kursus
      </button>
      <div class="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2.5">
        <p class="text-sm font-bold text-slate-900">{{ activeCourse.title }}</p>
        <div
          v-for="(mod, idx) in activeCourse.modules"
          :key="idx"
          class="flex items-center gap-2 rounded-lg bg-white border border-slate-200 px-3 py-2 text-xs text-slate-700"
        >
          <CheckCircle2 class="h-3.5 w-3.5 text-emerald-500 shrink-0" />
          <span>Modul {{ idx + 1 }}: {{ mod }}</span>
        </div>
      </div>
    </div>

    <!-- Normal course list (before 404) -->
    <div v-else-if="!show404" class="p-5 space-y-3">
      <p class="text-xs font-bold text-slate-700">Kursus Tersedia</p>
      <div
        class="rounded-xl border border-slate-200 bg-slate-50 overflow-hidden transition-shadow"
        :class="flagRingClass('course-list')"
        @click="isFlagMode && handleFlagClick('course-list', 'Daftar Kursus', $event)"
      >
        <div
          v-for="course in COURSES"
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
          <span class="rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-600">
            Aktif
          </span>
        </div>
      </div>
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
      <div class="mt-6 text-[11px] text-slate-400 space-y-1.5">
        <button
          type="button"
          class="inline-flex items-center gap-1 text-purple-400 hover:text-purple-600 transition-colors"
          :class="flagRingClass('hidden-external-link')"
          @click.stop="handleSupportLinkClick($event)"
        >
          <ExternalLink class="h-3 w-3" />
          support@edupath.id
        </button>
        <p v-if="supportCopied && !isFlagMode" class="text-[10px] text-slate-400">
          Alamat support@edupath.id disalin (halaman tetap buntu tanpa navigasi kembali).
        </p>
      </div>
    </div>
  </SimBrowserChrome>
</template>
