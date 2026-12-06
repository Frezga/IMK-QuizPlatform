<script>
const scenarios = {
  '01': {
    title: 'Pesan untuk Rani',
    task: 'Kirim “Aku sudah sampai” dan perhatikan kapan pesanmu muncul.',
    action: 'Kirim',
    results: {
      started: 'Pelanggaran belum berubah. Penerapan tepat menampilkan status pengiriman.',
      done: 'Pesan muncul di keduanya. Hanya penerapan tepat yang menandai pesan sebagai terkirim.',
    },
  },
  '02': { title: 'Suhu ruangan', task: 'Cari posisi pengatur suhu untuk 24 °C.' },
  '03': {
    title: 'Antrean lagu',
    task: 'Pindahkan lagu C ke awal antrean, lalu coba kembalikan urutannya.',
    action: 'Pindahkan C ke awal',
    results: {
      started: 'Keduanya berubah menjadi C, A, B. Coba Urungkan pada penerapan tepat.',
      done: 'Pelanggaran tetap C, A, B. Penerapan tepat kembali ke A, B, C.',
    },
  },
  '04': { title: 'Penanda podcast', task: 'Temukan tanda bahwa episode sudah tersimpan di kedua layar.' },
  '05': {
    title: 'Kursi bioskop',
    task: 'Kamu perlu dua kursi. Apa yang terjadi jika kursi pertama dipilih lagi?',
    action: 'Pilih A2 lagi',
    results: { started: 'Pelanggaran mencatat A2 dua kali. Penerapan tepat membatalkan pilihan A2.' },
  },
  '06': { title: 'Rak buku digital', task: 'Cari buku bersampul kuning bergambar matahari yang kamu baca kemarin.' },
  '07': { title: 'Kotak masuk', task: 'Tandai dua surat pertama sebagai sudah dibaca.' },
  '08': { title: 'Tiket kereta', task: 'Temukan jam keberangkatan dan nomor peron sebelum naik kereta.' },
  '09': {
    title: 'Voucher belanja',
    task: 'Gunakan kode yang sudah disalin, lalu coba perbaiki jika ditolak.',
    action: 'Gunakan voucher',
    results: {
      started: 'Kedua voucher ditolak. Penerapan tepat menunjukkan spasi yang perlu dihapus.',
      fixed: 'Spasi dihapus pada penerapan tepat. Kode siap dicoba lagi.',
      done: 'Pelanggaran masih gagal. Voucher berhasil diterapkan pada contoh perbaikan.',
    },
  },
  '10': { title: 'Terjemahan video', task: 'Cari cara untuk menampilkan teks dalam bahasa Indonesia.' },
}

export function isInteractive(number) {
  return Boolean(scenarios[number]?.action)
}
</script>

<script setup>
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import {
  ArrowLeft, Bookmark, Captions, Check, CheckCheck, CircleCheck, Mail, Music,
  Play, Search, Settings, Star, Sun, Waves, Orbit, Thermometer, TrainFront, TriangleAlert,
} from 'lucide-vue-next'

const props = defineProps({ heuristic: { type: Object, required: true } })
defineEmits(['back'])

const number = computed(() => props.heuristic.number)
const scenario = computed(() => scenarios[number.value])
const title = ref(null)
const step = ref('ready')
const started = computed(() => step.value !== 'ready')
let sendTimer

function reset() {
  clearTimeout(sendTimer)
  step.value = 'ready'
}

function start() {
  if (started.value) return
  step.value = 'started'
  if (number.value === '01') {
    sendTimer = setTimeout(() => { step.value = 'done' }, 1500)
  }
}

function focusTitle() {
  title.value?.focus({ preventScroll: true })
  title.value?.scrollIntoView({ block: 'nearest' })
}

watch(number, reset)
onBeforeUnmount(() => clearTimeout(sendTimer))
defineExpose({ reset, focusTitle })
</script>

<template>
  <div class="comparison space-y-4 text-hl-ink">
    <button class="demo-button" type="button" @click="$emit('back')">
      <ArrowLeft aria-hidden="true" :size="16" /> Kembali ke ringkasan
    </button>

    <div class="flex flex-wrap items-center justify-between gap-3">
      <div class="min-w-0 flex-1 basis-64">
        <h3 ref="title" tabindex="-1" class="text-lg font-extrabold">
          {{ scenario.title }}
          <span v-if="!scenario.action" class="ml-1 inline-block rounded-full bg-[#EAE6FD] px-2.5 py-1 align-middle text-xs font-bold">
            Ilustrasi
          </span>
        </h3>
        <p class="mt-1 text-sm leading-relaxed">{{ scenario.task }}</p>
      </div>
      <button v-if="scenario.action" type="button" class="demo-button primary" :aria-disabled="started" @click="start">
        <Play aria-hidden="true" :size="14" fill="currentColor" /> {{ scenario.action }}
      </button>
    </div>
    <p v-if="scenario.action" class="result text-sm font-semibold" aria-live="polite" aria-atomic="true">
      {{ scenario.results[step] }}
    </p>

    <div class="panels grid gap-4">
      <section v-for="good in [false, true]" :key="String(good)"
        class="flex min-w-0 flex-col overflow-hidden rounded-2xl border-2 border-hl-ink"
        :class="good ? 'bg-[#D1FAE5]' : 'bg-[#FFE4E6]'">
        <h4 class="flex items-center gap-2 border-b-2 border-hl-ink px-3 py-2 text-sm font-extrabold"
          :class="good ? 'bg-hl-mint' : 'bg-hl-coral'">
          <component :is="good ? CircleCheck : TriangleAlert" aria-hidden="true" :size="18" :stroke-width="2.5" />
          {{ good ? 'Penerapan tepat' : 'Pelanggaran' }}
        </h4>
        <div class="mini flex flex-1 flex-col gap-2 bg-white p-3 text-xs font-semibold tabular-nums">
          <template v-if="number === '01'">
            <div class="row"><span class="tile bg-[#DDF3FF]">R</span> Rani</div>
            <div class="bubble self-start bg-stone-100">Sudah di depan?</div>
            <div v-if="step === 'done' || (good && started)" class="self-end text-right">
              <div class="bubble bg-[#DDF3FF]">Aku sudah sampai</div>
              <span v-if="good" class="mt-1 inline-flex items-center gap-1">
                <CheckCheck v-if="step === 'done'" aria-hidden="true" :size="15" />
                {{ step === 'done' ? 'Terkirim' : 'Mengirim…' }}
              </span>
            </div>
            <div v-else class="mt-auto rounded-xl border border-stone-400 px-3 py-2 text-hl-muted">Aku sudah sampai</div>
          </template>

          <template v-else-if="number === '02'">
            <div class="row"><Thermometer aria-hidden="true" :size="17" /> Ruang tamu</div>
            <strong class="my-2 text-center text-3xl">{{ good ? '24 °C' : '50' }}</strong>
            <div class="relative mx-2 h-2 rounded-full border border-hl-ink bg-stone-100">
              <span class="absolute top-1/2 left-1/2 size-4 -translate-1/2 rounded-full border-2 border-hl-ink bg-hl-yellow" />
            </div>
            <div class="flex justify-between"><span>{{ good ? '16 °C' : '0' }}</span><span>{{ good ? '32 °C' : '100' }}</span></div>
          </template>

          <template v-else-if="number === '03'">
            <div v-for="(track, i) in started && !(good && step === 'done') ? 'CAB' : 'ABC'" :key="track" class="row">
              <span class="text-hl-muted">{{ i + 1 }}</span>
              <span class="tile" :class="{ A: 'bg-[#DDF3FF]', B: 'bg-[#FDE68A]', C: 'bg-[#EAE6FD]' }[track]">
                <Music aria-hidden="true" :size="14" />
              </span>
              Lagu {{ track }}
            </div>
            <button v-if="good && started" type="button" class="demo-button self-start"
              :aria-disabled="step === 'done'" @click="step = 'done'">
              {{ step === 'done' ? 'Urutan dipulihkan' : 'Urungkan' }}
            </button>
          </template>

          <template v-else-if="number === '04'">
            <div v-for="(screen, i) in ['Beranda', 'Halaman serial']" :key="screen" class="row rounded-lg bg-stone-100 p-2">
              <div class="flex-1"><p class="text-hl-muted">{{ screen }}</p>Episode 12</div>
              <component :is="good || !i ? Bookmark : Star" :aria-label="good || !i ? 'Penanda' : 'Bintang'" role="img" :size="20" fill="#FFD43B" />
            </div>
          </template>

          <template v-else-if="number === '05'">
            <div class="mx-3 rounded-t-xl border-t-2 border-hl-ink pt-1 text-center text-hl-muted">Layar</div>
            <div class="grid grid-cols-4 gap-1.5">
              <span v-for="seat in ['A1','A2','A3','A4','B1','B2','B3','B4']" :key="seat"
                class="rounded-t-lg border border-hl-ink py-1 text-center"
                :class="seat === 'A2' && !(good && started) ? 'bg-hl-yellow font-extrabold' : 'bg-stone-100'">
                {{ seat }}
              </span>
            </div>
            <p>{{ started ? (good ? '0' : '2') : '1' }} dari 2 kursi dipilih</p>
            <strong>Kursi {{ started ? (good ? '—' : 'A2, A2') : 'A2' }}</strong>
          </template>

          <template v-else-if="number === '06'">
            <div class="row rounded-lg border border-stone-400 p-2 text-hl-muted">
              <Search aria-hidden="true" :size="16" /> {{ good ? 'Cari buku' : 'Ketik judul lengkap' }}
            </div>
            <template v-if="good">
              <strong>Terakhir dibaca</strong>
              <div class="flex gap-2">
                <span v-for="(book, i) in ['Pagi', 'Laut', 'Orbit']" :key="book"
                  class="flex aspect-[3/4] w-1/3 max-w-16 flex-col items-center justify-evenly rounded-r-md border border-l-4 border-hl-ink p-1"
                  :class="['bg-hl-yellow', 'bg-[#DDF3FF]', 'bg-[#EAE6FD]'][i]">
                  <component :is="[Sun, Waves, Orbit][i]" :size="20" aria-hidden="true" />
                  <span class="sr-only">{{ ['Sampul kuning bergambar matahari', 'Sampul biru bergambar ombak', 'Sampul ungu bergambar orbit'][i] }}</span>
                  {{ book }}
                </span>
              </div>
            </template>
            <p v-else class="my-auto py-4 text-center text-hl-muted">Belum ada hasil pencarian</p>
          </template>

          <template v-else-if="number === '07'">
            <div class="row"><Mail aria-hidden="true" :size="16" /> Kotak masuk</div>
            <div v-for="(subject, i) in ['Undangan rapat', 'Jadwal kuliah', 'Info perpustakaan']" :key="subject" class="row">
              <span v-if="good" class="grid size-4 place-items-center rounded border border-hl-ink" :class="{ 'bg-hl-yellow': i < 2 }">
                <Check v-if="i < 2" aria-hidden="true" :size="13" />
              </span>
              <span v-else class="size-2 rounded-full bg-hl-ink" /> {{ subject }}
            </div>
            <span class="strip">{{ good ? 'Tandai dibaca (2)' : 'Buka surat untuk menandai' }}</span>
          </template>

          <template v-else-if="number === '08'">
            <div class="row border-b border-dashed border-stone-400 pb-2"><TrainFront aria-hidden="true" :size="17" /> Solo → Yogyakarta</div>
            <template v-if="good">
              <div class="my-auto flex flex-wrap justify-between gap-2">
                <div>Berangkat<strong class="block text-2xl">07.45</strong></div>
                <div>Peron<strong class="block text-2xl">3</strong></div>
              </div>
              <span class="strip">Rincian tiket ▾</span>
            </template>
            <template v-else>
              <div v-for="(value, name) in { Kode: 'TR892', Peron: '3', Dicetak: '6 Des', Berangkat: '07.45', Tarif: 'Rp25.000' }"
                :key="name" class="flex justify-between gap-1">
                <span>{{ name }}</span><span>{{ value }}</span>
              </div>
            </template>
          </template>

          <template v-else-if="number === '09'">
            <strong>Kode voucher</strong>
            <div class="rounded-lg border border-hl-ink p-2 font-mono text-sm font-bold">
              <template v-if="good && step === 'started'">HEMAT<mark class="bg-[#FFB5B5]">{{ ' ' }}</mark>10</template>
              <template v-else>{{ good && started ? 'HEMAT10' : 'HEMAT 10' }}</template>
            </div>
            <template v-if="started">
              <p v-if="!good">Voucher gagal</p>
              <template v-else>
                <p>{{ step === 'started' ? 'Ada spasi di antara HEMAT dan 10.' : 'Spasi sudah dihapus.' }}</p>
                <button type="button" class="demo-button self-start" :aria-disabled="step === 'done'"
                  @click="step = step === 'started' ? 'fixed' : 'done'">
                  <CircleCheck v-if="step === 'done'" aria-hidden="true" :size="16" />
                  {{ step === 'started' ? 'Hapus spasi' : step === 'fixed' ? 'Coba lagi' : 'Voucher diterapkan' }}
                </button>
              </template>
            </template>
          </template>

          <template v-else-if="number === '10'">
            <div class="rounded-lg bg-hl-ink p-2 text-white">
              <div class="grid h-12 place-items-center"><Play aria-hidden="true" :size="22" fill="currentColor" /></div>
              <div class="row"><span class="mr-auto">02.10 / 08.45</span><Captions aria-hidden="true" :size="16" /><Settings aria-hidden="true" :size="16" /></div>
            </div>
            <strong>Bantuan teks terjemahan</strong>
            <p>{{ good ? 'Buka Setelan → pilih Teks → pilih bahasa Indonesia.' : 'Teks terjemahan menampilkan dialog dalam bahasa lain.' }}</p>
          </template>
        </div>
        <p class="border-t border-hl-ink p-3 text-sm leading-relaxed">
          {{ good ? heuristic.goodExample : heuristic.badExample }}
        </p>
      </section>
    </div>
  </div>
</template>

<style scoped>
.comparison {
  container-type: inline-size;
  overflow-wrap: anywhere;
}

.result:empty {
  margin: 0;
}

@container (min-width: 36rem) {
  .panels {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .result {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
  }
}

.row {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.tile {
  display: grid;
  place-items: center;
  width: 1.75rem;
  height: 1.75rem;
  border: 1px solid;
  border-radius: 0.5rem;
}

.bubble, .strip {
  padding: 0.5rem 0.625rem;
  border-radius: 0.625rem;
}

.strip {
  background: #f5f5f4;
  text-align: center;
  font-weight: 800;
}

.demo-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.375rem;
  min-height: 44px;
  max-width: 100%;
  padding: 0.5rem 0.875rem;
  border: 2px solid var(--hl-ink);
  border-radius: 999px;
  background: white;
  color: var(--hl-ink);
  font-size: 0.8125rem;
  font-weight: 800;
  cursor: pointer;
}

.demo-button.primary {
  background: var(--color-hl-yellow);
  box-shadow: 2px 2px var(--hl-ink);
}

.demo-button[aria-disabled="true"] {
  background: #f5f5f4;
  color: var(--hl-muted);
  box-shadow: none;
  cursor: default;
}

@media (prefers-reduced-motion: no-preference) {
  .demo-button {
    transition: transform 160ms ease;
  }

  .demo-button:not([aria-disabled="true"]):hover {
    transform: translateY(-1px);
  }

  .demo-button:not([aria-disabled="true"]):active {
    transform: translateY(1px);
  }
}
</style>
