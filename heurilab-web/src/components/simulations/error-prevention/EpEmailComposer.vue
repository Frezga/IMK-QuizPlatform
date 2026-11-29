<script setup>
/**
 * EpEmailComposer.vue — Simulasi Interaktif #5 (Heuristik #05: Error Prevention)
 * Gaya Web: Webmail Productivity "MailBox Pro" (Violet/Indigo & Crisp Slate)
 */
import { ref, watch } from 'vue'
import { Mail, Paperclip, Bold, Italic, List, Send, Users, RotateCcw } from 'lucide-vue-next'
import SimBrowserChrome from '@/components/simulations/SimBrowserChrome.vue'
import { useSimulationFlag } from '@/composables/useSimulationFlag'

const props = defineProps({
  isFlagMode: { type: Boolean, default: false },
  resetTrigger: { type: Number, default: 0 },
  selectedElementId: { type: String, default: '' },
})

const emit = defineEmits(['flag-element'])
const { handleFlagClick, flagRingClass } = useSimulationFlag(props, emit, {
  ringColor: 'ring-violet-600',
  hoverRingColor: 'hover:ring-violet-400',
  selectedBg: 'bg-violet-50',
})

const subject = ref('Pengiriman Laporan Final & Invoice')
const bodyText = ref(
  'Halo semua anggota tim,\n\nTerlampir saya kirimkan berkas Laporan_Final_Q4.pdf untuk ditinjau sebelum rapat besok pagi. Mohon dicek ya.'
)
const attachedCount = ref(0)
const sentNotice = ref('')
const isSent = ref(false)

function resetSimulation() {
  subject.value = 'Pengiriman Laporan Final & Invoice'
  bodyText.value =
    'Halo semua anggota tim,\n\nTerlampir saya kirimkan berkas Laporan_Final_Q4.pdf untuk ditinjau sebelum rapat besok pagi. Mohon dicek ya.'
  attachedCount.value = 0
  sentNotice.value = ''
  isSent.value = false
}

watch(() => props.resetTrigger, resetSimulation)

/**
 * CACAT DESAIN INTI (#05):
 * Mengirim email massal langsung tanpa mengecek indikasi lupa lampiran ("Terlampir")
 * padahal berkas lampiran masih 0, dan tanpa jeda/opsi "Urungkan Pengiriman (Undo)".
 */
function handleSendMail(event) {
  if (props.isFlagMode) {
    handleFlagClick('send-mail-btn', 'Tombol "Kirim Email"', event)
    return
  }

  isSent.value = true
  sentNotice.value =
    `Email "${subject.value}" berhasil terkirim ke 45 penerima (all-staff@kampus.ac.id) · 0 lampiran.`
}
</script>

<template>
  <SimBrowserChrome
    url="https://mail.mailboxpro.id/compose"
    app-name="MailBox Pro"
    chrome-class="bg-indigo-950 border-indigo-900 text-indigo-200"
    url-pill-class="bg-indigo-900/70 border-indigo-800 text-indigo-100"
    surface-class="bg-slate-100 text-slate-900"
  >
    <div class="p-4 sm:p-6">
      <div class="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
        <!-- Compose Header -->
        <div class="flex items-center justify-between bg-violet-700 px-4 py-3 text-white">
          <div class="flex items-center gap-2">
            <Mail class="h-4 w-4" />
            <span class="text-xs font-bold">Tulis Pesan Baru</span>
          </div>
          <span class="rounded bg-white/20 px-2 py-0.5 text-[10px] font-semibold">Draf Aktif</span>
        </div>

        <div class="divide-y divide-slate-100">
          <!-- Decoy 1: Penerima -->
          <div
            class="flex flex-wrap items-center gap-2 px-4 py-2.5 text-xs transition-shadow"
            :class="flagRingClass('recipient-chip-bar')"
            @click="isFlagMode && handleFlagClick('recipient-chip-bar', 'Daftar Alamat Penerima Email Massal', $event)"
          >
            <span class="font-semibold text-slate-400">Kepada:</span>
            <span class="inline-flex items-center gap-1 rounded-full bg-violet-100 px-2.5 py-0.5 font-semibold text-violet-800">
              <Users class="h-3 w-3" />
              all-staff@kampus.ac.id (45 penerima)
            </span>
          </div>

          <!-- Decoy 2: Subjek -->
          <div
            class="flex items-center gap-2 px-4 py-2.5 text-xs transition-shadow"
            :class="flagRingClass('subject-input-bar')"
            @click="isFlagMode && handleFlagClick('subject-input-bar', 'Kolom Judul / Subjek Email', $event)"
          >
            <span class="font-semibold text-slate-400">Subjek:</span>
            <input
              v-model="subject"
              type="text"
              :disabled="isFlagMode"
              class="w-full font-semibold text-slate-900 focus:outline-none"
              @click.stop
            />
          </div>

          <!-- Body Email -->
          <div class="p-4">
            <textarea
              v-model="bodyText"
              rows="4"
              :disabled="isFlagMode"
              class="w-full resize-none rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs leading-relaxed text-slate-800 focus:border-violet-500 focus:bg-white focus:outline-none"
            />
          </div>

          <!-- Decoy 3: Status Lampiran -->
          <div
            class="flex items-center justify-between bg-slate-50 px-4 py-2.5 text-xs transition-shadow"
            :class="flagRingClass('attachment-dropzone')"
            @click="isFlagMode && handleFlagClick('attachment-dropzone', 'Area Status Lampiran Berkas', $event)"
          >
            <span class="flex items-center gap-1.5 text-slate-500">
              <Paperclip class="h-3.5 w-3.5" />
              <span>Lampiran: <strong class="text-slate-700">{{ attachedCount }} berkas terlampir</strong></span>
            </span>
            <span class="text-[11px] text-slate-400">Maks. 25 MB</span>
          </div>
        </div>

        <!-- Bottom Action Bar -->
        <div class="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-white px-4 py-3">
          <!-- Decoy 4: Formatting Toolbar -->
          <div
            class="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 p-1 transition-shadow"
            :class="flagRingClass('rich-toolbar-bar')"
            @click="isFlagMode && handleFlagClick('rich-toolbar-bar', 'Bilah Alat Pemformatan Teks (Bold/Italic/List)', $event)"
          >
            <span class="rounded p-1.5 text-slate-600"><Bold class="h-3.5 w-3.5" /></span>
            <span class="rounded p-1.5 text-slate-600"><Italic class="h-3.5 w-3.5" /></span>
            <span class="rounded p-1.5 text-slate-600"><List class="h-3.5 w-3.5" /></span>
          </div>

          <!-- CACAT DESAIN INTI (#05): Mengirim tanpa deteksi kata "terlampir" & tanpa Undo Send -->
          <button
            type="button"
            class="inline-flex items-center gap-2 rounded-lg bg-violet-600 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-violet-700"
            :class="flagRingClass('send-mail-btn')"
            @click="handleSendMail($event)"
          >
            <Send class="h-3.5 w-3.5" />
            <span>Kirim Email</span>
          </button>
        </div>
      </div>

      <div
        v-if="isSent && !isFlagMode"
        class="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-rose-300 bg-rose-50 px-4 py-2.5 text-xs text-rose-800"
      >
        <span>{{ sentNotice }}</span>
        <button
          type="button"
          class="inline-flex items-center gap-1 font-bold underline"
          @click="resetSimulation"
        >
          <RotateCcw class="h-3 w-3" />
          Ulangi
        </button>
      </div>
    </div>
  </SimBrowserChrome>
</template>
