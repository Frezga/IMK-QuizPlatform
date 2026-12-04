<script setup>
/**
 * FeDeliveryCheckout.vue — Simulasi Interaktif H7_01 (Heuristik #07: Flexibility and Efficiency of Use)
 * Tema: Checkout Aplikasi Pesan-Antar Makanan "SantapKilat"
 * Cacat: Pengguna berulang (18 pesanan selesai) tidak diberi fitur akselerator "Alamat Tersimpan"
 *        (Kost / Rumah / Kampus) maupun tombol "Gunakan Alamat Terakhir", sehingga selalu dipaksa
 *        mengetik ulang seluruh alamat lengkap secara manual di setiap transaksi.
 */
import { computed, ref, watch } from 'vue'
import { Utensils, MapPin, Wallet, Award, Minus, Plus, CheckCircle2, RotateCcw } from 'lucide-vue-next'
import SimBrowserChrome from '@/components/simulations/SimBrowserChrome.vue'
import { useSimulationFlag } from '@/composables/useSimulationFlag'

const props = defineProps({
  isFlagMode: { type: Boolean, default: false },
  resetTrigger: { type: Number, default: 0 },
  selectedElementId: { type: String, default: '' },
})

const emit = defineEmits(['flag-element'])
const { handleFlagClick, flagRingClass } = useSimulationFlag(props, emit, {
  ringColor: 'ring-lime-600',
  hoverRingColor: 'hover:ring-lime-400',
  selectedBg: 'bg-lime-50',
})

const qty = ref(1)
const spiceLevel = ref('Pedas Sedang')
const paymentMethod = ref('QRIS Instan')
const recipientName = ref('')
const phoneNumber = ref('')
const fullAddress = ref('')
const courierNote = ref('')
const addressError = ref('')
const orderConfirmed = ref(false)

const UNIT_PRICE = 24000
const DELIVERY_FEE = 5000

const totalPrice = computed(() => qty.value * UNIT_PRICE + DELIVERY_FEE)

function resetSimulation() {
  qty.value = 1
  spiceLevel.value = 'Pedas Sedang'
  paymentMethod.value = 'QRIS Instan'
  recipientName.value = ''
  phoneNumber.value = ''
  fullAddress.value = ''
  courierNote.value = ''
  addressError.value = ''
  orderConfirmed.value = false
}

watch(() => props.resetTrigger, resetSimulation)
watch(
  () => props.isFlagMode,
  (flagActive) => {
    if (flagActive && orderConfirmed.value) {
      orderConfirmed.value = false
    }
  }
)

function changeQty(delta) {
  if (props.isFlagMode) return
  const next = qty.value + delta
  if (next >= 1 && next <= 10) qty.value = next
}

function handleSubmitOrder() {
  if (props.isFlagMode) return
  if (!recipientName.value.trim() || !phoneNumber.value.trim() || !fullAddress.value.trim()) {
    addressError.value = 'Lengkapi Nama Penerima, Nomor HP, dan Alamat Lengkap terlebih dahulu.'
    return
  }
  addressError.value = ''
  orderConfirmed.value = true
}
</script>

<template>
  <SimBrowserChrome
    url="https://app.santapkilat.id/checkout"
    app-name="SantapKilat"
    chrome-class="bg-lime-950 border-lime-900 text-lime-200"
    url-pill-class="bg-lime-900 border-lime-800 text-lime-100"
    surface-class="relative bg-slate-50 text-slate-900"
  >
    <!-- Header -->
    <div class="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-5 py-3.5">
      <div class="flex items-center gap-2.5">
        <span class="flex h-9 w-9 items-center justify-center rounded-lg bg-lime-600 text-white">
          <Utensils class="h-4 w-4" />
        </span>
        <div>
          <p class="text-sm font-extrabold text-slate-900">SantapKilat</p>
          <p class="text-[11px] text-slate-500">Pesan Antar Makanan Cepat</p>
        </div>
      </div>

      <!-- Decoy 1: Status Pelanggan Setia -->
      <div
        class="inline-flex items-center gap-1.5 rounded-full border border-lime-200 bg-lime-50 px-3 py-1 text-xs font-semibold text-lime-800 transition-shadow"
        :class="flagRingClass('repeat-user-badge')"
        @click="isFlagMode && handleFlagClick('repeat-user-badge', 'Lencana Pelanggan Berulang (18 Pesanan)', $event)"
      >
        <Award class="h-3.5 w-3.5 text-lime-600" />
        <span>Pelanggan Setia · 18 Pesanan</span>
      </div>
    </div>

    <div class="p-4 sm:p-5 space-y-3.5">
      <!-- Decoy 2: Ringkasan Pesanan -->
      <div
        class="rounded-xl border border-slate-200 bg-white p-4 transition-shadow"
        :class="flagRingClass('order-summary-card')"
        @click="isFlagMode && handleFlagClick('order-summary-card', 'Kartu Ringkasan Menu Pesanan', $event)"
      >
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p class="text-xs font-bold text-slate-900">Paket Ayam Geprek + Es Teh</p>
            <p class="text-[11px] text-slate-500">Warung Mbak Sari · Rp24.000 / porsi</p>
          </div>
          <div class="flex items-center gap-2">
            <select
              v-model="spiceLevel"
              :disabled="isFlagMode"
              class="rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-[11px] font-medium text-slate-700 focus:outline-none"
              @click.stop
            >
              <option>Tidak Pedas</option>
              <option>Pedas Sedang</option>
              <option>Ekstra Pedas</option>
            </select>
            <div class="inline-flex items-center rounded-lg border border-slate-200 bg-slate-50 p-0.5">
              <button
                type="button"
                class="flex h-6 w-6 items-center justify-center rounded text-slate-600 hover:bg-white"
                :class="{ 'pointer-events-none': isFlagMode }"
                @click.stop="changeQty(-1)"
              >
                <Minus class="h-3 w-3" />
              </button>
              <span class="w-6 text-center text-xs font-bold tabular-nums">{{ qty }}</span>
              <button
                type="button"
                class="flex h-6 w-6 items-center justify-center rounded text-slate-600 hover:bg-white"
                :class="{ 'pointer-events-none': isFlagMode }"
                @click.stop="changeQty(1)"
              >
                <Plus class="h-3 w-3" />
              </button>
            </div>
          </div>
        </div>
        <div class="mt-3 flex items-center justify-between border-t border-slate-100 pt-2.5 text-xs">
          <span class="text-slate-500">Total (termasuk ongkir Rp5.000)</span>
          <span class="font-extrabold text-slate-900 tabular-nums">Rp{{ totalPrice.toLocaleString('id-ID') }}</span>
        </div>
      </div>

      <!-- TARGET CACAT (#07): Form Alamat tanpa Daftar Alamat Tersimpan / Tombol Isi Cepat -->
      <div
        class="rounded-xl border border-slate-200 bg-white p-4 space-y-3 transition-shadow"
        :class="flagRingClass('no-saved-address-form')"
        @click="isFlagMode && handleFlagClick('no-saved-address-form', 'Formulir Alamat Pengiriman', $event)"
      >
        <div class="flex items-center justify-between gap-2">
          <div class="flex items-center gap-1.5">
            <MapPin class="h-4 w-4 text-lime-600" />
            <p class="text-xs font-bold text-slate-800">Alamat Pengiriman</p>
          </div>
          <!-- CACAT: Tidak ada chip "Kost / Rumah / Kampus" atau tombol "Pakai Alamat Terakhir" -->
          <span class="text-[11px] text-slate-400">Wajib isi manual setiap pesan</span>
        </div>

        <div class="grid gap-2.5 sm:grid-cols-2">
          <div>
            <label class="mb-1 block text-[11px] font-semibold text-slate-600">Nama Penerima</label>
            <input
              v-model="recipientName"
              type="text"
              :disabled="isFlagMode"
              placeholder="Ketik nama lengkap..."
              class="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs focus:border-lime-500 focus:bg-white focus:outline-none"
              @click.stop
            />
          </div>
          <div>
            <label class="mb-1 block text-[11px] font-semibold text-slate-600">Nomor WhatsApp</label>
            <input
              v-model="phoneNumber"
              type="text"
              :disabled="isFlagMode"
              placeholder="08xxxxxxxxxx"
              class="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs focus:border-lime-500 focus:bg-white focus:outline-none"
              @click.stop
            />
          </div>
        </div>

        <div>
          <label class="mb-1 block text-[11px] font-semibold text-slate-600">Alamat Lengkap, RT/RW, &amp; Patokan</label>
          <input
            v-model="fullAddress"
            type="text"
            :disabled="isFlagMode"
            placeholder="Ketik ulang jalan, nomor rumah/kost, kelurahan, patokan..."
            class="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs focus:border-lime-500 focus:bg-white focus:outline-none"
            @click.stop
          />
        </div>

        <div>
          <label class="mb-1 block text-[11px] font-semibold text-slate-600">Catatan untuk Kurir (Opsional)</label>
          <input
            v-model="courierNote"
            type="text"
            :disabled="isFlagMode"
            placeholder="Misal: Titip di pos satpam / pagar hitam"
            class="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs focus:border-lime-500 focus:bg-white focus:outline-none"
            @click.stop
          />
        </div>

        <p v-if="addressError && !isFlagMode" class="text-[11px] font-medium text-rose-600">
          {{ addressError }}
        </p>
      </div>

      <!-- Decoy 3: Metode Pembayaran + CTA -->
      <div
        class="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 transition-shadow sm:flex-row sm:items-center sm:justify-between"
        :class="flagRingClass('payment-method-bar')"
        @click="isFlagMode && handleFlagClick('payment-method-bar', 'Pemilih Metode Pembayaran & Tombol Pesan', $event)"
      >
        <div class="flex flex-wrap items-center gap-1.5">
          <Wallet class="h-3.5 w-3.5 text-lime-600 mr-1" />
          <button
            v-for="m in ['QRIS Instan', 'E-Wallet', 'Tunai']"
            :key="m"
            type="button"
            class="rounded-full border px-2.5 py-1 text-[11px] font-semibold transition-colors"
            :class="[
              paymentMethod === m
                ? 'border-lime-600 bg-lime-50 text-lime-800'
                : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50',
              { 'pointer-events-none': isFlagMode },
            ]"
            @click.stop="paymentMethod = m"
          >
            {{ m }}
          </button>
        </div>

        <button
          type="button"
          class="shrink-0 rounded-lg bg-lime-600 px-4 py-2 text-xs font-bold text-white hover:bg-lime-700 transition-colors"
          :class="{ 'pointer-events-none': isFlagMode }"
          @click.stop="handleSubmitOrder"
        >
          Pesan Sekarang
        </button>
      </div>
    </div>

    <!-- Modal Pesanan Diproses -->
    <div
      v-if="orderConfirmed && !isFlagMode"
      class="absolute inset-0 z-20 flex items-center justify-center bg-slate-950/55 p-4"
    >
      <div class="w-full max-w-sm overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
        <div class="flex items-center gap-2 bg-lime-600 px-4 py-3 text-white">
          <CheckCircle2 class="h-4 w-4" />
          <span class="text-xs font-bold">Pesanan Diterima (#SK-9042)</span>
        </div>
        <div class="p-4 space-y-2.5 text-xs">
          <div class="rounded-lg border border-slate-200 bg-slate-50 p-3 space-y-1 text-[11px]">
            <p><span class="text-slate-500">Menu:</span> <strong>{{ qty }}x Paket Ayam Geprek ({{ spiceLevel }})</strong></p>
            <p><span class="text-slate-500">Penerima:</span> <strong>{{ recipientName }} ({{ phoneNumber }})</strong></p>
            <p><span class="text-slate-500">Alamat:</span> <strong>{{ fullAddress }}</strong></p>
            <p><span class="text-slate-500">Bayar:</span> <strong>{{ paymentMethod }} · Rp{{ totalPrice.toLocaleString('id-ID') }}</strong></p>
          </div>
          <button
            type="button"
            class="w-full inline-flex items-center justify-center gap-1.5 rounded-lg bg-lime-600 py-2 text-xs font-bold text-white hover:bg-lime-700"
            @click="resetSimulation"
          >
            <RotateCcw class="h-3.5 w-3.5" />
            Ulangi Simulasi
          </button>
        </div>
      </div>
    </div>
  </SimBrowserChrome>
</template>
