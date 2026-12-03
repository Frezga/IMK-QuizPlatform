<script setup>
/**
 * CsAppSettings.vue — Simulasi Interaktif H4_02 (Heuristik #04: Consistency and Standards)
 * Tema: Halaman Pengaturan Aplikasi Mobile "NovaPulse"
 * Cacat: Tombol aksi destruktif (Nonaktifkan Akun) ditempatkan di kiri dengan gaya primer merah,
 *        sedangkan tombol Simpan sebagai aksi utama justru di kanan dengan gaya abu-abu sekunder.
 */
import { ref, watch } from "vue";
import { Settings, Bell, Moon, Globe, Shield, User, Check, AlertTriangle } from "lucide-vue-next";
import SimBrowserChrome from "@/components/simulations/SimBrowserChrome.vue";
import { useSimulationFlag } from "@/composables/useSimulationFlag";

const props = defineProps({
  isFlagMode: { type: Boolean, default: false },
  resetTrigger: { type: Number, default: 0 },
  selectedElementId: { type: String, default: "" },
});

const emit = defineEmits(["flag-element"]);
const { handleFlagClick, flagRingClass } = useSimulationFlag(props, emit, {
  ringColor: "ring-orange-600",
  hoverRingColor: "hover:ring-orange-400",
  selectedBg: "bg-orange-50",
});

const notifEnabled = ref(true);
const darkMode = ref(false);
const language = ref("Bahasa Indonesia");
const savedToast = ref(false);
const accountScheduledOff = ref(false);
let saveTimer = null;

function resetSimulation() {
  notifEnabled.value = true;
  darkMode.value = false;
  language.value = "Bahasa Indonesia";
  savedToast.value = false;
  accountScheduledOff.value = false;
  if (saveTimer) clearTimeout(saveTimer);
}
watch(() => props.resetTrigger, resetSimulation);

function handleToggle(key, event) {
  if (props.isFlagMode) {
    handleFlagClick("settings-toggles", "Panel Sakelar Pengaturan", event);
    return;
  }
  savedToast.value = false;
  if (key === "notif") notifEnabled.value = !notifEnabled.value;
  if (key === "dark") darkMode.value = !darkMode.value;
}

function handleDeactivate(event) {
  if (props.isFlagMode) {
    handleFlagClick(
      "inconsistent-btn-pair",
      "Pasangan Tombol Aksi Bagian Bawah",
      event,
    );
    return;
  }
  accountScheduledOff.value = true;
  savedToast.value = false;
}

function handleSave(event) {
  if (props.isFlagMode) {
    handleFlagClick(
      "inconsistent-btn-pair",
      "Pasangan Tombol Aksi Bagian Bawah",
      event,
    );
    return;
  }
  savedToast.value = true;
  if (saveTimer) clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    savedToast.value = false;
  }, 2400);
}
</script>

<template>
  <SimBrowserChrome
    url="https://novapulse.app/settings/account"
    app-name="NovaPulse"
    chrome-class="bg-orange-950 border-orange-900 text-orange-200"
    url-pill-class="bg-orange-900 border-orange-800 text-orange-100"
    :surface-class="darkMode && !isFlagMode ? 'bg-slate-900 text-slate-100' : 'bg-slate-50 text-slate-900'"
  >
    <!-- Header -->
    <div
      class="flex items-center justify-between gap-2.5 border-b px-5 py-3.5 transition-colors"
      :class="darkMode && !isFlagMode ? 'border-slate-800 bg-slate-950' : 'border-slate-200 bg-white'"
    >
      <div class="flex items-center gap-2.5">
        <span class="flex h-9 w-9 items-center justify-center rounded-lg bg-orange-600 text-white">
          <Settings class="h-4 w-4" />
        </span>
        <div>
          <p class="text-sm font-extrabold" :class="darkMode && !isFlagMode ? 'text-white' : 'text-slate-900'">
            Pengaturan Akun
          </p>
          <p class="text-[11px]" :class="darkMode && !isFlagMode ? 'text-slate-400' : 'text-slate-500'">
            NovaPulse · Kelola preferensi Kamu
          </p>
        </div>
      </div>

      <span
        v-if="savedToast && !isFlagMode"
        class="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-1 text-[11px] font-bold text-emerald-700"
      >
        <Check class="h-3 w-3" /> Tersimpan
      </span>
    </div>

    <div class="p-5 space-y-3">
      <div
        v-if="accountScheduledOff && !isFlagMode"
        class="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-rose-300 bg-rose-50 px-4 py-2.5 text-xs text-rose-800"
      >
        <span class="flex items-center gap-1.5">
          <AlertTriangle class="h-4 w-4 shrink-0 text-rose-600" />
          Akun <strong>Dian Pratiwi</strong> dijadwalkan nonaktif dalam 24 jam.
        </span>
        <button
          type="button"
          class="font-bold underline"
          @click="accountScheduledOff = false"
        >
          Batalkan
        </button>
      </div>

      <!-- Profile Card Decoy -->
      <div
        class="flex items-center gap-3 rounded-xl border px-4 py-3.5 transition-all"
        :class="[
          darkMode && !isFlagMode ? 'border-slate-800 bg-slate-800/70' : 'border-slate-200 bg-white',
          flagRingClass('profile-card'),
        ]"
        @click="isFlagMode && handleFlagClick('profile-card', 'Kartu Profil Pengguna', $event)"
      >
        <div class="flex h-10 w-10 items-center justify-center rounded-full bg-orange-100 text-orange-600">
          <User class="h-5 w-5" />
        </div>
        <div>
          <p class="text-sm font-bold" :class="darkMode && !isFlagMode ? 'text-white' : 'text-slate-900'">Dian Pratiwi</p>
          <p class="text-[11px]" :class="darkMode && !isFlagMode ? 'text-slate-400' : 'text-slate-500'">dian.pratiwi@novapulse.app</p>
        </div>
      </div>

      <!-- Settings Toggles Decoy -->
      <div
        class="rounded-xl border transition-all"
        :class="[
          darkMode && !isFlagMode ? 'border-slate-800 bg-slate-800/70' : 'border-slate-200 bg-white',
          flagRingClass('settings-toggles'),
        ]"
        @click="isFlagMode && handleFlagClick('settings-toggles', 'Panel Sakelar Pengaturan', $event)"
      >
        <div
          v-for="item in [
            { key: 'notif', icon: Bell, label: 'Notifikasi Push', sub: 'Terima pemberitahuan terbaru', val: notifEnabled },
            { key: 'dark', icon: Moon, label: 'Mode Gelap', sub: 'Tampilan tema gelap', val: darkMode },
          ]"
          :key="item.key"
          class="flex items-center justify-between gap-3 border-b px-4 py-3"
          :class="darkMode && !isFlagMode ? 'border-slate-700' : 'border-slate-100'"
        >
          <div class="flex items-center gap-2.5">
            <component :is="item.icon" class="h-4 w-4 text-slate-400" />
            <div>
              <p class="text-xs font-semibold" :class="darkMode && !isFlagMode ? 'text-slate-100' : 'text-slate-800'">
                {{ item.label }}
              </p>
              <p class="text-[11px] text-slate-400">{{ item.sub }}</p>
            </div>
          </div>
          <button
            type="button"
            class="relative inline-flex h-5 w-9 items-center rounded-full transition-colors"
            :class="[
              item.val ? 'bg-orange-500' : 'bg-slate-300',
              { 'pointer-events-none': isFlagMode },
            ]"
            @click.stop="handleToggle(item.key, $event)"
          >
            <span
              class="inline-block h-3.5 w-3.5 transform rounded-full bg-white shadow transition-transform"
              :class="item.val ? 'translate-x-4' : 'translate-x-0.5'"
            />
          </button>
        </div>

        <div class="flex items-center justify-between gap-3 px-4 py-3">
          <div class="flex items-center gap-2.5">
            <Globe class="h-4 w-4 text-slate-400" />
            <p class="text-xs font-semibold" :class="darkMode && !isFlagMode ? 'text-slate-100' : 'text-slate-800'">Bahasa</p>
          </div>
          <select
            v-model="language"
            :disabled="isFlagMode"
            class="rounded-md border px-2 py-1 text-[11px] font-medium focus:outline-none"
            :class="darkMode && !isFlagMode ? 'border-slate-700 bg-slate-900 text-slate-200' : 'border-slate-200 bg-slate-50 text-slate-700'"
            @click.stop
          >
            <option>Bahasa Indonesia</option>
            <option>English (US)</option>
          </select>
        </div>
      </div>

      <!-- Security section decoy -->
      <div
        class="flex items-center gap-2.5 rounded-xl border px-4 py-3.5 transition-all"
        :class="[
          darkMode && !isFlagMode ? 'border-slate-800 bg-slate-800/70' : 'border-slate-200 bg-white',
          flagRingClass('security-row'),
        ]"
        @click="isFlagMode && handleFlagClick('security-row', 'Baris Pengaturan Keamanan', $event)"
      >
        <Shield class="h-4 w-4 text-slate-400" />
        <div class="flex-1">
          <p class="text-xs font-semibold" :class="darkMode && !isFlagMode ? 'text-slate-100' : 'text-slate-800'">
            Verifikasi Dua Langkah
          </p>
          <p class="text-[11px] text-slate-400">Aktif · Aplikasi Authenticator</p>
        </div>
        <span class="rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-600">Aktif</span>
      </div>

      <!-- TARGET CACAT UTAMA: Pasangan tombol terbalik -->
      <div
        class="flex items-center justify-between gap-2 rounded-xl border px-4 py-3.5 transition-all"
        :class="[
          darkMode && !isFlagMode ? 'border-slate-800 bg-slate-800/70' : 'border-slate-200 bg-white',
          flagRingClass('inconsistent-btn-pair'),
        ]"
        @click="isFlagMode && handleFlagClick('inconsistent-btn-pair', 'Pasangan Tombol Aksi Bagian Bawah', $event)"
      >
        <!-- CACAT: tombol merah destruktif di KIRI dengan style paling mencolok -->
        <button
          type="button"
          class="inline-flex items-center gap-1.5 rounded-lg bg-red-600 px-4 py-2 text-xs font-bold text-white hover:bg-red-700 transition-colors"
          :class="{ 'pointer-events-none': isFlagMode }"
          @click.stop="handleDeactivate($event)"
        >
          Nonaktifkan Akun
        </button>
        <!-- CACAT: tombol simpan (aksi utama) di KANAN dengan style paling redup -->
        <button
          type="button"
          class="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-100 px-4 py-2 text-xs font-medium text-slate-500 hover:bg-slate-200 transition-colors"
          :class="{ 'pointer-events-none': isFlagMode }"
          @click.stop="handleSave($event)"
        >
          Simpan
        </button>
      </div>
    </div>
  </SimBrowserChrome>
</template>
