import type { Article, Product } from '../types'
import gpu from '../assets/gpu.webp'
import cpu from '../assets/cpu.webp'
import ram from '../assets/ram.webp'
import ssd from '../assets/ssd.webp'
import motherboard from '../assets/motherboard.webp'
import psu from '../assets/psu.webp'
import cooler from '../assets/cooler.webp'
import pcCase from '../assets/case.webp'
import monitor from '../assets/monitor.webp'
import laptop from '../assets/laptop.webp'
import logo from '../assets/logo.png'

import gpu2 from '../assets/cat/gpu.webp'
import cpu2 from '../assets/cat/cpu.jpg'
import ram2 from '../assets/cat/ram.jpg'
import ssd2 from '../assets/cat/ssd.webp'
import motherboard2 from '../assets/cat/motherboard.jpg'
import psu2 from '../assets/cat/psu.jpg'
import cooler2 from '../assets/cat/fan.webp'
import case2 from '../assets/cat/case.jpg'
import monitor2 from '../assets/cat/monitor.jpg'
import laptop2 from '../assets/cat/laptop.png'

// second set of placeholder photos: [original, alternative]
export const altImages: [string, string][] = [[gpu, gpu2], [cpu, cpu2], [ram, ram2], [ssd, ssd2], [motherboard, motherboard2], [psu, psu2], [cooler, cooler2], [pcCase, case2], [monitor, monitor2], [laptop, laptop2]]

export { gpu, cpu, ram, ssd, motherboard, psu, cooler, pcCase, monitor, laptop, logo }

export const drops: Product[] = [
  { name: "G.Skill Trident Z5 RGB 64 GB", img: ram, price: "5 490 Kč", shops: "v 5 obchodech", oldPrice: "6 490 Kč", discount: "−15 %" },
  { name: "AMD Radeon RX 7600", img: gpu, price: "6 490 Kč", shops: "ve 4 obchodech", oldPrice: "7 290 Kč", discount: "−11 %" },
  { name: "be quiet! Pure Power 12 1000W", img: psu, price: "4 290 Kč", shops: "v 9 obchodech", oldPrice: "4 990 Kč", discount: "−14 %" },
  { name: "Intel Core i5-14400F", img: cpu, price: "4 490 Kč", shops: "v 6 obchodech", oldPrice: "5 190 Kč", discount: "−13 %" },
  { name: "Dell S2722DGM", img: monitor, price: "5 490 Kč", shops: "v 7 obchodech", oldPrice: "6 290 Kč", discount: "−13 %" },
  { name: "ASUS TUF Gaming B760-Plus WiFi", img: motherboard, price: "4 190 Kč", shops: "v 5 obchodech", oldPrice: "4 690 Kč", discount: "−11 %" },
  { name: "Lenovo Legion 5 Gen 10", img: laptop, price: "34 990 Kč", shops: "ve 4 obchodech", oldPrice: "38 990 Kč", discount: "−10 %" },
  { name: "Fractal Design North", img: pcCase, price: "3 690 Kč", shops: "ve 3 obchodech", oldPrice: "4 190 Kč", discount: "−12 %" },
]

export const news: Product[] = [
  { name: "NVIDIA GeForce RTX 5080", img: gpu, price: "32 990 Kč", shops: "v 9 obchodech", badge: "Novinka" },
  { name: "AMD Ryzen 7 9700X", img: cpu, price: "8 290 Kč", shops: "v 6 obchodech", badge: "Novinka" },
  { name: "WD Black SN850X 2 TB", img: ssd, price: "3 990 Kč", shops: "ve 4 obchodech" },
  { name: "Gigabyte B650 AORUS Elite AX ICE", img: motherboard, price: "5 490 Kč", shops: "v 8 obchodech", badge: "Novinka" },
  { name: "Lenovo Legion 5 Gen 10", img: laptop, price: "34 990 Kč", shops: "ve 4 obchodech", badge: "Novinka" },
  { name: "G.Skill Trident Z5 RGB 64 GB", img: ram, price: "5 490 Kč", shops: "v 5 obchodech" },
  { name: "AMD Radeon RX 9070 XT", img: gpu, price: "18 990 Kč", shops: "v 8 obchodech", badge: "Novinka" },
  { name: "Fractal Design North", img: pcCase, price: "3 690 Kč", shops: "ve 3 obchodech" },
]

export const quiet: Product[] = [
  { name: "be quiet! Dark Rock 5", img: cooler, price: "1 990 Kč", shops: "ve 3 obchodech", badge: "Tichý" },
  { name: "Fractal Design North", img: pcCase, price: "3 690 Kč", shops: "ve 3 obchodech" },
  { name: "Corsair RM850x White", img: psu, price: "3 790 Kč", shops: "ve 3 obchodech" },
  { name: "Samsung 990 EVO Plus 1 TB", img: ssd, price: "2 190 Kč", shops: "v 8 obchodech" },
  { name: "Corsair Vengeance RGB 32 GB White", img: ram, price: "3 090 Kč", shops: "v 6 obchodech" },
  { name: "MSI B650 Gaming Plus WiFi", img: motherboard, price: "4 290 Kč", shops: "v 7 obchodech" },
  { name: "Seasonic Focus GX-650", img: psu, price: "2 690 Kč", shops: "v 9 obchodech" },
  { name: "Arctic Freezer 36", img: cooler, price: "790 Kč", shops: "v 9 obchodech" },
]

export const creators: Product[] = [
  { name: "AMD Ryzen 7 9700X", img: cpu, price: "8 290 Kč", shops: "v 6 obchodech" },
  { name: "Dell S2722DGM", img: monitor, price: "5 490 Kč", shops: "v 7 obchodech", badge: "Tip" },
  { name: "G.Skill Trident Z5 RGB 64 GB", img: ram, price: "5 490 Kč", shops: "v 5 obchodech" },
  { name: "WD Black SN850X 2 TB", img: ssd, price: "3 990 Kč", shops: "ve 4 obchodech" },
  { name: "AMD Radeon RX 9070 XT", img: gpu, price: "18 990 Kč", shops: "v 8 obchodech" },
  { name: "ASUS Vivobook S 16", img: laptop, price: "21 990 Kč", shops: "v 6 obchodech" },
  { name: "NVIDIA GeForce RTX 5080", img: gpu, price: "32 990 Kč", shops: "v 9 obchodech" },
  { name: "Samsung 990 EVO Plus 1 TB", img: ssd, price: "2 190 Kč", shops: "v 8 obchodech" },
]

export const build: Product[] = [
  { name: "NVIDIA GeForce RTX 5060 Ti", img: gpu, price: "11 990 Kč", shops: "ve 4 obchodech", badge: "Tip" },
  { name: "AMD Ryzen 5 7600", img: cpu, price: "4 990 Kč", shops: "ve 4 obchodech" },
  { name: "MSI B650 Gaming Plus WiFi", img: motherboard, price: "4 290 Kč", shops: "v 7 obchodech" },
  { name: "Corsair Vengeance RGB 32 GB White", img: ram, price: "3 090 Kč", shops: "v 6 obchodech" },
  { name: "Corsair 4000D Airflow", img: pcCase, price: "2 490 Kč", shops: "v 7 obchodech", oldPrice: "2 790 Kč", discount: "−11 %" },
  { name: "Arctic Freezer 36", img: cooler, price: "790 Kč", shops: "v 9 obchodech" },
  { name: "Corsair RM850e", img: psu, price: "3 290 Kč", shops: "v 6 obchodech" },
  { name: "Samsung 990 EVO Plus 1 TB", img: ssd, price: "2 190 Kč", shops: "v 8 obchodech" },
]

export const upgrade: Product[] = [
  { name: "Kingston NV3 1 TB", img: ssd, price: "1 490 Kč", shops: "v 7 obchodech", oldPrice: "1 690 Kč", discount: "−12 %" },
  { name: "Corsair Vengeance 16 GB", img: ram, price: "1 390 Kč", shops: "ve 3 obchodech" },
  { name: "AOC 24G4X", img: monitor, price: "3 290 Kč", shops: "v 6 obchodech", badge: "Trend" },
  { name: "Seasonic Focus GX-650", img: psu, price: "2 690 Kč", shops: "v 9 obchodech" },
  { name: "Gigabyte B760M DS3H", img: motherboard, price: "2 690 Kč", shops: "ve 4 obchodech" },
  { name: "WD Black SN850X 2 TB", img: ssd, price: "3 990 Kč", shops: "ve 4 obchodech" },
  { name: "Arctic Freezer 36", img: cooler, price: "790 Kč", shops: "v 9 obchodech" },
  { name: "Kingston FURY Beast RGB 32 GB", img: ram, price: "2 890 Kč", shops: "ve 4 obchodech" },
]

export const rams: Product[] = [
  { name: "Corsair Vengeance 16 GB", img: ram, price: "1 390 Kč", shops: "ve 3 obchodech" },
  { name: "Kingston FURY Beast RGB 32 GB", img: ram, price: "2 890 Kč", shops: "ve 4 obchodech" },
  { name: "Corsair Vengeance RGB 32 GB White", img: ram, price: "3 090 Kč", shops: "v 6 obchodech" },
  { name: "Kingston NV3 1 TB", img: ssd, price: "1 490 Kč", shops: "v 7 obchodech" },
  { name: "Samsung 990 EVO Plus 1 TB", img: ssd, price: "2 190 Kč", shops: "v 8 obchodech" },
  { name: "WD Black SN850X 2 TB", img: ssd, price: "3 990 Kč", shops: "ve 4 obchodech" },
]

export const boards: Product[] = [
  { name: "Gigabyte B760M DS3H", img: motherboard, price: "2 690 Kč", shops: "ve 4 obchodech" },
  { name: "ASUS TUF Gaming B760-Plus WiFi", img: motherboard, price: "4 190 Kč", shops: "v 5 obchodech" },
  { name: "MSI B650 Gaming Plus WiFi", img: motherboard, price: "4 290 Kč", shops: "v 7 obchodech" },
  { name: "Seasonic Focus GX-650", img: psu, price: "2 690 Kč", shops: "v 9 obchodech" },
  { name: "Corsair RM850e", img: psu, price: "3 290 Kč", shops: "v 6 obchodech" },
  { name: "Corsair RM850x White", img: psu, price: "3 790 Kč", shops: "ve 3 obchodech" },
]

export const popular: Product[] = [
  { name: "NVIDIA GeForce RTX 5070", img: gpu, price: "15 990 Kč", shops: "v 8 obchodech", badge: "Populární", oldPrice: "18 490 Kč", discount: "−14 %" },
  { name: "AMD Ryzen 7 7800X3D", img: cpu, price: "9 990 Kč", shops: "v 5 obchodech", badge: "Populární" },
  { name: "Samsung 990 EVO Plus 1 TB", img: ssd, price: "2 190 Kč", shops: "v 8 obchodech", oldPrice: "2 690 Kč", discount: "−19 %" },
  { name: "Kingston FURY Beast RGB 32 GB", img: ram, price: "2 890 Kč", shops: "ve 4 obchodech", badge: "Trend" },
  { name: "Corsair RM850x White", img: psu, price: "3 790 Kč", shops: "ve 3 obchodech" },
  { name: "MSI B650 Gaming Plus WiFi", img: motherboard, price: "4 290 Kč", shops: "v 7 obchodech" },
  { name: "Dell S2722DGM", img: monitor, price: "5 490 Kč", shops: "v 7 obchodech" },
  { name: "Corsair 4000D Airflow", img: pcCase, price: "2 490 Kč", shops: "v 7 obchodech" },
]

export const gpus: Product[] = [
  { name: "NVIDIA GeForce RTX 4060", img: gpu, price: "7 490 Kč", shops: "v 6 obchodech" },
  { name: "AMD Radeon RX 7600", img: gpu, price: "6 490 Kč", shops: "ve 4 obchodech" },
  { name: "NVIDIA GeForce RTX 5060 Ti", img: gpu, price: "11 990 Kč", shops: "ve 4 obchodech" },
  { name: "NVIDIA GeForce RTX 5070", img: gpu, price: "15 990 Kč", shops: "v 8 obchodech" },
  { name: "AMD Radeon RX 9070 XT", img: gpu, price: "18 990 Kč", shops: "v 8 obchodech" },
  { name: "NVIDIA GeForce RTX 5080", img: gpu, price: "32 990 Kč", shops: "v 9 obchodech" },
]

export const cpus: Product[] = [
  { name: "AMD Ryzen 5 7600", img: cpu, price: "4 990 Kč", shops: "ve 4 obchodech" },
  { name: "Intel Core i5-14400F", img: cpu, price: "4 490 Kč", shops: "v 6 obchodech" },
  { name: "AMD Ryzen 7 9700X", img: cpu, price: "8 290 Kč", shops: "v 6 obchodech" },
  { name: "AMD Ryzen 7 7800X3D", img: cpu, price: "9 990 Kč", shops: "v 5 obchodech" },
  { name: "Arctic Liquid Freezer III 360 A-RGB", img: cooler, price: "2 590 Kč", shops: "v 8 obchodech" },
  { name: "Arctic Liquid Freezer III 360 A-RGB White", img: cooler, price: "2 790 Kč", shops: "v 7 obchodech" },
]

export const arts: Article[] = [
  { tag: "Grafické karty", title: "Kolik VRAM vlastně potřebuješ?", text: "8, 12 nebo 16 GB? Kdy ti paměť grafiky stačí a kdy se vyplatí připlatit.", img: gpu },
  { tag: "Nakupování", title: "Jak poznat, že je sleva opravdová", text: "Přeškrtnutá cena ještě neznamená, že ušetříš. Tři rychlé kroky, jak to ověřit.", img: ssd },
  { tag: "Sestavy", title: "Skládáš první herní PC? Začni tady", text: "V jakém pořadí vybírat díly, kolik dát za grafiku a na čem nešetřit.", img: pcCase },
]

// Mix both photo sets: each product (by name) keeps one stable image
{
  const alt = new Map(altImages)
  const hash = (s: string) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7)
  for (const list of [drops, news, quiet, creators, build, upgrade, rams, boards, popular, gpus, cpus]) {
    for (const item of list) if (hash(item.name) % 2 === 1) item.img = alt.get(item.img) ?? item.img
  }
}
