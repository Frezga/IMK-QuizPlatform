<script setup>
/**
 * EpBankTransfer.vue — Simulasi Interaktif #4 (Heuristik #05: Error Prevention)
 * Gaya Web: Modern Fintech Banking "SakuBank" (Emerald & Deep Teal)
 */
import { computed, ref, watch } from 'vue'
import { Landmark, Send, Wallet, UserCheck, RotateCcw, FileText, CheckCircle2, X } from 'lucide-vue-next'
import SimBrowserChrome from '@/components/simulations/SimBrowserChrome.vue'
import { useSimulationFlag } from '@/composables/useSimulationFlag'

const props = defineProps({
  isFlagMode: { type: Boolean, default: false },
  resetTrigger: { type: Number, default: 0 },
  selectedElementId: { type: String, default: '' },
})

const emit = defineEmits(['flag-element'])
const { handleFlagClick, flagRingClass } = useSimulationFlag(props, emit, {
  ringColor: 'ring-emerald-600',
  hoverRingColor: 'hover:ring-emerald-400',
  selectedBg: 'bg-emerald-50',
})

const RECIPIENTS = [
  { id: 'rec-1', name: 'Nadia Putri', bank: 'Bank Mandiri · 1320009182' },
  { id: 'rec-2', name: 'Raka Pratama', bank: 'BCA · 8830192831' },
  { id: 'rec-3', name: 'Vendor Kampus', bank: 'BNI · 0918273645' },
]

const balance = ref(2500000)
const selectedRecipientId = ref('rec-1')
const amountInput = ref('5.000.000') // Sengaja lebih besar dari saldo untuk memperlihatkan kurangnya pencegahan!
const transferNote = ref('Pembayaran sewa proyek')
const amountError = ref('')
const receiptData = ref(null)

function formatThousands(digitsOnly) {
  const clean = String(digitsOnly).replace(/\D/g, '')
  if (!clean) return ''
  return Number(clean).toLocaleString('id-ID')
}

function handleAmountInput(event) {
  amountError.value = ''
  const rawDigits = event.target.value.replace(/\D/g, '')
  amountInput.value = formatThousands(rawDigits)
}

const numericAmount = computed(() => Number(String(amountInput.value).replace(/\D/g, '')) || 0)

function resetSimulation() {
  balance.value = 2500000
  selectedRecipientId.value = 'rec-1'
  amountInput.value = '5.000.000'
  transferNote.value = 'Pembayaran sewa proyek'
  amountError.value = ''
  receiptData.value = null
}

watch(() => props.resetTrigger, resetSimulation)

watch(
  () => props.isFlagMode,
  (flagActive) => {
    if (flagActive && receiptData.value) {
      balance.value = 2500000
      receiptData.value = null
    }
  }
)

function formatRp(val) {
  const prefix = val < 0 ? '-Rp' : 'Rp'
  return `${prefix}${Math.abs(val).toLocaleString('id-ID')}`
}

function closeReceipt() {
  receiptData.value = null
}

/**
 * CACAT DESAIN INTI (#05):
 * Tombol kirim langsung mengeksekusi transaksi finansial permanen (bahkan saat saldo minus / melebihi saldo)
 * tanpa halaman tinjau ringkasan penerima dan tanpa dialog konfirmasi.
 */
function handleInstantTransfer(event) {
  if (props.isFlagMode) {
    handleFlagClick('instant-transfer-btn', 'Tombol "Transfer Sekarang"', event)
    return
  }

  if (numericAmount.value <= 0) {
    amountError.value = 'Masukkan nominal transfer terlebih dahulu.'
    return
  }

  amountError.value = ''
  const recipient = RECIPIENTS.find((r) => r.id === selectedRecipientId.value) || RECIPIENTS[0]
  balance.value -= numericAmount.value
  receiptData.value = {
    refId: `TXN-${Math.floor(1000000 + Math.random() * 9000000)}`,
    recipientName: recipient.name,
    recipientBank: recipient.bank,
    amount: numericAmount.value,
    note: transferNote.value.trim() || '-',
    remainingBalance: balance.value,
  }
}
</script>

<template>
  <SimBrowserChrome
    url="https://ibanking.sakubank.co.id/transfer"
    app-name="SakuBank Web"
    chrome-class="bg-emerald-950 border-emerald-900 text-emerald-200"
    url-pill-class="bg-emerald-900/70 border-emerald-800 text-emerald-100"
    surface-class="relative bg-emerald-50/40 text-slate-900"
  >
    <div class="grid gap-5 p-4 sm:p-6 lg:grid-cols-12">
      <!-- Kolom Kiri: Kartu Saldo & Penerima -->
      <div class="space-y-4 lg:col-span-5">
        <!-- Decoy 1: Balance Card -->
        <div
          class="rounded-xl bg-gradient-to-br from-emerald-800 to-teal-900 p-4 text-white shadow-sm transition-shadow"
          :class="flagRingClass('balance-card')"
          @click="isFlagMode && handleFlagClick('balance-card', 'Kartu Informasi Saldo Rekening Aktif', $event)"
        >
          <div class="flex items-center justify-between text-xs text-emerald-200">
            <span class="flex items-center gap-1.5 font-semibold">
              <Wallet class="h-3.5 w-3.5" />
              Tabungan Utama
            </span>
            <Landmark class="h-4 w-4 opacity-75" />
          </div>
          <p class="mt-3 text-xs text-emerald-100">Saldo Tersedia</p>
          <p
            class="mt-0.5 text-xl font-extrabold tabular-nums"
            :class="balance < 0 ? 'text-rose-300' : 'text-white'"
          >
            {{ formatRp(balance) }}
          </p>
        </div>

        <!-- Decoy 2: Daftar Penerima -->
        <div
          class="rounded-xl border border-slate-200 bg-white p-3.5 transition-shadow"
          :class="flagRingClass('recipient-selector')"
          @click="isFlagMode && handleFlagClick('recipient-selector', 'Daftar Pilihan Rekening Tujuan', $event)"
        >
          <p class="mb-2 flex items-center gap-1.5 text-xs font-bold text-slate-800">
            <UserCheck class="h-3.5 w-3.5 text-emerald-600" />
            Rekening Tujuan Tersimpan
          </p>
          <div class="space-y-1.5">
            <button
              v-for="rec in RECIPIENTS"
              :key="rec.id"
              type="button"
              class="w-full rounded-lg border px-3 py-2 text-left text-xs transition-colors"
              :class="[
                selectedRecipientId === rec.id
                  ? 'border-emerald-600 bg-emerald-50 font-semibold text-emerald-950'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100',
                { 'pointer-events-none': isFlagMode },
              ]"
              @click.stop="selectedRecipientId = rec.id"
            >
              <p>{{ rec.name }}</p>
              <p class="text-[11px] font-normal text-slate-500">{{ rec.bank }}</p>
            </button>
          </div>
        </div>
      </div>

      <!-- Kolom Kanan: Formulir Transfer Instan -->
      <div class="rounded-xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 lg:col-span-7">
        <h3 class="text-sm font-extrabold text-slate-900">Formulir Transfer Dana</h3>
        <p class="mt-0.5 text-xs text-slate-500">Masukkan nominal untuk memindahkan dana antarbank.</p>

        <div class="mt-4 space-y-3.5">
          <!-- Decoy 3: Input Nominal -->
          <div
            class="rounded-lg border border-slate-200 bg-slate-50 p-3 transition-shadow"
            :class="flagRingClass('amount-input-box')"
            @click="isFlagMode && handleFlagClick('amount-input-box', 'Kolom Input Nominal Transfer', $event)"
          >
            <label class="block text-[11px] font-bold uppercase text-slate-500">
              Nominal Transfer (IDR)
            </label>
            <div class="mt-1.5 flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 focus-within:border-emerald-500">
              <span class="text-xs font-bold text-slate-400">Rp</span>
              <input
                :value="amountInput"
                type="text"
                inputmode="numeric"
                :disabled="isFlagMode"
                placeholder="0"
                class="w-full text-sm font-bold text-slate-900 focus:outline-none tabular-nums"
                @input="handleAmountInput"
                @click.stop
              />
            </div>
            <p v-if="amountError && !isFlagMode" class="mt-1.5 text-[11px] font-medium text-rose-600">
              {{ amountError }}
            </p>
          </div>

          <!-- Decoy 4: Catatan Transfer -->
          <div
            class="rounded-lg border border-slate-200 bg-slate-50 p-3 transition-shadow"
            :class="flagRingClass('transfer-note-field')"
            @click="isFlagMode && handleFlagClick('transfer-note-field', 'Kolom Berita Acara / Catatan Transfer', $event)"
          >
            <label class="flex items-center gap-1.5 text-[11px] font-bold uppercase text-slate-500">
              <FileText class="h-3.5 w-3.5 text-slate-400" />
              Catatan Transaksi (Opsional)
            </label>
            <input
              v-model="transferNote"
              type="text"
              :disabled="isFlagMode"
              class="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-800 focus:outline-none"
              @click.stop
            />
          </div>
        </div>

        <!-- CACAT DESAIN INTI (#05): Tombol kirim langsung mengeksekusi transaksi finansial permanen tanpa layar review/konfirmasi -->
        <button
          type="button"
          class="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-emerald-700"
          :class="flagRingClass('instant-transfer-btn')"
          @click="handleInstantTransfer($event)"
        >
          <Send class="h-3.5 w-3.5" />
          <span>Transfer Sekarang</span>
        </button>
      </div>
    </div>

    <!-- Pop-up Struk Bukti Transfer Nyata (langsung tereksekusi tanpa layar konfirmasi sebelumnya) -->
    <Transition name="fade">
      <div
        v-if="receiptData && !isFlagMode"
        class="absolute inset-0 z-20 flex items-center justify-center bg-slate-950/55 p-4"
      >
        <div class="w-full max-w-sm overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
          <div class="flex items-center justify-between bg-emerald-600 px-4 py-3 text-white">
            <div class="flex items-center gap-2">
              <CheckCircle2 class="h-4 w-4" />
              <span class="text-xs font-bold">Bukti Transfer Berhasil</span>
            </div>
            <button type="button" class="rounded p-0.5 hover:bg-white/20" @click="closeReceipt">
              <X class="h-4 w-4" />
            </button>
          </div>

          <div class="p-4 space-y-3 text-xs">
            <div class="text-center border-b border-dashed border-slate-200 pb-3">
              <p class="text-[11px] text-slate-500">Total Dana Ditransfer</p>
              <p class="mt-0.5 text-xl font-extrabold text-slate-900 tabular-nums">
                {{ formatRp(receiptData.amount) }}
              </p>
              <p class="mt-0.5 font-mono text-[10px] text-slate-400">
                No. Referensi: {{ receiptData.refId }} · Baru saja
              </p>
            </div>

            <div class="space-y-1.5 text-[11px]">
              <div class="flex justify-between gap-3">
                <span class="text-slate-500">Penerima</span>
                <span class="font-bold text-slate-800 text-right">{{ receiptData.recipientName }}</span>
              </div>
              <div class="flex justify-between gap-3">
                <span class="text-slate-500">Rekening Tujuan</span>
                <span class="font-medium text-slate-700 text-right">{{ receiptData.recipientBank }}</span>
              </div>
              <div class="flex justify-between gap-3">
                <span class="text-slate-500">Catatan</span>
                <span class="text-slate-700 text-right">{{ receiptData.note }}</span>
              </div>
              <div class="flex justify-between gap-3 border-t border-slate-100 pt-1.5">
                <span class="text-slate-500">Sisa Saldo Sekarang</span>
                <span
                  class="font-bold tabular-nums"
                  :class="receiptData.remainingBalance < 0 ? 'text-rose-600' : 'text-emerald-700'"
                >
                  {{ formatRp(receiptData.remainingBalance) }}
                </span>
              </div>
            </div>

            <div class="flex items-center gap-2 pt-1">
              <button
                type="button"
                class="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                @click="resetSimulation"
              >
                <RotateCcw class="h-3.5 w-3.5" />
                Reset Saldo Simulasi
              </button>
              <button
                type="button"
                class="flex-1 rounded-lg bg-emerald-600 py-2 text-xs font-bold text-white hover:bg-emerald-700"
                @click="closeReceipt"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </SimBrowserChrome>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.15s;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
