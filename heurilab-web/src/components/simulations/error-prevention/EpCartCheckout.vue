<script setup>
/**
 * EpCartCheckout.vue — Simulasi Interaktif #1 (Heuristik #05: Error Prevention)
 * Gaya Web: Storefront E-Commerce "BelanjaKilat.id" (Amber/Orange & Deep Slate)
 */
import { computed, ref, watch } from 'vue'
import { Minus, Plus, ShoppingCart, Trash2, ArrowRight, RotateCcw, Tag, Truck } from 'lucide-vue-next'
import SimBrowserChrome from '@/components/simulations/SimBrowserChrome.vue'
import { useSimulationFlag } from '@/composables/useSimulationFlag'

const props = defineProps({
  isFlagMode: { type: Boolean, default: false },
  resetTrigger: { type: Number, default: 0 },
  selectedElementId: { type: String, default: '' },
})

const emit = defineEmits(['flag-element'])
const { handleFlagClick, flagRingClass } = useSimulationFlag(props, emit, {
  ringColor: 'ring-orange-600',
  hoverRingColor: 'hover:ring-amber-400',
  selectedBg: 'bg-orange-50',
})

const INITIAL_ITEMS = [
  {
    id: 'headphone',
    sku: 'AUD-902',
    name: 'Headphone Wireless ANC',
    variant: 'Matte Black · Garansi Resmi 1 Tahun',
    price: 350000,
    qty: 1,
    thumbBg: 'bg-slate-800 text-amber-300',
  },
  {
    id: 'mouse',
    sku: 'PER-410',
    name: 'Mouse Nirkabel Ergonomis',
    variant: 'Graphite Silent Click · USB-C',
    price: 150000,
    qty: 1,
    thumbBg: 'bg-orange-100 text-orange-700',
  },
]

const cartItems = ref(INITIAL_ITEMS.map((item) => ({ ...item })))
const promoCode = ref('')
const promoApplied = ref(false)
const lastDeletedName = ref('')
const restoredForInspection = ref(false)
const showPaymentModal = ref(false)
const emptyCartWarning = ref(false)

function resetSimulation() {
  cartItems.value = INITIAL_ITEMS.map((item) => ({ ...item }))
  promoCode.value = ''
  promoApplied.value = false
  lastDeletedName.value = ''
  restoredForInspection.value = false
  showPaymentModal.value = false
  emptyCartWarning.value = false
}

watch(() => props.resetTrigger, resetSimulation)

watch(
  () => props.isFlagMode,
  (flagActive) => {
    if (flagActive) {
      showPaymentModal.value = false
      emptyCartWarning.value = false
      if (cartItems.value.length < INITIAL_ITEMS.length) {
        cartItems.value = INITIAL_ITEMS.map((item) => ({ ...item }))
        restoredForInspection.value = true
      }
    } else {
      restoredForInspection.value = false
    }
  }
)

const totalItemsCount = computed(() => cartItems.value.reduce((sum, item) => sum + item.qty, 0))
const subtotalPrice = computed(() => cartItems.value.reduce((sum, item) => sum + item.price * item.qty, 0))
const discountAmount = computed(() => (promoApplied.value ? Math.round(subtotalPrice.value * 0.1) : 0))
const finalPrice = computed(() => Math.max(0, subtotalPrice.value - discountAmount.value))

function formatRupiah(amount) {
  return `Rp${amount.toLocaleString('id-ID')}`
}

function updateQty(itemId, delta) {
  if (props.isFlagMode) return
  emptyCartWarning.value = false
  const target = cartItems.value.find((item) => item.id === itemId)
  if (!target) return
  const nextQty = target.qty + delta
  if (nextQty >= 1 && nextQty <= 20) {
    target.qty = nextQty
  }
}

function applyPromo() {
  if (props.isFlagMode) return
  promoApplied.value = promoCode.value.trim().length > 0
}

/**
 * CACAT DESAIN INTI (#05 Error Prevention):
 * Menghapus item langsung secara permanen tanpa modal konfirmasi atau tombol Undo.
 */
function handleDeleteItem(itemId, event) {
  if (props.isFlagMode) {
    handleFlagClick('delete-item-btn', 'Tombol "Hapus Item"', event)
    return
  }

  emptyCartWarning.value = false
  const target = cartItems.value.find((item) => item.id === itemId)
  if (!target) return
  lastDeletedName.value = target.name
  cartItems.value = cartItems.value.filter((item) => item.id !== itemId)
}

function handleCheckoutClick(event) {
  if (props.isFlagMode) {
    handleFlagClick('checkout-submit-btn', 'Tombol "Buat Pesanan & Bayar"', event)
    return
  }
  if (cartItems.value.length === 0) {
    emptyCartWarning.value = true
    return
  }
  emptyCartWarning.value = false
  showPaymentModal.value = true
}
</script>

<template>
  <SimBrowserChrome
    url="https://belanjakilat.id/checkout/cart"
    app-name="BelanjaKilat Store"
    chrome-class="bg-slate-900 border-slate-800 text-slate-300"
    url-pill-class="bg-slate-800 border-slate-700 text-amber-200"
    surface-class="relative bg-slate-50 text-slate-900"
  >
    <!-- Storefront Top Nav -->
    <div class="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-5 py-3.5">
      <div class="flex items-center gap-2.5">
        <span class="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-orange-500 to-amber-500 text-white shadow-sm">
          <ShoppingCart class="h-4 w-4" :stroke-width="2" />
        </span>
        <div>
          <h3 class="text-sm font-extrabold tracking-tight text-slate-900">BelanjaKilat</h3>
          <p class="text-[11px] text-slate-500">Keranjang Belanja Elektronik</p>
        </div>
      </div>

      <div
        class="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700 transition-shadow"
        :class="flagRingClass('free-shipping-badge')"
        @click="isFlagMode && handleFlagClick('free-shipping-badge', 'Lencana Informasi Gratis Ongkir Reguler', $event)"
      >
        <Truck class="h-3.5 w-3.5" />
        <span>Gratis Ongkir s/d Rp20rb</span>
      </div>
    </div>

    <div class="p-4 sm:p-6">
      <!-- Feedback Hapus Permanen -->
      <div
        v-if="lastDeletedName && !isFlagMode"
        class="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-rose-300 bg-rose-50 px-4 py-2.5 text-xs text-rose-800"
      >
        <span>
          <strong>{{ lastDeletedName }}</strong> telah dihapus dari keranjang belanja.
        </span>
        <button
          type="button"
          class="inline-flex items-center gap-1 font-bold text-rose-900 underline underline-offset-2"
          @click="resetSimulation"
        >
          <RotateCcw class="h-3 w-3" />
          Pulihkan Item
        </button>
      </div>

      <div
        v-if="restoredForInspection && isFlagMode"
        class="mb-4 rounded-lg border border-amber-200 bg-amber-50 px-3.5 py-2 text-xs text-amber-900"
      >
        Item dipulihkan ke keranjang untuk keperluan penandaan elemen.
      </div>

      <div class="grid gap-5 lg:grid-cols-12">
        <!-- Daftar Item -->
        <div class="space-y-3 lg:col-span-7">
          <div
            v-if="cartItems.length === 0"
            class="rounded-xl border border-dashed border-slate-300 bg-white px-4 py-8 text-center"
          >
            <p class="text-sm font-bold text-slate-800">Keranjang Belanja Kosong</p>
            <p class="mt-1 text-xs text-slate-500">Klik "Pulihkan Item" atau beralih ke Mode Tandai Elemen.</p>
          </div>

          <div
            v-for="(item, idx) in cartItems"
            :key="item.id"
            class="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-xs sm:flex-row sm:items-center sm:justify-between"
          >
            <div class="flex items-start gap-3">
              <div
                class="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg font-mono text-[11px] font-bold"
                :class="item.thumbBg"
              >
                {{ item.sku.split('-')[0] }}
              </div>
              <div>
                <p class="text-sm font-bold text-slate-900">{{ item.name }}</p>
                <p class="text-xs text-slate-500">{{ item.variant }}</p>
                <p class="mt-1 text-sm font-bold text-orange-600 tabular-nums">
                  {{ formatRupiah(item.price) }}
                </p>
              </div>
            </div>

            <div class="flex flex-wrap items-center justify-between gap-2.5 sm:justify-end">
              <!-- Decoy 1: Pengatur Qty (ID unik per baris agar seleksi fokus pada satu baris saja) -->
              <div
                class="inline-flex items-center rounded-lg border border-slate-200 bg-slate-50 p-0.5 transition-shadow"
                :class="flagRingClass(`qty-stepper-${idx + 1}`)"
                @click="isFlagMode && handleFlagClick(`qty-stepper-${idx + 1}`, `Pengatur Jumlah ${item.name} (- / +)`, $event)"
              >
                <button
                  type="button"
                  class="flex h-7 w-7 items-center justify-center rounded text-slate-600 hover:bg-white"
                  :class="{ 'pointer-events-none': isFlagMode }"
                  aria-label="Kurangi jumlah"
                  @click.stop="updateQty(item.id, -1)"
                >
                  <Minus class="h-3.5 w-3.5" />
                </button>
                <span class="w-8 text-center text-xs font-bold text-slate-900 tabular-nums">
                  {{ item.qty }}
                </span>
                <button
                  type="button"
                  class="flex h-7 w-7 items-center justify-center rounded text-slate-600 hover:bg-white"
                  :class="{ 'pointer-events-none': isFlagMode }"
                  aria-label="Tambah jumlah"
                  @click.stop="updateQty(item.id, 1)"
                >
                  <Plus class="h-3.5 w-3.5" />
                </button>
              </div>

              <!-- Target Cacat Utama -->
              <button
                type="button"
                class="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700"
                :class="flagRingClass('delete-item-btn')"
                @click="handleDeleteItem(item.id, $event)"
              >
                <Trash2 class="h-3.5 w-3.5" />
                <span>Hapus Item</span>
              </button>
            </div>
          </div>
        </div>

        <!-- Ringkasan & Voucher (Decoy 2, 3, 4) -->
        <div class="space-y-3 lg:col-span-5">
          <!-- Decoy 2: Kotak Promo -->
          <div
            class="rounded-xl border border-slate-200 bg-white p-4 transition-shadow"
            :class="flagRingClass('promo-voucher-box')"
            @click="isFlagMode && handleFlagClick('promo-voucher-box', 'Kotak Input Kode Voucher Promo', $event)"
          >
            <label class="flex items-center gap-1.5 text-xs font-bold text-slate-800">
              <Tag class="h-3.5 w-3.5 text-orange-500" />
              <span>Gunakan Kode Promo</span>
            </label>
            <div class="mt-2 flex gap-2">
              <input
                v-model="promoCode"
                type="text"
                :disabled="isFlagMode"
                placeholder="Misal: HEMAT10"
                class="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs focus:border-orange-500 focus:outline-none"
                @click.stop
              />
              <button
                type="button"
                class="shrink-0 rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-700"
                :class="{ 'pointer-events-none': isFlagMode }"
                @click.stop="applyPromo"
              >
                Pakai
              </button>
            </div>
            <p v-if="promoApplied" class="mt-1.5 text-[11px] font-medium text-emerald-600">
              Diskon 10% diterapkan ke ringkasan pesanan.
            </p>
          </div>

          <!-- Decoy 3: Ringkasan Total -->
          <div
            class="rounded-xl border border-slate-200 bg-white p-4 transition-shadow"
            :class="flagRingClass('cart-total-box')"
            @click="isFlagMode && handleFlagClick('cart-total-box', 'Panel Ringkasan Total Harga', $event)"
          >
            <div class="flex items-center justify-between text-xs text-slate-500">
              <span>Subtotal ({{ totalItemsCount }} barang)</span>
              <span class="tabular-nums">{{ formatRupiah(subtotalPrice) }}</span>
            </div>
            <div v-if="discountAmount > 0" class="mt-1 flex items-center justify-between text-xs text-emerald-600">
              <span>Diskon Voucher</span>
              <span class="tabular-nums">-{{ formatRupiah(discountAmount) }}</span>
            </div>
            <div class="mt-3 flex items-baseline justify-between border-t border-slate-100 pt-3">
              <span class="text-xs font-bold text-slate-900">Total Tagihan</span>
              <span class="text-lg font-extrabold text-slate-900 tabular-nums">
                {{ formatRupiah(finalPrice) }}
              </span>
            </div>

            <!-- Decoy 4: Tombol Checkout -->
            <button
              type="button"
              class="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-orange-600 px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-orange-700"
              :class="flagRingClass('checkout-submit-btn')"
              @click="handleCheckoutClick($event)"
            >
              <span>Lanjut ke Pembayaran</span>
              <ArrowRight class="h-3.5 w-3.5" />
            </button>
            <p v-if="emptyCartWarning && !isFlagMode" class="mt-2 text-[11px] font-medium text-rose-600 text-center">
              Keranjang masih kosong. Gunakan "Pulihkan Item" di atas untuk mengulang simulasi.
            </p>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal Pembayaran Nyata saat klik Lanjut ke Pembayaran -->
    <div
      v-if="showPaymentModal && !isFlagMode"
      class="absolute inset-0 z-20 flex items-center justify-center bg-slate-950/55 p-4"
    >
      <div class="w-full max-w-sm overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
        <div class="flex items-center justify-between bg-slate-900 px-4 py-3 text-white">
          <span class="text-xs font-bold">Ringkasan Pembayaran</span>
          <button type="button" class="text-xs text-slate-300 hover:text-white" @click="showPaymentModal = false">Tutup</button>
        </div>
        <div class="p-4 space-y-3 text-xs">
          <div class="space-y-1.5 border-b border-slate-100 pb-2.5">
            <div v-for="item in cartItems" :key="item.id" class="flex justify-between gap-2 text-slate-700">
              <span>{{ item.name }} ({{ item.qty }}x)</span>
              <span class="font-semibold tabular-nums">{{ formatRupiah(item.price * item.qty) }}</span>
            </div>
          </div>
          <div class="flex items-center justify-between font-extrabold text-slate-900">
            <span>Total Tagihan</span>
            <span class="text-base text-orange-600 tabular-nums">{{ formatRupiah(finalPrice) }}</span>
          </div>
          <div class="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-[11px] text-slate-600">
            Metode: <strong>Virtual Account / QRIS Instan</strong>
          </div>
          <button
            type="button"
            class="w-full rounded-lg bg-orange-600 py-2 text-xs font-bold text-white hover:bg-orange-700"
            @click="showPaymentModal = false"
          >
            Kembali ke Keranjang
          </button>
        </div>
      </div>
    </div>
  </SimBrowserChrome>
</template>
