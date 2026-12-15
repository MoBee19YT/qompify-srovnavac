import type { Product } from '../types'
import * as d from './products'

export type Category = 'Grafické karty' | 'Procesory' | 'Základní desky' | 'Paměti RAM' | 'Úložiště' | 'Zdroje' | 'Chladiče' | 'Skříně' | 'Monitory' | 'Notebooky' | 'Mobily'

export const CATEGORIES: Category[] = ['Grafické karty', 'Procesory', 'Základní desky', 'Paměti RAM', 'Úložiště', 'Zdroje', 'Chladiče', 'Skříně', 'Monitory', 'Notebooky', 'Mobily']
export const catHref = (c: string) => `#/kategorie/${slugify(c)}`

const catByImg = new Map<string, Category>([
  [d.gpu, 'Grafické karty'], [d.cpu, 'Procesory'], [d.motherboard, 'Základní desky'], [d.ram, 'Paměti RAM'], [d.ssd, 'Úložiště'],
  [d.psu, 'Zdroje'], [d.cooler, 'Chladiče'], [d.pcCase, 'Skříně'], [d.monitor, 'Monitory'], [d.laptop, 'Notebooky'],
])

for (const [orig, alt] of d.altImages) { const cat = catByImg.get(orig); if (cat) catByImg.set(alt, cat) }

export const slugify = (n: string) => n.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
export const parsePrice = (s: string) => parseInt(s.replace(/\D/g, ''), 10)
export const fmt = (n: number) => Math.round(n).toLocaleString('cs-CZ').replace(/ /g, ' ') + ' Kč'

export type Item = Product & { slug: string; category: Category; priceNum: number; shopCount: number; brand: string }

const lists = Object.values(d).filter((v): v is Product[] => Array.isArray(v) && v.length > 0 && typeof (v[0] as Product).name === 'string' && 'price' in v[0]).filter((v) => 'shops' in v[0])
const map = new Map<string, Item>()
for (const p of lists.flat()) {
  const slug = slugify(p.name)
  const prev = map.get(slug)
  const n = parseInt(p.shops.replace(/\D/g, ''), 10) || 3
  const item: Item = { ...p, slug, category: catByImg.get(p.img) ?? 'Grafické karty', priceNum: parsePrice(p.price), shopCount: n, brand: p.name.split(' ')[0] }
  if (!prev || item.priceNum < prev.priceNum) map.set(slug, { ...item, oldPrice: prev?.oldPrice ?? item.oldPrice, discount: prev?.discount ?? item.discount })
}
export const catalog = [...map.values()]
export const bySlug = (s: string) => map.get(s)

// deterministic pseudo-random so a product always shows the same demo data
export function rng(seed: string) {
  let h = 2166136261
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619)
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); h ^= h >>> 16
    return (h >>> 0) / 4294967296
  }
}

const SHOPS = ['Alza.cz', 'CZC.cz', 'Datart', 'Mironet', 'TSBohemia', 'Okay', 'Mall.cz', 'Smarty.cz', 'Electro World', 'Notebook.cz', 'PCprofi', 'Kasa.cz']

export type Offer = { shop: string; price: number; stock: 'Skladem' | 'Do 3 dnů' | 'Na objednávku'; ship: number; delivery: string; rating: number; reviews: number }

export function offersFor(p: Item): Offer[] {
  const r = rng(p.slug)
  const shops = [...SHOPS].sort(() => r() - 0.5).slice(0, Math.max(2, Math.min(p.shopCount, SHOPS.length)))
  const out = shops.map((shop, i): Offer => {
    const s = r()
    return {
      shop,
      price: i === 0 ? p.priceNum : Math.round((p.priceNum * (1.005 + r() * 0.13)) / 10) * 10,
      stock: s < 0.6 ? 'Skladem' : s < 0.88 ? 'Do 3 dnů' : 'Na objednávku',
      ship: r() < 0.45 ? 0 : [59, 79, 99, 119][Math.floor(r() * 4)],
      delivery: ['zítra', 'do 2 dnů', 'do 3 dnů', 'do 5 dnů'][Math.floor(r() * 4)],
      rating: Math.round((4.1 + r() * 0.8) * 10) / 10,
      reviews: Math.floor(800 + r() * 24000),
    }
  })
  return out
}

export function historyFor(p: Item, days: number) {
  const r = rng(p.slug + 'h')
  const pts: number[] = []
  let v = p.priceNum * (1.05 + r() * 0.12)
  for (let i = 0; i < days; i++) {
    v += (p.priceNum - v) * 0.03 + (r() - 0.5) * p.priceNum * 0.025
    pts.push(Math.round(v))
  }
  pts[days - 1] = p.priceNum
  return pts
}

const SPECS: Record<Category, [string, string][]> = {
  'Grafické karty': [['Paměť', '12 GB'], ['Typ paměti', 'GDDR7'], ['Sběrnice', 'PCIe 5.0 x16'], ['Napájení', '1× 16-pin'], ['Doporučený zdroj', '650 W'], ['Výstupy', '3× DisplayPort, 1× HDMI']],
  'Procesory': [['Patice', 'AM5 / LGA1700'], ['Počet jader', '8'], ['Počet vláken', '16'], ['Základní takt', '3,8 GHz'], ['Boost takt', '5,5 GHz'], ['TDP', '65 W']],
  'Základní desky': [['Patice', 'AM5 / LGA1700'], ['Formát', 'ATX'], ['Typ paměti', 'DDR5'], ['Sloty M.2', '3'], ['Čipset', 'B-série'], ['Wi-Fi', 'ano']],
  'Paměti RAM': [['Typ', 'DDR5'], ['Takt', '6000 MHz'], ['Latence', 'CL30'], ['Počet modulů', '2'], ['Napětí', '1,35 V'], ['Podsvícení', 'RGB']],
  'Úložiště': [['Rozhraní', 'PCIe 4.0 NVMe'], ['Formát', 'M.2 2280'], ['Čtení', '7 300 MB/s'], ['Zápis', '6 600 MB/s'], ['Typ NAND', 'TLC'], ['Záruka', '5 let']],
  'Zdroje': [['Výkon', '850 W'], ['Certifikace', '80 PLUS Gold'], ['Modularita', 'plně modulární'], ['Formát', 'ATX 3.1'], ['Ventilátor', '135 mm'], ['Záruka', '10 let']],
  'Chladiče': [['Typ', 'věžový'], ['Patice', 'AM5 / LGA1700'], ['Ventilátor', '140 mm'], ['Hlučnost', '24 dB'], ['Výška', '165 mm'], ['TDP', 'až 220 W']],
  'Skříně': [['Formát', 'Mid Tower'], ['Základní desky', 'ATX, mATX, ITX'], ['Max. délka GPU', '355 mm'], ['Ventilátory', '2× 140 mm'], ['Přední panel', 'USB-C, 2× USB-A'], ['Boční panel', 'sklo']],
  'Monitory': [['Úhlopříčka', '27"'], ['Rozlišení', '2560 × 1440'], ['Panel', 'IPS'], ['Obnovovací frekvence', '165 Hz'], ['Odezva', '1 ms'], ['Konektory', 'HDMI, DisplayPort']],
  'Mobily': [['Displej', '6,7" OLED'], ['Paměť', '256 GB'], ['RAM', '12 GB'], ['Baterie', '5 000 mAh'], ['Fotoaparát', '50 Mpx'], ['5G', 'ano']],
  'Notebooky': [['Displej', '16" 2560 × 1600'], ['Procesor', 'Ryzen 7 / Core i7'], ['Paměť', '32 GB'], ['Disk', '1 TB SSD'], ['Grafika', 'RTX 5060'], ['Hmotnost', '2,4 kg']],
}
export const specsFor = (p: Item): [string, string][] => [['Značka', p.brand], ['Kategorie', p.category], ...SPECS[p.category]]
export const descFor = (p: Item) =>
  `${p.name} patří do kategorie ${p.category.toLowerCase()}. Porovnáváme ho napříč ${p.shopCount} českými obchody, takže hned vidíš nejnižší cenu, dostupnost i dopravu. Cena se aktualizuje několikrát denně; pokud chceš koupit výhodně, nastav si hlídač ceny a upozorníme tě, jakmile klesne.`
