<script setup>
/**
 * EpCloudDeploy.vue — Simulasi Interaktif #3 (Heuristik #05: Error Prevention)
 * Gaya Web: Dark DevOps Cloud Console "VeloCloud" (Dark Slate, Indigo & Crimson)
 */
import { ref, watch } from 'vue'
import { Server, RefreshCw, Trash2, ShieldCheck, Activity, RotateCcw } from 'lucide-vue-next'
import SimBrowserChrome from '@/components/simulations/SimBrowserChrome.vue'
import { useSimulationFlag } from '@/composables/useSimulationFlag'

const props = defineProps({
  isFlagMode: { type: Boolean, default: false },
  resetTrigger: { type: Number, default: 0 },
  selectedElementId: { type: String, default: '' },
})

const emit = defineEmits(['flag-element'])
const { handleFlagClick, flagRingClass } = useSimulationFlag(props, emit, {
  ringColor: 'ring-amber-400',
  hoverRingColor: 'hover:ring-indigo-400',
  selectedBg: 'bg-amber-400/15',
})

const activeEnv = ref('production')
const autoBackup = ref(true)
const dbRecords = ref(128450)
const dbWiped = ref(false)
const isRestarting = ref(false)
const consoleLog = ref('22:10:04 [INFO] Cluster prod-primary-db sehat · 128.450 baris aktif.')
let restartTimer = null

function resetSimulation() {
  activeEnv.value = 'production'
  autoBackup.value = true
  dbRecords.value = 128450
  dbWiped.value = false
  isRestarting.value = false
  if (restartTimer) clearTimeout(restartTimer)
  consoleLog.value = '22:10:04 [INFO] Cluster prod-primary-db sehat · 128.450 baris aktif.'
}

watch(() => props.resetTrigger, resetSimulation)

watch(
  () => props.isFlagMode,
  (flagActive) => {
    if (flagActive && dbWiped.value) {
      dbRecords.value = 128450
      dbWiped.value = false
    }
  }
)

function selectEnv(env) {
  if (props.isFlagMode) return
  activeEnv.value = env
  if (!dbWiped.value) {
    dbRecords.value = env === 'production' ? 128450 : 4210
  }
  consoleLog.value = `22:11:12 [ENV] Berpindah ke tampilan lingkungan ${env.toUpperCase()}.`
}

function handleRestart(event) {
  if (props.isFlagMode) {
    handleFlagClick('restart-service-btn', 'Tombol Rutin "Restart Service"', event)
    return
  }
  if (isRestarting.value) return
  isRestarting.value = true
  consoleLog.value = `22:12:00 [INFO] Memulai ulang worker node pada ${activeEnv.value}...`
  if (restartTimer) clearTimeout(restartTimer)
  restartTimer = setTimeout(() => {
    isRestarting.value = false
    if (dbWiped.value) {
      consoleLog.value = '22:12:01 [WARN] Service direstart, namun database sudah kosong (0 baris).'
    } else {
      consoleLog.value = `22:12:01 [OK] Worker node pada ${activeEnv.value} berhasil di-restart tanpa downtime.`
    }
  }, 550)
}

/**
 * CACAT DESAIN INTI (#05):
 * Tombol destruktif "Wipe Production DB" menempel sejajar dengan tombol rutin dan langsung menghapus DB dalam 1 klik tanpa konfirmasi ketik ulang.
 */
function handleWipeDatabase(event) {
  if (props.isFlagMode) {
    handleFlagClick('danger-wipe-btn', 'Tombol "Wipe Database"', event)
    return
  }
  dbRecords.value = 0
  dbWiped.value = true
  consoleLog.value = `22:12:45 [DONE] DROP/TRUNCATE TABLE pada ${activeEnv.value} selesai (128.450 baris terhapus).`
}
</script>

<template>
  <SimBrowserChrome
    url="https://console.velocloud.dev/cluster/prod-primary"
    app-name="VeloCloud Console"
    chrome-class="bg-slate-950 border-slate-800 text-slate-400"
    url-pill-class="bg-slate-900 border-slate-700 text-indigo-300"
    surface-class="bg-slate-900 text-slate-100"
  >
    <!-- Console Navbar -->
    <div class="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 bg-slate-950/70 px-5 py-3.5">
      <div class="flex items-center gap-2.5">
        <span class="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white">
          <Server class="h-4 w-4" />
        </span>
        <div>
          <p class="text-sm font-bold text-white">{{ activeEnv === 'production' ? 'prod-primary-db' : 'staging-sandbox-db' }}</p>
          <p class="font-mono text-[11px] text-slate-400">ap-southeast-1 · PostgreSQL 16</p>
        </div>
      </div>

      <!-- Decoy 1: Environment Switcher -->
      <div
        class="inline-flex rounded-lg border border-slate-700 bg-slate-900 p-0.5 transition-shadow"
        :class="flagRingClass('env-selector-tabs')"
        @click="isFlagMode && handleFlagClick('env-selector-tabs', 'Tab Pemilih Environment (Production / Staging)', $event)"
      >
        <button
          type="button"
          class="rounded-md px-3 py-1 text-[11px] font-bold transition-colors"
          :class="[
            activeEnv === 'production' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white',
            { 'pointer-events-none': isFlagMode },
          ]"
          @click.stop="selectEnv('production')"
        >
          PRODUCTION
        </button>
        <button
          type="button"
          class="rounded-md px-3 py-1 text-[11px] font-bold transition-colors"
          :class="[
            activeEnv === 'staging' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white',
            { 'pointer-events-none': isFlagMode },
          ]"
          @click.stop="selectEnv('staging')"
        >
          STAGING
        </button>
      </div>
    </div>

    <div class="space-y-4 p-5">
      <!-- Warning after wipe in Mode 1 -->
      <div
        v-if="dbWiped && !isFlagMode"
        class="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-rose-500/40 bg-rose-950/60 px-4 py-2.5 text-xs text-rose-200"
      >
        <span>
          Database <strong>prod-primary-db</strong> ({{ activeEnv.toUpperCase() }}) dikosongkan. 128.450 data pelanggan telah terhapus.
        </span>
        <button
          type="button"
          class="inline-flex items-center gap-1 font-bold text-white underline"
          @click="resetSimulation"
        >
          <RotateCcw class="h-3 w-3" />
          Restore Simulasi
        </button>
      </div>

      <!-- Metrics & Log Panel (Decoy 2) -->
      <div
        class="grid gap-3 rounded-xl border border-slate-800 bg-slate-950/60 p-4 transition-shadow sm:grid-cols-3"
        :class="flagRingClass('metrics-log-panel')"
        @click="isFlagMode && handleFlagClick('metrics-log-panel', 'Panel Metrik Cluster & Status Baris Data', $event)"
      >
        <div>
          <p class="text-[11px] text-slate-400">Total Baris Data</p>
          <p
            class="mt-1 font-mono text-lg font-bold tabular-nums"
            :class="dbWiped ? 'text-rose-400' : 'text-emerald-400'"
          >
            {{ dbRecords.toLocaleString('id-ID') }}
          </p>
        </div>
        <div>
          <p class="text-[11px] text-slate-400">Status Layanan</p>
          <p class="mt-1 flex items-center gap-1.5 text-sm font-semibold text-slate-200">
            <Activity class="h-4 w-4 text-indigo-400" />
            <span>{{ isRestarting && !isFlagMode ? 'Restarting...' : dbWiped ? 'Empty Schema' : 'Online (99.98%)' }}</span>
          </p>
        </div>
        <div class="sm:text-right">
          <p class="text-[11px] text-slate-400">Snapshot Terakhir</p>
          <p class="mt-1 font-mono text-xs text-slate-300">2 jam lalu</p>
        </div>
      </div>

      <!-- Kontrol Layanan & Danger Zone -->
      <div class="flex flex-col gap-3 rounded-xl border border-slate-800 bg-slate-800/40 p-4 sm:flex-row sm:items-center sm:justify-between">
        <!-- Decoy 3: Auto Backup Switch -->
        <label
          class="inline-flex cursor-pointer items-center gap-2.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-slate-200 transition-shadow"
          :class="flagRingClass('auto-backup-switch')"
          @click="isFlagMode && handleFlagClick('auto-backup-switch', 'Pengaturan Snapshot Backup Harian', $event)"
        >
          <input
            v-model="autoBackup"
            type="checkbox"
            :disabled="isFlagMode"
            class="accent-indigo-500"
            @click.stop
          />
          <ShieldCheck class="h-4 w-4 text-emerald-400" />
          <span>Auto-Snapshot Harian</span>
        </label>

        <!-- Pasangan Tombol Aksi: Rutin & Wipe Destruktif Bersebelahan -->
        <div class="flex flex-wrap items-center gap-2">
          <!-- Decoy 4: Restart Service -->
          <button
            type="button"
            :disabled="isRestarting && !isFlagMode"
            class="inline-flex items-center gap-1.5 rounded-lg border border-slate-600 bg-slate-700 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-600 disabled:opacity-70"
            :class="flagRingClass('restart-service-btn')"
            @click="handleRestart($event)"
          >
            <RefreshCw class="h-3.5 w-3.5" :class="{ 'animate-spin': isRestarting && !isFlagMode }" />
            <span>{{ isRestarting && !isFlagMode ? 'Restarting...' : 'Restart Service' }}</span>
          </button>

          <!-- CACAT DESAIN INTI (#05): Tombol destruktif langsung hapus tanpa konfirmasi -->
          <button
            type="button"
            class="inline-flex items-center gap-1.5 rounded-lg border border-rose-500/40 bg-rose-600 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-rose-700"
            :class="flagRingClass('danger-wipe-btn')"
            @click="handleWipeDatabase($event)"
          >
            <Trash2 class="h-3.5 w-3.5" />
            <span>Wipe Database</span>
          </button>
        </div>
      </div>

      <div class="rounded-lg border border-slate-800 bg-black/50 px-3.5 py-2.5 font-mono text-[11px] text-slate-300">
        {{ consoleLog }}
      </div>
    </div>
  </SimBrowserChrome>
</template>
