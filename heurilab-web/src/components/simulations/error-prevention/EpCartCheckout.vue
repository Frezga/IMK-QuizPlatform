<script setup>
/**
 * EpCartCheckout.vue — Simulasi Interaktif #1 (Heuristik #05: Error Prevention)
 *
 * KONTRAK KOMPONEN SIMULASI HEURILAB (Standar untuk seluruh 10 simulasi tim):
 * - Props:
 *   @prop {Boolean} isFlagMode - false = Mode 1 (Coba Interaksi), true = Mode 2 (Tandai Elemen)
 *   @prop {Number} resetTrigger - Inkremen angka dari parent untuk mereset state simulasi
 *   @prop {String} selectedElementId - ID elemen yang sedang ditandai (menampilkan cincin seleksi)
 *
 * - Events:
 *   @emit flag-element ({ elementId: string, elementLabel: string, anchorRect: { top, left, width, height, bottom } })
 *         Dipancarkan saat pengguna mengklik elemen yang dapat ditandai ketika isFlagMode === true.
 */
import { computed, ref, watch } from 'vue'
import { Minus, Plus, ShoppingBag, Trash2, ArrowRight, RotateCcw } from 'lucide-vue-next'

const props = defineProps({
  isFlagMode: {
    type: Boolean,
    default: false,
  },
  resetTrigger: {
    type: Number,
    default: 0,
  },
  selectedElementId: {
    type: String,
    default: '',
  },
})

const emit = defineEmits(['flag-element'])

const INITIAL_ITEMS = [
  {
    id: 'headphone',
    name: 'Headphone Wireless',
    variant: 'Matte Black · Garansi 1 Tahun',
    price: 350000,
    qty: 1,
  },
  {
    id: 'mouse',
    name: 'Mouse Nirkabel',
    variant: 'Minimalist Silent Click · USB-C',
    price: 150000,
    qty: 1,
  },
]

const cartItems = ref(INITIAL_ITEMS.map((item) => ({ ...item })))
const lastDeletedName = ref('')
const restoredForInspection = ref(false)
const checkoutMessage = ref('')

function resetSimulation() {
  cartItems.value = INITIAL_ITEMS.map((item) => ({ ...item }))
  lastDeletedName.value = ''
  restoredForInspection.value = false
  checkoutMessage.value = ''
}

watch(
  () => props.resetTrigger,
  () => {
    resetSimulation()
  }
)

// Pastikan item kembali terlihat saat Mode Tandai Elemen diaktifkan jika sempat terhapus di Mode 1
watch(
  () => props.isFlagMode,
  (flagActive) => {
    if (flagActive && cartItems.value.length < INITIAL_ITEMS.length) {
      cartItems.value = INITIAL_ITEMS.map((item) => ({ ...item }))
      restoredForInspection.value = true
      checkoutMessage.value = ''
    } else if (!flagActive) {
      restoredForInspection.value = false
    }
  }
)

const totalItemsCount = computed(() =>
  cartItems.value.reduce((sum, item) => sum + item.qty, 0)
)

const totalPrice = computed(() =>
  cartItems.value.reduce((sum, item) => sum + item.price * item.qty, 0)
)

function formatRupiah(amount) {
  return `Rp${amount.toLocaleString('id-ID')}`
}

function updateQty(itemId, delta) {
  if (props.isFlagMode) return
  checkoutMessage.value = ''
  const target = cartItems.value.find((item) => item.id === itemId)
  if (!target) return
  const nextQty = target.qty + delta
  if (nextQty >= 1 && nextQty <= 20) {
    target.qty = nextQty
  }
}

/**
 * CACAT DESAIN INTI (#05 Error Prevention):
 * Menghapus item langsung secara permanen tanpa modal konfirmasi atau tombol Undo.
 */
function handleDeleteItem(itemId, event) {
  if (props.isFlagMode) {
    handleFlagClick('delete-item-btn', 'Tombol "Hapus Item" (Hapus Permanen Tanpa Konfirmasi)', event)
    return
  }

  checkoutMessage.value = ''
  const target = cartItems.value.find((item) => item.id === itemId)
  if (!target) return
  lastDeletedName.value = target.name
  cartItems.value = cartItems.value.filter((item) => item.id !== itemId)
}

function handleCheckoutClick(event) {
  if (props.isFlagMode) {
    handleFlagClick('checkout-submit-btn', 'Tombol "Lanjut ke Pembayaran"', event)
    return
  }

  if (cartItems.value.length === 0) {
    checkoutMessage.value = 'Keranjang kosong. Tekan Reset Simulasi untuk memulihkan produk.'
    return
  }
  checkoutMessage.value = `Simulasi ringkasan siap dibayar: ${totalItemsCount.value} barang (${formatRupiah(totalPrice.value)}).`
}

function handleFlagClick(elementId, elementLabel, event) {
  if (!props.isFlagMode) return
  const rect = event.currentTarget.getBoundingClientRect()
  emit('flag-element', {
    elementId,
    elementLabel,
    anchorRect: {
      top: rect.top,
      left: rect.left,
      bottom: rect.bottom,
      width: rect.width,
      height: rect.height,
    },
  })
}

function flagRingClass(elementId) {
  if (!props.isFlagMode) return ''
  if (props.selectedElementId === elementId) {
    return 'ring-2 ring-[#526B58] ring-offset-2 border-[#526B58] bg-[#EDF3EE]/60 cursor-pointer'
  }
  return 'hover:ring-2 hover:ring-[#A3A58A] hover:ring-offset-1 cursor-crosshair'
}
</script>

<template>
  <div class="rounded-lg border border-[#E5E5E0] bg-[#FFFFFF] p-4 sm:p-6">
    <!-- Header Simulasi Mini E-Commerce -->
    <div class="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E5E0] pb-4">
      <div class="flex items-center gap-2.5">
        <span class="flex h-8 w-8 items-center justify-center rounded-md border border-[#E5E5E0] bg-[#F7F7F4] text-[#20211F]">
          <ShoppingBag class="h-4 w-4" :stroke-width="1.75" />
        </span>
        <div>
          <h3 class="text-sm font-semibold text-[#20211F]">Keranjang Belanja</h3>
          <p class="text-xs text-[#777873]">Toko Perangkat Kerja Minimalis</p>
        </div>
      </div>

      <span class="rounded border border-[#E5E5E0] bg-[#F7F7F4] px-2.5 py-1 text-xs font-semibold text-[#20211F] tabular-nums">
        {{ totalItemsCount }} Item
      </span>
    </div>

    <!-- Pemberitahuan saat item terhapus pada Mode 1 -->
    <div
      v-if="lastDeletedName && !isFlagMode"
      class="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-md border border-[#B93829]/25 bg-[#FDF2F0] px-3.5 py-2.5 text-xs text-[#8B261B]"
    >
      <span>
        <strong>{{ lastDeletedName }}</strong> langsung terhapus permanen tanpa konfirmasi atau tombol batal.
      </span>
      <button
        type="button"
        class="inline-flex items-center gap-1 font-semibold underline underline-offset-2"
        @click="resetSimulation"
      >
        <RotateCcw class="h-3 w-3" :stroke-width="1.75" />
        Pulihkan Item
      </button>
    </div>

    <!-- Catatan pemulihan otomatis saat masuk Mode 2 -->
    <div
      v-if="restoredForInspection && isFlagMode"
      class="mt-4 rounded-md border border-[#E5E5E0] bg-[#EAE6DA]/55 px-3.5 py-2 text-xs text-[#20211F]"
    >
      Produk dipulihkan otomatis ke tampilan inspeksi agar tombol <strong>Hapus Item</strong> dapat ditandai.
    </div>

    <!-- Daftar Produk -->
    <div class="mt-4 space-y-3">
      <div
        v-if="cartItems.length === 0"
        class="rounded-md border border-dashed border-[#E5E5E0] bg-[#F7F7F4] px-4 py-8 text-center"
      >
        <p class="text-sm font-semibold text-[#20211F]">Keranjang belanja Anda kosong</p>
        <p class="mt-1 text-xs text-[#777873]">
          Klik "Reset Simulasi" di atas untuk mengulang skenario atau pindah ke Mode Tandai Elemen.
        </p>
      </div>

      <div
        v-for="(item, idx) in cartItems"
        :key="item.id"
        class="flex flex-col gap-3 rounded-md border border-[#E5E5E0] bg-[#F7F7F4] p-4 sm:flex-row sm:items-center sm:justify-between"
      >
        <div class="flex items-start gap-3">
          <div class="flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-[#E5E5E0] bg-[#FFFFFF] text-xs font-semibold text-[#777873] tabular-nums">
            0{{ idx + 1 }}
          </div>
          <div>
            <p class="text-sm font-semibold text-[#20211F]">{{ item.name }}</p>
            <p class="text-xs text-[#777873]">{{ item.variant }}</p>
            <p class="mt-1 text-sm font-semibold text-[#20211F] tabular-nums">
              {{ formatRupiah(item.price) }}
            </p>
          </div>
        </div>

        <div class="flex flex-wrap items-center justify-between gap-3 sm:justify-end">
          <!-- Pengatur Jumlah Barang (Dapat ditandai sebagai pengecoh) -->
          <div
            class="inline-flex items-center rounded-md border border-[#E5E5E0] bg-[#FFFFFF] p-0.5 transition-shadow"
            :class="flagRingClass('qty-stepper')"
            @click="isFlagMode && handleFlagClick('qty-stepper', 'Pengatur Jumlah Barang (- / +)', $event)"
          >
            <button
              type="button"
              class="flex h-7 w-7 items-center justify-center rounded text-[#777873] hover:bg-[#F7F7F4] hover:text-[#20211F]"
              :class="{ 'pointer-events-none': isFlagMode }"
              aria-label="Kurangi jumlah"
              @click.stop="updateQty(item.id, -1)"
            >
              <Minus class="h-3.5 w-3.5" :stroke-width="1.75" />
            </button>
            <span class="w-8 text-center text-xs font-semibold text-[#20211F] tabular-nums">
              {{ item.qty }}
            </span>
            <button
              type="button"
              class="flex h-7 w-7 items-center justify-center rounded text-[#777873] hover:bg-[#F7F7F4] hover:text-[#20211F]"
              :class="{ 'pointer-events-none': isFlagMode }"
              aria-label="Tambah jumlah"
              @click.stop="updateQty(item.id, 1)"
            >
              <Plus class="h-3.5 w-3.5" :stroke-width="1.75" />
            </button>
          </div>

          <!-- Tombol Hapus Item (Target Cacat Desain Utama) -->
          <button
            type="button"
            class="inline-flex items-center gap-1.5 rounded-md border border-[#E5E5E0] bg-[#FFFFFF] px-3 py-1.5 text-xs font-medium text-[#20211F] transition-colors hover:border-[#B93829]/40 hover:bg-[#FDF2F0] hover:text-[#B93829]"
            :class="flagRingClass('delete-item-btn')"
            @click="handleDeleteItem(item.id, $event)"
          >
            <Trash2 class="h-3.5 w-3.5" :stroke-width="1.75" />
            <span>Hapus Item</span>
          </button>
        </div>
      </div>
    </div>

    <!-- Ringkasan Total & Checkout -->
    <div class="mt-5 flex flex-col gap-3 border-t border-[#E5E5E0] pt-4 sm:flex-row sm:items-center sm:justify-between">
      <div
        class="rounded-md border border-transparent px-2 py-1 transition-shadow"
        :class="flagRingClass('cart-total-box')"
        @click="isFlagMode && handleFlagClick('cart-total-box', 'Ringkasan Total Harga Belanja', $event)"
      >
        <p class="text-xs text-[#777873]">Total Harga ({{ totalItemsCount }} barang)</p>
        <p class="text-lg font-bold text-[#20211F] tabular-nums">
          {{ formatRupiah(totalPrice) }}
        </p>
      </div>

      <button
        type="button"
        class="inline-flex items-center justify-center gap-2 rounded-md bg-[#20211F] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#3A3B38]"
        :class="flagRingClass('checkout-submit-btn')"
        @click="handleCheckoutClick($event)"
      >
        <span>Lanjut ke Pembayaran</span>
        <ArrowRight class="h-4 w-4" :stroke-width="1.75" />
      </button>
    </div>

    <p v-if="checkoutMessage && !isFlagMode" class="mt-3 text-xs text-[#777873]">
      {{ checkoutMessage }}
    </p>
  </div>
</template>
