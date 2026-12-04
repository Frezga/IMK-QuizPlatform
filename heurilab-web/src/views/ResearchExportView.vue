<script setup>
import { computed, ref } from 'vue'
import {
  BarChart3,
  CheckCircle2,
  ClipboardList,
  Database,
  Download,
  Lock,
  Plus,
  RefreshCw,
  ShieldCheck,
  Users,
} from 'lucide-vue-next'
import { supabase } from '@/lib/supabase'
import { HEURISTICS_DATA, MISSIONS_DATA } from '@/data/missionsData'

const RESEARCH_PIN = String(import.meta.env.VITE_RESEARCH_PIN || '123456')

const pinInput = ref('')
const pinError = ref('')
const isUnlocked = ref(false)
const isLoading = ref(false)
const loadError = ref('')
const dataSourceLabel = ref('Supabase')

const rawUsers = ref([])
const rawLogs = ref([])
const rawSurveys = ref([])

// Form Tambah Data Responden & Survei Manual
const showManualForm = ref(false)
const manualMode = ref('existing') // 'existing' | 'new_user' | 'survey_only'
const manualSelectedUserId = ref('')
const manualNewName = ref('')
const manualNewPin = ref('1234')
const manualScores = ref({
  q1_ease_ui: 4,
  q2_ease_flagging: 4,
  q3_utility_learning: 4,
  q4_utility_h5_h6: 4,
  q5_gamification_motivation: 4,
  q6_intention_recommend: 4,
})
const manualFeedback = ref('')
const isSavingManual = ref(false)
const manualNotice = ref('')

const TAM_META = [
  { key: 'q1_ease_ui', code: 'Q1', label: 'Kemudahan Antarmuka Simulasi' },
  { key: 'q2_ease_flagging', code: 'Q2', label: 'Kejelasan Mode Interaksi & Tandai' },
  { key: 'q3_utility_learning', code: 'Q3', label: 'Pemahaman 10 Heuristik vs Slide' },
  { key: 'q4_utility_h5_h6', code: 'Q4', label: 'Pemahaman Dampak H05 & H06' },
  { key: 'q5_gamification_motivation', code: 'Q5', label: 'Motivasi Elemen Gamifikasi' },
  { key: 'q6_intention_recommend', code: 'Q6', label: 'Niat Merekomendasikan HeuriLab' },
]

function normalizeHeuristicNumber(missionCode) {
  const code = String(missionCode || '').trim().toUpperCase()
  const mission = MISSIONS_DATA.find((m) => m.missionCode.toUpperCase() === code)
  if (mission?.heuristicNumber) {
    return `H${String(mission.heuristicNumber).padStart(2, '0')}`
  }
  const match = code.match(/^H(\d{1,2})/)
  if (match) {
    return `H${String(match[1]).padStart(2, '0')}`
  }
  return 'H00'
}

function getHeuristicTitle(hCode) {
  const num = String(hCode || '').replace(/^H/i, '').padStart(2, '0')
  const found = HEURISTICS_DATA.find((h) => h.number === num)
  return found?.title || 'Lainnya'
}

function readLocalFallback(key) {
  try {
    const raw = localStorage.getItem(key)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

async function handleUnlock() {
  if (pinInput.value.trim() !== RESEARCH_PIN) {
    pinError.value = 'PIN peneliti tidak sesuai.'
    return
  }
  pinError.value = ''
  isUnlocked.value = true
  await fetchResearchData()
}

async function fetchResearchData() {
  isLoading.value = true
  loadError.value = ''

  try {
    if (supabase) {
      const [usersRes, logsRes, surveysRes] = await Promise.all([
        supabase
          .from('users')
          .select('id, name, total_score, badges, created_at')
          .order('created_at', { ascending: false }),
        supabase
          .from('mission_logs')
          .select('id, user_id, heuristic_code, is_correct, attempts, time_spent_seconds, extra_data, created_at')
          .order('created_at', { ascending: false }),
        supabase
          .from('survey_responses')
          .select('id, user_id, q1_ease_ui, q2_ease_flagging, q3_utility_learning, q4_utility_h5_h6, q5_gamification_motivation, q6_intention_recommend, feedback_note, extra_data, created_at')
          .order('created_at', { ascending: false }),
      ])

      if (usersRes.error && logsRes.error && surveysRes.error) {
        throw usersRes.error
      }

      rawUsers.value = Array.isArray(usersRes.data) ? usersRes.data : []
      rawLogs.value = Array.isArray(logsRes.data) ? logsRes.data : []
      rawSurveys.value = Array.isArray(surveysRes.data) ? surveysRes.data : []
      dataSourceLabel.value = 'Supabase Live'

      if (surveysRes.error) {
        loadError.value =
          'Catatan: Tabel survey_responses belum tersedia di Supabase. Jalankan supabase_schema.sql terbaru di SQL Editor.'
      }
      return
    }

    throw new Error('Supabase belum terkonfigurasi')
  } catch {
    rawUsers.value = readLocalFallback('heurilab_fallback_users')
    rawLogs.value = readLocalFallback('heurilab_fallback_logs')
    rawSurveys.value = readLocalFallback('heurilab_fallback_surveys')
    dataSourceLabel.value = 'Fallback localStorage'
    loadError.value =
      'Tidak dapat terhubung ke Supabase. Menampilkan data cadangan dari localStorage browser ini.'
  } finally {
    isLoading.value = false
  }
}

const userMap = computed(() => {
  const map = new Map()
  for (const u of rawUsers.value) {
    if (u?.id) map.set(String(u.id), u)
  }
  return map
})

const respondentRows = computed(() => {
  const logsByUser = new Map()
  for (const log of rawLogs.value) {
    const uid = String(log?.user_id || '')
    if (!uid) continue
    if (!logsByUser.has(uid)) logsByUser.set(uid, [])
    logsByUser.get(uid).push(log)
  }

  // Ambil survei terbaru per user_id, dan kumpulkan juga survei tanpa user cocok (manual)
  const latestSurveyByUser = new Map()
  const orphanSurveys = []
  for (const s of rawSurveys.value) {
    const uid = s?.user_id ? String(s.user_id) : ''
    if (uid && userMap.value.has(uid)) {
      if (!latestSurveyByUser.has(uid)) {
        latestSurveyByUser.set(uid, s)
      }
    } else {
      orphanSurveys.push(s)
    }
  }

  const rows = []

  for (const u of rawUsers.value) {
    const uid = String(u?.id || '')
    const uLogs = logsByUser.get(uid) || []
    const correctLogs = uLogs.filter((l) => Boolean(l?.is_correct))
    const uniqueHeuristics = new Set(
      correctLogs.map((l) => normalizeHeuristicNumber(l?.heuristic_code))
    )
    const firstTryCorrect = correctLogs.filter((l) => Number(l?.attempts || 1) === 1).length
    const firstTryAccuracy =
      correctLogs.length > 0 ? Math.round((firstTryCorrect / correctLogs.length) * 1000) / 10 : 0
    const totalSeconds = uLogs.reduce((acc, l) => acc + Math.max(0, Number(l?.time_spent_seconds || 0)), 0)
    const avgSeconds = uLogs.length > 0 ? Math.round((totalSeconds / uLogs.length) * 10) / 10 : 0
    const survey = latestSurveyByUser.get(uid) || null
    const tamMean = survey
      ? Math.round(
          ((Number(survey.q1_ease_ui || 0) +
            Number(survey.q2_ease_flagging || 0) +
            Number(survey.q3_utility_learning || 0) +
            Number(survey.q4_utility_h5_h6 || 0) +
            Number(survey.q5_gamification_motivation || 0) +
            Number(survey.q6_intention_recommend || 0)) /
            6) *
            100
        ) / 100
      : ''

    rows.push({
      user_id: uid,
      nama_responden: String(u?.name || 'Tanpa Nama'),
      total_xp: Number(u?.total_score || 0),
      jumlah_soal_selesai: uniqueHeuristics.size,
      valid_10_soal: uniqueHeuristics.size >= 10,
      akurasi_percobaan_pertama_persen: firstTryAccuracy,
      total_waktu_detik: totalSeconds,
      rata_waktu_detik: avgSeconds,
      q1_ease_ui: survey ? Number(survey.q1_ease_ui ?? 3) : '',
      q2_ease_flagging: survey ? Number(survey.q2_ease_flagging ?? 3) : '',
      q3_utility_learning: survey ? Number(survey.q3_utility_learning ?? 3) : '',
      q4_utility_h5_h6: survey ? Number(survey.q4_utility_h5_h6 ?? 3) : '',
      q5_gamification_motivation: survey ? Number(survey.q5_gamification_motivation ?? 3) : '',
      q6_intention_recommend: survey ? Number(survey.q6_intention_recommend ?? 3) : '',
      rata_rata_tam: tamMean,
      feedback_note: survey ? String(survey.feedback_note || '') : '',
      sumber_data: survey?.extra_data?.source || 'aplikasi',
      created_at: String(u?.created_at || survey?.created_at || ''),
    })
  }

  // Sertakan survei manual/yatim yang user_id-nya tidak ada di tabel users agar tidak hilang diam-diam
  for (const s of orphanSurveys) {
    const uid = s?.user_id ? String(s.user_id) : ''
    const fallbackName =
      s?.extra_data?.manual_name ||
      (uid ? `Responden Manual (${uid.slice(0, 6)})` : `Responden Manual #${String(s?.id || '').slice(0, 6)}`)
    const tamMean =
      Math.round(
        ((Number(s?.q1_ease_ui ?? 3) +
          Number(s?.q2_ease_flagging ?? 3) +
          Number(s?.q3_utility_learning ?? 3) +
          Number(s?.q4_utility_h5_h6 ?? 3) +
          Number(s?.q5_gamification_motivation ?? 3) +
          Number(s?.q6_intention_recommend ?? 3)) /
          6) *
          100
      ) / 100

    rows.push({
      user_id: uid || String(s?.id || ''),
      nama_responden: String(fallbackName),
      total_xp: 0,
      jumlah_soal_selesai: 0,
      valid_10_soal: false,
      akurasi_percobaan_pertama_persen: 0,
      total_waktu_detik: 0,
      rata_waktu_detik: 0,
      q1_ease_ui: Number(s?.q1_ease_ui ?? 3),
      q2_ease_flagging: Number(s?.q2_ease_flagging ?? 3),
      q3_utility_learning: Number(s?.q3_utility_learning ?? 3),
      q4_utility_h5_h6: Number(s?.q4_utility_h5_h6 ?? 3),
      q5_gamification_motivation: Number(s?.q5_gamification_motivation ?? 3),
      q6_intention_recommend: Number(s?.q6_intention_recommend ?? 3),
      rata_rata_tam: tamMean,
      feedback_note: String(s?.feedback_note || ''),
      sumber_data: String(s?.extra_data?.source || 'manual_supabase'),
      created_at: String(s?.created_at || ''),
    })
  }

  return rows
})

const validRespondentCount = computed(() =>
  respondentRows.value.filter((r) => r.valid_10_soal).length
)

const heuristicStats = computed(() => {
  return HEURISTICS_DATA.map((h) => {
    const hCode = `H${h.number}`
    const matched = rawLogs.value.filter(
      (l) => normalizeHeuristicNumber(l?.heuristic_code) === hCode
    )
    const totalAttempts = matched.length
    const firstTryPass = matched.filter(
      (l) => Boolean(l?.is_correct) && Number(l?.attempts || 1) === 1
    ).length
    const firstTryRate =
      totalAttempts > 0 ? Math.round((firstTryPass / totalAttempts) * 1000) / 10 : 0
    const avgDuration =
      totalAttempts > 0
        ? Math.round(
            (matched.reduce((sum, l) => sum + Math.max(0, Number(l?.time_spent_seconds || 0)), 0) /
              totalAttempts) *
              10
          ) / 10
        : 0

    return {
      code: hCode,
      title: h.title,
      totalAttempts,
      firstTryRate,
      avgDuration,
    }
  })
})

const tamAverages = computed(() => {
  const count = rawSurveys.value.length
  return TAM_META.map((item) => {
    if (count === 0) return { ...item, avg: 0 }
    const sum = rawSurveys.value.reduce((acc, row) => acc + Number(row?.[item.key] ?? 3), 0)
    return {
      ...item,
      avg: Math.round((sum / count) * 100) / 100,
    }
  })
})

const overallTamMean = computed(() => {
  if (rawSurveys.value.length === 0) return 0
  const total = tamAverages.value.reduce((acc, item) => acc + item.avg, 0)
  return Math.round((total / tamAverages.value.length) * 100) / 100
})

function escapeCsvCell(val) {
  if (val === null || val === undefined) return ''
  const str = String(val)
  if (/[",\r\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`
  }
  return str
}

function triggerCsvDownload(filename, headers, rows) {
  const lines = [
    headers.map(escapeCsvCell).join(','),
    ...rows.map((row) => headers.map((h) => escapeCsvCell(row[h])).join(',')),
  ]
  const csvContent = `\uFEFF${lines.join('\r\n')}`
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}

function getDateStamp() {
  return new Date().toISOString().slice(0, 10)
}

function downloadRespondentCsv() {
  const headers = [
    'user_id',
    'nama_responden',
    'total_xp',
    'jumlah_soal_selesai',
    'valid_10_soal',
    'akurasi_percobaan_pertama_persen',
    'total_waktu_detik',
    'rata_waktu_detik',
    'q1_ease_ui',
    'q2_ease_flagging',
    'q3_utility_learning',
    'q4_utility_h5_h6',
    'q5_gamification_motivation',
    'q6_intention_recommend',
    'rata_rata_tam',
    'feedback_note',
    'sumber_data',
    'created_at',
  ]
  triggerCsvDownload(
    `heurilab_rekap_responden_${getDateStamp()}.csv`,
    headers,
    respondentRows.value
  )
}

function downloadDetailLogsCsv() {
  const headers = [
    'log_id',
    'user_id',
    'nama_responden',
    'heuristic_code',
    'nomor_heuristik',
    'judul_heuristik',
    'is_correct',
    'benar_percobaan_pertama',
    'jumlah_percobaan',
    'durasi_detik',
    'created_at',
  ]

  const detailRows = rawLogs.value.map((log) => {
    const uid = String(log?.user_id || '')
    const user = userMap.value.get(uid)
    const hNum = normalizeHeuristicNumber(log?.heuristic_code)
    const isCorrect = Boolean(log?.is_correct)
    const attempts = Math.max(1, Number(log?.attempts || 1))
    return {
      log_id: String(log?.id || ''),
      user_id: uid,
      nama_responden: String(user?.name || (uid ? `Responden (${uid.slice(0, 6)})` : 'Responden Manual')),
      heuristic_code: String(log?.heuristic_code || ''),
      nomor_heuristik: hNum,
      judul_heuristik: getHeuristicTitle(hNum),
      is_correct: isCorrect ? 1 : 0,
      benar_percobaan_pertama: isCorrect && attempts === 1 ? 1 : 0,
      jumlah_percobaan: attempts,
      durasi_detik: Math.max(0, Number(log?.time_spent_seconds || 0)),
      created_at: String(log?.created_at || ''),
    }
  })

  triggerCsvDownload(
    `heurilab_log_detail_heuristik_${getDateStamp()}.csv`,
    headers,
    detailRows
  )
}

async function handleSaveManualEntry() {
  manualNotice.value = ''
  if (!supabase) {
    manualNotice.value = 'Supabase belum terkonfigurasi di lingkungan ini.'
    return
  }

  isSavingManual.value = true
  try {
    let targetUserId = null
    let manualNameMeta = ''

    if (manualMode.value === 'existing') {
      if (!manualSelectedUserId.value) {
        manualNotice.value = 'Pilih responden terlebih dahulu.'
        return
      }
      targetUserId = manualSelectedUserId.value
    } else if (manualMode.value === 'new_user') {
      const cleanName = manualNewName.value.trim()
      const cleanPin = manualNewPin.value.replace(/\D/g, '').slice(0, 6) || '1234'
      if (!cleanName) {
        manualNotice.value = 'Masukkan nama responden baru.'
        return
      }
      const { data: created, error: regErr } = await supabase.rpc('register_user_with_pin', {
        p_name: cleanName,
        p_pin: cleanPin.length >= 4 ? cleanPin : '1234',
      })
      if (regErr) {
        manualNotice.value = `Gagal membuat akun responden: ${regErr.message}`
        return
      }
      const row = Array.isArray(created) ? created[0] : created
      targetUserId = row?.id || null
      manualNameMeta = cleanName
    } else {
      manualNameMeta = manualNewName.value.trim() || 'Responden Manual'
    }

    const { error: insertErr } = await supabase.from('survey_responses').insert({
      user_id: targetUserId,
      q1_ease_ui: Number(manualScores.value.q1_ease_ui || 3),
      q2_ease_flagging: Number(manualScores.value.q2_ease_flagging || 3),
      q3_utility_learning: Number(manualScores.value.q3_utility_learning || 3),
      q4_utility_h5_h6: Number(manualScores.value.q4_utility_h5_h6 || 3),
      q5_gamification_motivation: Number(manualScores.value.q5_gamification_motivation || 3),
      q6_intention_recommend: Number(manualScores.value.q6_intention_recommend || 3),
      feedback_note: manualFeedback.value.trim().slice(0, 200),
      extra_data: {
        source: 'manual_researcher',
        ...(manualNameMeta ? { manual_name: manualNameMeta } : {}),
      },
    })

    if (insertErr) {
      manualNotice.value = `Gagal menyimpan survei: ${insertErr.message}`
      return
    }

    manualNewName.value = ''
    manualFeedback.value = ''
    manualNotice.value = 'Data responden & survei manual berhasil disimpan ke Supabase!'
    await fetchResearchData()
  } finally {
    isSavingManual.value = false
  }
}
</script>

<template>
  <div class="min-h-screen bg-[#FFF9EE] px-4 py-8 sm:px-6 lg:px-8">
    <!-- Gerbang PIN Peneliti -->
    <div v-if="!isUnlocked" class="mx-auto mt-10 max-w-md">
      <div class="rounded-3xl border-2 border-[#1E1B2E] bg-white p-6 shadow-[6px_6px_0_#1E1B2E]">
        <div class="flex items-center gap-3">
          <span class="flex h-11 w-11 items-center justify-center rounded-2xl border-2 border-[#1E1B2E] bg-[#EAE6FD] text-[#7C5CFF]">
            <Lock class="h-5 w-5" />
          </span>
          <div>
            <h1 class="text-lg font-extrabold text-[#1E1B2E]">Panel Data Penelitian</h1>
            <p class="text-xs text-[#656178]">Akses khusus peneliti HeuriLab (Rekap &amp; Export CSV)</p>
          </div>
        </div>

        <form class="mt-5 space-y-3" @submit.prevent="handleUnlock">
          <div>
            <label class="block text-xs font-bold text-[#1E1B2E]">PIN Akses Peneliti</label>
            <input
              v-model="pinInput"
              type="password"
              inputmode="numeric"
              placeholder="Masukkan PIN (default: 123456)"
              class="mt-1.5 w-full rounded-xl border-2 border-[#1E1B2E] bg-[#FFFDF8] px-3.5 py-2.5 text-sm font-bold tracking-widest text-[#1E1B2E] focus:border-[#7C5CFF] focus:outline-none"
            />
          </div>
          <p v-if="pinError" class="text-xs font-bold text-rose-600">{{ pinError }}</p>
          <button
            type="submit"
            class="flex w-full items-center justify-center gap-2 rounded-full border-2 border-[#1E1B2E] bg-[#7C5CFF] py-2.5 text-xs font-extrabold text-white shadow-[3px_3px_0_#1E1B2E] transition-transform hover:-translate-y-0.5"
          >
            <ShieldCheck class="h-4 w-4" />
            <span>Buka Dashboard Penelitian</span>
          </button>
        </form>
      </div>
    </div>

    <!-- Dashboard Peneliti -->
    <div v-else class="mx-auto max-w-6xl space-y-6">
      <!-- Header & Action Bar -->
      <div class="flex flex-col gap-4 rounded-3xl border-2 border-[#1E1B2E] bg-white p-6 shadow-[6px_6px_0_#1E1B2E] lg:flex-row lg:items-center lg:justify-between">
        <div>
          <span class="inline-flex items-center gap-1.5 rounded-full bg-[#EAE6FD] px-3 py-0.5 text-[11px] font-extrabold text-[#5B3EE8]">
            <Database class="h-3.5 w-3.5" />
            <span>Sumber: {{ dataSourceLabel }}</span>
          </span>
          <h1 class="mt-2 text-2xl font-extrabold tracking-tight text-[#1E1B2E]">
            Export Data &amp; Analisis Penelitian HeuriLab
          </h1>
          <p class="mt-1 text-xs text-[#656178]">
            Rekap telemetri 10 Usability Heuristics dan persepsi TAM (skala Likert 1–5) siap olah di Excel &amp; SPSS.
          </p>
        </div>

        <div class="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            :disabled="isLoading"
            class="inline-flex items-center gap-1.5 rounded-full border-2 border-[#1E1B2E] bg-white px-4 py-2 text-xs font-extrabold text-[#1E1B2E] hover:bg-[#FFF9EE] disabled:opacity-60"
            @click="fetchResearchData"
          >
            <RefreshCw class="h-3.5 w-3.5" :class="{ 'animate-spin': isLoading }" />
            <span>Muat Ulang</span>
          </button>

          <button
            type="button"
            class="inline-flex items-center gap-1.5 rounded-full border-2 border-[#1E1B2E] bg-[#FFD43B] px-4 py-2 text-xs font-extrabold text-[#1E1B2E] shadow-[3px_3px_0_#1E1B2E] transition-transform hover:-translate-y-0.5"
            @click="downloadRespondentCsv"
          >
            <Download class="h-3.5 w-3.5" />
            <span>Download Rekap Per Responden (.csv)</span>
          </button>

          <button
            type="button"
            class="inline-flex items-center gap-1.5 rounded-full border-2 border-[#1E1B2E] bg-[#20D49B] px-4 py-2 text-xs font-extrabold text-[#1E1B2E] shadow-[3px_3px_0_#1E1B2E] transition-transform hover:-translate-y-0.5"
            @click="downloadDetailLogsCsv"
          >
            <Download class="h-3.5 w-3.5" />
            <span>Download Log Detail Per Heuristik (.csv)</span>
          </button>
        </div>
      </div>

      <div
        v-if="loadError"
        class="rounded-2xl border-2 border-amber-400 bg-amber-50 px-4 py-3 text-xs font-semibold text-amber-900"
      >
        {{ loadError }}
      </div>

      <!-- 4 Kartu Ringkasan Utama -->
      <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div class="rounded-2xl border-2 border-[#1E1B2E] bg-[#D8F8EC] p-4 shadow-[4px_4px_0_#1E1B2E]">
          <p class="flex items-center gap-1.5 text-xs font-bold text-[#047857]">
            <CheckCircle2 class="h-4 w-4" />
            <span>Responden Valid (10/10 Soal)</span>
          </p>
          <p class="mt-1.5 text-2xl font-extrabold text-[#1E1B2E] tabular-nums">
            {{ validRespondentCount }}
          </p>
        </div>

        <div class="rounded-2xl border-2 border-[#1E1B2E] bg-[#DDF3FF] p-4 shadow-[4px_4px_0_#1E1B2E]">
          <p class="flex items-center gap-1.5 text-xs font-bold text-[#0369A1]">
            <Users class="h-4 w-4" />
            <span>Total Baris Responden</span>
          </p>
          <p class="mt-1.5 text-2xl font-extrabold text-[#1E1B2E] tabular-nums">
            {{ respondentRows.length }}
          </p>
        </div>

        <div class="rounded-2xl border-2 border-[#1E1B2E] bg-[#FEF3C7] p-4 shadow-[4px_4px_0_#1E1B2E]">
          <p class="flex items-center gap-1.5 text-xs font-bold text-[#92400E]">
            <BarChart3 class="h-4 w-4" />
            <span>Total Log Pengerjaan</span>
          </p>
          <p class="mt-1.5 text-2xl font-extrabold text-[#1E1B2E] tabular-nums">
            {{ rawLogs.length }}
          </p>
        </div>

        <div class="rounded-2xl border-2 border-[#1E1B2E] bg-[#EAE6FD] p-4 shadow-[4px_4px_0_#1E1B2E]">
          <p class="flex items-center gap-1.5 text-xs font-bold text-[#5B3EE8]">
            <ClipboardList class="h-4 w-4" />
            <span>Rata-Rata TAM ({{ rawSurveys.length }} Survei)</span>
          </p>
          <p class="mt-1.5 text-2xl font-extrabold text-[#1E1B2E] tabular-nums">
            {{ overallTamMean > 0 ? `${overallTamMean} / 5` : '—' }}
          </p>
        </div>
      </div>

      <!-- Tabel Rekap Per Heuristik (H01-H10) & Skor TAM (Q1-Q6) -->
      <div class="grid gap-6 lg:grid-cols-12">
        <div class="overflow-hidden rounded-3xl border-2 border-[#1E1B2E] bg-white shadow-[5px_5px_0_#1E1B2E] lg:col-span-7">
          <div class="border-b-2 border-[#1E1B2E] bg-[#FFF9EE] px-5 py-3.5">
            <h2 class="text-sm font-extrabold text-[#1E1B2E]">Rekap Performa Per Heuristik (H01–H10)</h2>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs">
              <thead class="border-b border-[#EDE3D2] bg-slate-50 text-[11px] font-extrabold text-[#656178]">
                <tr>
                  <th class="px-4 py-2.5">Kode</th>
                  <th class="px-4 py-2.5">Prinsip Heuristik</th>
                  <th class="px-4 py-2.5 text-right">Percobaan</th>
                  <th class="px-4 py-2.5 text-right">1x Benar (%)</th>
                  <th class="px-4 py-2.5 text-right">Rata Waktu</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-[#EDE3D2]">
                <tr v-for="row in heuristicStats" :key="row.code" class="hover:bg-[#FFF9EE]/60">
                  <td class="px-4 py-2.5 font-mono font-extrabold text-[#7C5CFF]">{{ row.code }}</td>
                  <td class="px-4 py-2.5 font-semibold text-[#1E1B2E]">{{ row.title }}</td>
                  <td class="px-4 py-2.5 text-right font-bold tabular-nums">{{ row.totalAttempts }}</td>
                  <td class="px-4 py-2.5 text-right font-bold text-emerald-700 tabular-nums">{{ row.firstTryRate }}%</td>
                  <td class="px-4 py-2.5 text-right text-[#656178] tabular-nums">{{ row.avgDuration }} dtk</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- Rata-rata Skor TAM Q1-Q6 -->
        <div class="rounded-3xl border-2 border-[#1E1B2E] bg-white p-5 shadow-[5px_5px_0_#1E1B2E] lg:col-span-5">
          <h2 class="text-sm font-extrabold text-[#1E1B2E]">Rata-Rata Skor Persepsi TAM (Q1–Q6)</h2>
          <p class="mt-0.5 text-[11px] text-[#656178]">Skala Likert 1 (STS) – 5 (SS) dari {{ rawSurveys.length }} respon</p>

          <div class="mt-4 space-y-3">
            <div v-for="item in tamAverages" :key="item.key" class="space-y-1">
              <div class="flex items-center justify-between text-xs">
                <span class="font-bold text-[#1E1B2E]">{{ item.code }} · {{ item.label }}</span>
                <span class="font-mono font-extrabold text-[#7C5CFF] tabular-nums">
                  {{ item.avg > 0 ? item.avg.toFixed(2) : '0.00' }}
                </span>
              </div>
              <div class="h-2.5 w-full overflow-hidden rounded-full border border-[#1E1B2E]/20 bg-[#FFF9EE]">
                <div
                  class="h-full rounded-full bg-[#7C5CFF] transition-all"
                  :style="{ width: `${Math.min(100, (item.avg / 5) * 100)}%` }"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Panel Tambah Data Responden & Survei Manual -->
      <div class="rounded-3xl border-2 border-[#1E1B2E] bg-white p-5 shadow-[5px_5px_0_#1E1B2E]">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 class="text-sm font-extrabold text-[#1E1B2E]">Tambah Data Responden &amp; Survei Manual</h2>
            <p class="text-[11px] text-[#656178]">
              Lengkapi data survei TAM secara cepat untuk responden lama, akun baru, atau input survei manual.
            </p>
          </div>
          <button
            type="button"
            class="inline-flex items-center gap-1.5 rounded-full border-2 border-[#1E1B2E] bg-[#EAE6FD] px-4 py-1.5 text-xs font-extrabold text-[#1E1B2E] hover:bg-[#FFD43B]"
            @click="showManualForm = !showManualForm"
          >
            <Plus class="h-3.5 w-3.5" />
            <span>{{ showManualForm ? 'Tutup Form' : 'Buka Form Manual' }}</span>
          </button>
        </div>

        <div v-if="showManualForm" class="mt-4 space-y-4 border-t border-[#EDE3D2] pt-4">
          <div class="flex flex-wrap gap-2 text-xs">
            <button
              v-for="opt in [
                { id: 'existing', label: 'Pilih Responden Terdaftar' },
                { id: 'new_user', label: '+ Buat Responden Baru' },
                { id: 'survey_only', label: 'Input Survei Manual Saja' },
              ]"
              :key="opt.id"
              type="button"
              class="rounded-full border-2 px-3 py-1 font-bold"
              :class="
                manualMode === opt.id
                  ? 'border-[#1E1B2E] bg-[#7C5CFF] text-white'
                  : 'border-[#DDD3C1] bg-[#FFFDF8] text-[#4A465C]'
              "
              @click="manualMode = opt.id"
            >
              {{ opt.label }}
            </button>
          </div>

          <div class="grid gap-3 sm:grid-cols-2">
            <div v-if="manualMode === 'existing'" class="sm:col-span-2">
              <label class="block text-xs font-bold text-[#1E1B2E]">Responden Terdaftar</label>
              <select
                v-model="manualSelectedUserId"
                class="mt-1 w-full rounded-xl border-2 border-[#EDE3D2] bg-[#FFFDF8] px-3 py-2 text-xs font-semibold"
              >
                <option value="">-- Pilih nama responden --</option>
                <option v-for="u in rawUsers" :key="u.id" :value="u.id">
                  {{ u.name }} (XP: {{ u.total_score || 0 }})
                </option>
              </select>
            </div>

            <template v-else-if="manualMode === 'new_user'">
              <div>
                <label class="block text-xs font-bold text-[#1E1B2E]">Nama Responden Baru</label>
                <input
                  v-model="manualNewName"
                  type="text"
                  placeholder="Contoh: Responden_01"
                  class="mt-1 w-full rounded-xl border-2 border-[#EDE3D2] bg-[#FFFDF8] px-3 py-2 text-xs"
                />
              </div>
              <div>
                <label class="block text-xs font-bold text-[#1E1B2E]">PIN Akun (4–6 angka)</label>
                <input
                  v-model="manualNewPin"
                  type="text"
                  maxlength="6"
                  class="mt-1 w-full rounded-xl border-2 border-[#EDE3D2] bg-[#FFFDF8] px-3 py-2 text-xs font-mono"
                />
              </div>
            </template>

            <div v-else class="sm:col-span-2">
              <label class="block text-xs font-bold text-[#1E1B2E]">Label Nama Responden Manual</label>
              <input
                v-model="manualNewName"
                type="text"
                placeholder="Contoh: Responden Kelas B #12"
                class="mt-1 w-full rounded-xl border-2 border-[#EDE3D2] bg-[#FFFDF8] px-3 py-2 text-xs"
              />
            </div>
          </div>

          <div class="grid gap-3 sm:grid-cols-3 lg:grid-cols-6">
            <div v-for="item in TAM_META" :key="item.key" class="rounded-xl border border-[#EDE3D2] bg-[#FFFDF8] p-2.5">
              <label class="block text-[11px] font-bold text-[#1E1B2E]">{{ item.code }} (1–5)</label>
              <select
                v-model.number="manualScores[item.key]"
                class="mt-1 w-full rounded-lg border border-[#DDD3C1] bg-white px-2 py-1 text-xs font-bold"
              >
                <option v-for="n in [1, 2, 3, 4, 5]" :key="n" :value="n">{{ n }}</option>
              </select>
            </div>
          </div>

          <div>
            <label class="block text-xs font-bold text-[#1E1B2E]">Catatan / Saran (opsional, maks 200 karakter)</label>
            <input
              v-model="manualFeedback"
              type="text"
              maxlength="200"
              placeholder="Catatan tambahan..."
              class="mt-1 w-full rounded-xl border-2 border-[#EDE3D2] bg-[#FFFDF8] px-3 py-2 text-xs"
            />
          </div>

          <div class="flex flex-wrap items-center justify-between gap-2">
            <p v-if="manualNotice" class="text-xs font-bold text-[#5B3EE8]">{{ manualNotice }}</p>
            <button
              type="button"
              :disabled="isSavingManual"
              class="ml-auto rounded-full border-2 border-[#1E1B2E] bg-[#20D49B] px-5 py-2 text-xs font-extrabold text-[#1E1B2E] shadow-[3px_3px_0_#1E1B2E] hover:-translate-y-0.5 disabled:opacity-60"
              @click="handleSaveManualEntry"
            >
              {{ isSavingManual ? 'Menyimpan...' : 'Simpan Data Manual' }}
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
