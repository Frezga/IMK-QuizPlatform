<script setup>
/**
 * MwOrderTracker.vue — Simulasi Interaktif H2_02 (Heuristik #02: Match Between System & Real World)
 * Tema: Portal Pelacakan Paket Belanja Online "KirimCepat Express" untuk Pembeli Umum
 * Cacat: Panel Status Pengiriman menampilkan kode sistem internal & epoch Unix
 *        (STATUS: TX_DISPATCH_HUB_03, BOOL_SHIPPED=TRUE, ETA_UNIX_EPOCH, SQL_REF_INV)
 *        alih-alih bahasa manusia yang mudah dipahami pembeli.
 */
import { computed, ref, watch } from "vue";
import {
  Package,
  MapPin,
  Phone,
  RefreshCw,
  ShoppingBag,
  Truck,
} from "lucide-vue-next";
import SimBrowserChrome from "@/components/simulations/SimBrowserChrome.vue";
import { useSimulationFlag } from "@/composables/useSimulationFlag";

const props = defineProps({
  isFlagMode: { type: Boolean, default: false },
  resetTrigger: { type: Number, default: 0 },
  selectedElementId: { type: String, default: "" },
});

const emit = defineEmits(["flag-element"]);
const { handleFlagClick, flagRingClass } = useSimulationFlag(props, emit, {
  ringColor: "ring-indigo-600",
  hoverRingColor: "hover:ring-indigo-400",
  selectedBg: "bg-indigo-50",
});

const ORDERS = [
  {
    id: "PKG-2041",
    item: "Headphone Wireless ANC (1x)",
    price: "Rp350.000",
    sysCode: "TX_DISPATCH_HUB_03",
    boolFlag: "BOOL_IN_TRANSIT = TRUE",
    etaEpoch: "1796342400 (UTC+0)",
    dbRef: "SQL_FK_SHIPMENT_8821 · NULL_EXCEPTION",
  },
  {
    id: "PKG-2042",
    item: "Sepatu Lari UltraLite (1x)",
    price: "Rp520.000",
    sysCode: "SORT_FACILITY_QUEUE_07",
    boolFlag: "BOOL_DELIVERED = FALSE",
    etaEpoch: "1796428800 (UTC+0)",
    dbRef: "SQL_FK_SHIPMENT_9104 · OK_200",
  },
];

const selectedOrderId = ref("PKG-2041");
const showCourierInfo = ref(false);
const isRefreshing = ref(false);
const lastSyncedTime = ref("");
let refreshTimer = null;

const activeOrder = computed(
  () => ORDERS.find((o) => o.id === selectedOrderId.value) || ORDERS[0],
);

function resetSimulation() {
  selectedOrderId.value = "PKG-2041";
  showCourierInfo.value = false;
  isRefreshing.value = false;
  lastSyncedTime.value = "";
  if (refreshTimer) clearTimeout(refreshTimer);
}
watch(() => props.resetTrigger, resetSimulation);

function handleSelectOrder(orderId) {
  if (props.isFlagMode) return;
  selectedOrderId.value = orderId;
  lastSyncedTime.value = "";
}

function handleRefreshStatus(event) {
  if (props.isFlagMode) {
    handleFlagClick(
      "order-status-jargon-panel",
      "Panel Status Pengiriman Paket",
      event,
    );
    return;
  }
  if (isRefreshing.value) return;
  isRefreshing.value = true;
  if (refreshTimer) clearTimeout(refreshTimer);
  refreshTimer = setTimeout(() => {
    isRefreshing.value = false;
    const now = new Date();
    lastSyncedTime.value = now.toLocaleTimeString("id-ID", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  }, 550);
}

function handleContactCourier(event) {
  if (props.isFlagMode) {
    handleFlagClick("courier-contact-btn", 'Tombol "Hubungi Kurir"', event);
    return;
  }
  showCourierInfo.value = !showCourierInfo.value;
}

function handleAddressClick(event) {
  if (props.isFlagMode) {
    handleFlagClick("shipping-address-card", "Kartu Alamat Pengiriman", event);
  }
}
</script>

<template>
  <SimBrowserChrome
    url="https://lacak.kirimcepat.id/pesanan/PKG-2041"
    app-name="KirimCepat Express"
    chrome-class="bg-indigo-950 border-indigo-900 text-indigo-200"
    url-pill-class="bg-indigo-900 border-indigo-800 text-indigo-100"
    surface-class="bg-slate-50 text-slate-900"
  >
    <!-- Header -->
    <div
      class="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-5 py-3.5"
    >
      <div class="flex items-center gap-2.5">
        <span
          class="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-600 text-white"
        >
          <Truck class="h-4 w-4" />
        </span>
        <div>
          <p class="text-sm font-extrabold text-slate-900">
            KirimCepat Express
          </p>
          <p class="text-[11px] text-slate-500">
            Pelacakan Paket Belanja Pelanggan
          </p>
        </div>
      </div>

      <!-- Pilihan Pesanan -->
      <div
        class="inline-flex gap-1 rounded-lg border border-slate-200 bg-slate-50 p-1"
      >
        <button
          v-for="ord in ORDERS"
          :key="ord.id"
          type="button"
          class="rounded-md px-2.5 py-1 text-[11px] font-bold transition-colors"
          :class="[
            selectedOrderId === ord.id
              ? 'bg-indigo-600 text-white'
              : 'text-slate-600 hover:bg-white',
            { 'pointer-events-none': isFlagMode },
          ]"
          @click.stop="handleSelectOrder(ord.id)"
        >
          {{ ord.id }}
        </button>
      </div>
    </div>

    <div class="space-y-3.5 p-5">
      <!-- Decoy 1: Daftar Barang Pesanan -->
      <div
        class="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 transition-shadow"
        :class="flagRingClass('order-items-card')"
        @click="
          isFlagMode &&
          handleFlagClick('order-items-card', 'Daftar Barang Pesanan', $event)
        "
      >
        <div class="flex items-center gap-2.5">
          <ShoppingBag class="h-4 w-4 text-indigo-500" />
          <div>
            <p class="text-xs font-bold text-slate-800">
              {{ activeOrder.item }}
            </p>
            <p class="text-[11px] text-slate-500">
              Nomor Pesanan: {{ activeOrder.id }}
            </p>
          </div>
        </div>
        <span class="text-xs font-extrabold text-slate-900 tabular-nums">{{
          activeOrder.price
        }}</span>
      </div>

      <!-- TARGET CACAT UTAMA (#02): Status Pengiriman pakai kode database/Unix bukan bahasa manusia -->
      <div
        class="rounded-xl border border-slate-200 bg-white transition-shadow"
        :class="flagRingClass('order-status-jargon-panel')"
        @click="
          isFlagMode &&
          handleFlagClick(
            'order-status-jargon-panel',
            'Panel Status Pengiriman Paket',
            $event,
          )
        "
      >
        <div
          class="flex items-center justify-between border-b border-slate-100 px-4 py-2.5"
        >
          <div class="flex items-center gap-1.5">
            <Package class="h-3.5 w-3.5 text-indigo-600" />
            <div>
              <p class="text-xs font-bold text-slate-800">
                Status Pengiriman Terkini
              </p>
              <p
                v-if="lastSyncedTime && !isFlagMode"
                class="text-[10px] text-slate-400"
              >
                Disinkronkan pukul {{ lastSyncedTime }}
              </p>
            </div>
          </div>
          <button
            type="button"
            :disabled="isRefreshing && !isFlagMode"
            class="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:bg-indigo-50 disabled:opacity-70"
            :class="{ 'pointer-events-none': isFlagMode }"
            @click.stop="handleRefreshStatus($event)"
          >
            <RefreshCw
              class="h-3 w-3"
              :class="{ 'animate-spin': isRefreshing && !isFlagMode }"
            />
            <span>{{
              isRefreshing && !isFlagMode ? "Memperbarui..." : "Perbarui Status"
            }}</span>
          </button>
        </div>

        <div
          class="divide-y divide-slate-100 font-mono text-[11px] transition-opacity duration-200"
          :class="{ 'opacity-45': isRefreshing && !isFlagMode }"
        >
          <div class="flex items-center justify-between px-4 py-2.5">
            <span class="text-slate-500">STATE_ENUM</span>
            <span class="font-bold text-indigo-700">{{
              activeOrder.sysCode
            }}</span>
          </div>
          <div class="flex items-center justify-between px-4 py-2.5">
            <span class="text-slate-500">DELIVERY_FLAG</span>
            <span class="font-semibold text-slate-800">{{
              activeOrder.boolFlag
            }}</span>
          </div>
          <div class="flex items-center justify-between px-4 py-2.5">
            <span class="text-slate-500">ETA_UNIX_EPOCH</span>
            <span class="font-semibold text-slate-800">{{
              activeOrder.etaEpoch
            }}</span>
          </div>
          <div class="flex items-center justify-between px-4 py-2.5">
            <span class="text-slate-500">SYS_REF_TRACE</span>
            <span class="text-slate-600">{{ activeOrder.dbRef }}</span>
          </div>
        </div>
      </div>

      <!-- Decoy 2 & 3: Alamat Pengiriman & Tombol Hubungi Kurir -->
      <div class="grid gap-3 sm:grid-cols-12">
        <div
          class="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-white px-4 py-3 transition-shadow sm:col-span-7"
          :class="flagRingClass('shipping-address-card')"
          @click="handleAddressClick($event)"
        >
          <MapPin class="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
          <div>
            <p class="text-xs font-bold text-slate-800">Alamat Pengiriman</p>
            <p class="mt-0.5 text-[11px] leading-snug text-slate-500">
              Jl. Ganesha No. 10, Coblong, Kota Bandung 40132
            </p>
          </div>
        </div>

        <button
          type="button"
          class="flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-xs font-bold text-white transition-colors hover:bg-indigo-700 sm:col-span-5"
          :class="flagRingClass('courier-contact-btn')"
          @click="handleContactCourier($event)"
        >
          <Phone class="h-3.5 w-3.5" />
          <span>Hubungi Kurir</span>
        </button>
      </div>

      <div
        v-if="showCourierInfo && !isFlagMode"
        class="rounded-xl border border-indigo-200 bg-indigo-50/70 px-4 py-3 text-xs text-slate-700 flex items-center justify-between"
      >
        <span
          ><strong>Kurir Lapangan:</strong> Budi Santoso · +62
          812-xxxx-4410</span
        >
        <span
          class="rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-indigo-700"
          >Aktif Bertugas</span
        >
      </div>
    </div>
  </SimBrowserChrome>
</template>
