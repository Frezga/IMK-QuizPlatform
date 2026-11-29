<script setup>
/**
 * MwNetworkSettings.vue — Simulasi Interaktif H2_02 (Heuristik #02: Match Between System & Real World)
 * Tema: Panel Pengaturan Jaringan Router "NetAdmin Console"
 * Cacat: Seluruh label menggunakan jargon teknis IT (SSID, DHCP, NAT, TTL, WPA3-EAP)
 *        tanpa penjelasan bahasa awam, membingungkan pengguna non-teknis.
 */
import { ref, watch } from 'vue'
import { Wifi, Server, Shield, ToggleLeft, ToggleRight, Info } from 'lucide-vue-next'
import SimBrowserChrome from '@/components/simulations/SimBrowserChrome.vue'
import { useSimulationFlag } from '@/composables/useSimulationFlag'

const props = defineProps({
  isFlagMode: { type: Boolean, default: false },
  resetTrigger: { type: Number, default: 0 },
  selectedElementId: { type: String, default: '' },
})

const emit = defineEmits(['flag-element'])
const { handleFlagClick, flagRingClass } = useSimulationFlag(props, emit, {
  ringColor: 'ring-indigo-600',
  hoverRingColor: 'hover:ring-indigo-400',
  selectedBg: 'bg-indigo-50',
})

const dhcpEnabled = ref(true)
const natEnabled = ref(true)
const statusMsg = ref('')

function resetSimulation() {
  dhcpEnabled.value = true
  natEnabled.value = true
  statusMsg.value = ''
}
watch(() => props.resetTrigger, resetSimulation)

function handleDhcpToggle(event) {
  if (props.isFlagMode) {
    handleFlagClick('jargon-settings-panel', 'Panel Pengaturan Jargon Teknis', event)
    return
  }
  dhcpEnabled.value = !dhcpEnabled.value
  statusMsg.value = `DHCP ${dhcpEnabled.value ? 'Enabled' : 'Disabled'}. Pesan ini tidak menjelaskan apa artinya bagi pengguna awam.`
}

function handleNatToggle(event) {
  if (props.isFlagMode) {
    handleFlagClick('jargon-settings-panel', 'Panel Pengaturan Jargon Teknis', event)
    return
  }
  natEnabled.value = !natEnabled.value
  statusMsg.value = `NAT ${natEnabled.value ? 'Enabled' : 'Disabled'}. Pengguna awam tidak tahu ini artinya apa.`
}

function handleSaveClick(event) {
  if (props.isFlagMode) {
    handleFlagClick('save-config-btn', 'Tombol "Apply & Reboot"', event)
    return
  }
  statusMsg.value = 'Config saved. NAT/DHCP/WPA3-EAP settings flushed. TTL reset to 64. Awaiting SSID broadcast refresh...'
}

function handleSsidClick(event) {
  if (props.isFlagMode) {
    handleFlagClick('ssid-row', 'Baris Pengaturan SSID', event)
    return
  }
  statusMsg.value = 'SSID: "HomeNet_5G_AX". Broadcast: enabled. Hidden SSID: false.'
}
</script>

<template>
  <SimBrowserChrome
    url="https://192.168.1.1/settings/wireless"
    app-name="NetAdmin Console"
    chrome-class="bg-indigo-950 border-indigo-900 text-indigo-300"
    url-pill-class="bg-indigo-900 border-indigo-800 text-indigo-100"
    surface-class="bg-slate-50 text-slate-900"
  >
    <!-- Header -->
    <div class="flex items-center justify-between gap-3 border-b border-slate-200 bg-white px-5 py-3.5">
      <div class="flex items-center gap-2.5">
        <span class="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-600 text-white">
          <Server class="h-4 w-4" />
        </span>
        <div>
          <p class="text-sm font-extrabold text-slate-900">NetAdmin Console</p>
          <p class="text-[11px] text-slate-500">Router Configuration Panel v3.2</p>
        </div>
      </div>
      <div
        class="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs text-emerald-700 transition-shadow"
        :class="flagRingClass('uptime-badge')"
        @click="isFlagMode && handleFlagClick('uptime-badge', 'Badge Uptime Router', $event)"
      >
        <span class="h-1.5 w-1.5 rounded-full bg-emerald-500" />
        Uptime: 14d 7h 22m
      </div>
    </div>

    <div class="p-5 space-y-4">
      <!-- SSID Row Decoy -->
      <div
        class="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3.5 transition-shadow"
        :class="flagRingClass('ssid-row')"
        @click="handleSsidClick($event)"
      >
        <div class="flex items-center gap-2.5">
          <Wifi class="h-4 w-4 text-indigo-500" />
          <div>
            <p class="text-xs font-bold text-slate-800">SSID Broadcast</p>
            <p class="text-[11px] text-slate-400">Hidden: false · Band: 5 GHz AX</p>
          </div>
        </div>
        <span class="rounded-md bg-indigo-50 px-2 py-0.5 font-mono text-[11px] text-indigo-700">HomeNet_5G_AX</span>
      </div>

      <!-- TARGET CACAT: Panel jargon teknis -->
      <div
        class="rounded-xl border border-slate-200 bg-white transition-shadow"
        :class="flagRingClass('jargon-settings-panel')"
        @click="isFlagMode && handleFlagClick('jargon-settings-panel', 'Panel Pengaturan Jargon Teknis', $event)"
      >
        <div class="border-b border-slate-100 px-4 py-2.5">
          <p class="text-xs font-bold text-slate-700">Network Layer Configuration</p>
        </div>
        <div class="divide-y divide-slate-100">
          <!-- CACAT: label DHCP, NAT tanpa penjelasan awam -->
          <div class="flex items-center justify-between px-4 py-3">
            <div>
              <p class="text-xs font-semibold text-slate-800">DHCP Server</p>
              <p class="text-[11px] text-slate-400">Dynamic Host Configuration Protocol · Lease: 24h</p>
            </div>
            <button
              type="button"
              class="transition-opacity"
              :class="{ 'pointer-events-none': isFlagMode }"
              @click.stop="handleDhcpToggle($event)"
            >
              <component :is="dhcpEnabled ? ToggleRight : ToggleLeft"
                class="h-6 w-6"
                :class="dhcpEnabled ? 'text-indigo-600' : 'text-slate-300'" />
            </button>
          </div>
          <div class="flex items-center justify-between px-4 py-3">
            <div>
              <p class="text-xs font-semibold text-slate-800">NAT Masquerading</p>
              <p class="text-[11px] text-slate-400">IPv4 → WAN Gateway · TTL: 64</p>
            </div>
            <button
              type="button"
              class="transition-opacity"
              :class="{ 'pointer-events-none': isFlagMode }"
              @click.stop="handleNatToggle($event)"
            >
              <component :is="natEnabled ? ToggleRight : ToggleLeft"
                class="h-6 w-6"
                :class="natEnabled ? 'text-indigo-600' : 'text-slate-300'" />
            </button>
          </div>
          <div class="flex items-center justify-between px-4 py-3">
            <div>
              <p class="text-xs font-semibold text-slate-800">Auth Protocol</p>
              <p class="text-[11px] text-slate-400">WPA3-EAP · PMKID: enabled · MFP: required</p>
            </div>
            <span class="rounded-full border border-indigo-200 bg-indigo-50 px-2 py-0.5 text-[11px] font-semibold text-indigo-700">WPA3-EAP</span>
          </div>
        </div>
      </div>

      <!-- Save Button Decoy -->
      <div class="flex items-center justify-between gap-3">
        <div
          class="flex items-center gap-1.5 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-[11px] text-amber-700 transition-shadow"
          :class="flagRingClass('warning-note')"
          @click="isFlagMode && handleFlagClick('warning-note', 'Peringatan Teknis Konfigurasi', $event)"
        >
          <Info class="h-3.5 w-3.5" />
          Perubahan memerlukan daemon restart &amp; ARP cache flush
        </div>
        <button
          type="button"
          class="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-indigo-700"
          :class="flagRingClass('save-config-btn')"
          @click="handleSaveClick($event)"
        >
          <Shield class="h-3.5 w-3.5" />
          Apply &amp; Reboot
        </button>
      </div>

      <p v-if="statusMsg && !isFlagMode" class="rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-xs text-slate-700">
        {{ statusMsg }}
      </p>
    </div>
  </SimBrowserChrome>
</template>
