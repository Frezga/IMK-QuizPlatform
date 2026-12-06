import test from 'node:test'
import assert from 'node:assert/strict'
import { HEURISTICS_DATA, MISSIONS_DATA } from '../src/data/missionsData.js'

test('Setiap prinsip punya contoh yang berbeda dari soal Arena', () => {
  const scenarios = [/pesan/i, /suhu|derajat|°C/i, /lagu|antrean/i, /episode|podcast|penanda/i, /kursi/i, /buku/i, /surat|email|surel/i, /peron/i, /voucher|voucer/i, /teks|terjemahan/i]
  assert.equal(HEURISTICS_DATA.length, scenarios.length)
  HEURISTICS_DATA.forEach((item, index) => {
    assert.equal(item.number, String(index + 1).padStart(2, '0'))
    assert.ok(MISSIONS_DATA.some(m => m.missionCode === item.missionCode && m.heuristicNumber === item.number))
    assert.ok(item.uiIndicators.length >= 2 && item.uiIndicators.length <= 4)
    assert.ok(item.uiIndicators.every(s => s.endsWith('?')))
    assert.match(item.badExample + ' ' + item.goodExample, scenarios[index])
    assert.ok(item.shortSummary.length <= 70)
  })
})

test('Setiap kartu dan modal berbagi warna, ikon, dan bayangan prinsip', async () => {
  const { getCardTheme } = await import('../src/data/heuristicThemes.js')
  const colors = ['#32B5F6','#FFC83D','#FF7BC3','#20D49B','#8B6BFF','#FF9D6E','#76CE37','#FF6B6B','#38BDF8','#FBBF24']
  HEURISTICS_DATA.forEach(({number}, index) => {
    const theme = getCardTheme(number)
    assert.equal(theme.accent, colors[index])
    assert.ok(theme.icon)
    assert.ok(theme.bar.includes(theme.accent))
    assert.ok(theme.shadow.includes('4px_4px_0_' + theme.accent))
  })
})
