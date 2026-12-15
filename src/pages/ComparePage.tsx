import { useMemo, useState } from 'react'
import { CATEGORIES, bySlug, catalog, fmt, offersFor, specsFor, type Item } from '../data/catalog'
import { compareStore, setSlot } from '../lib/store'

function Picker({ onPick, onClose, taken }: { onPick: (s: string) => void; onClose: () => void; taken: string }) {
  const [q, setQ] = useState('')
  const [cat, setCat] = useState('')
  const list = useMemo(() => catalog.filter((p) => (!cat || p.category === cat) && p.name.toLowerCase().includes(q.toLowerCase())), [q, cat])
  return (
    <div className="modal" role="dialog" aria-modal="true" aria-label="Vyber produkt" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <header className="blk-h"><h2>Vyber produkt</h2><button className="btn" onClick={onClose}>Zavřít</button></header>
        <div className="filters">
          <input autoFocus className="pick-q" type="search" placeholder="Hledat produkt…" value={q} onChange={(e) => setQ(e.target.value)} />
          <select value={cat} onChange={(e) => setCat(e.target.value)} aria-label="Kategorie"><option value="">Všechny kategorie</option>{CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select>
        </div>
        <div className="pick-grid">
          {list.map((p) => (
            <button key={p.slug} className="pick" disabled={p.slug === taken} onClick={() => onPick(p.slug)}>
              <span className="pick-img"><img src={p.img} alt="" /></span>
              <strong>{p.name}</strong><span className="muted">{p.category}</span><span>od {fmt(p.priceNum)}</span>
            </button>
          ))}
          {!list.length && <p className="muted">Nic jsme nenašli.</p>}
        </div>
      </div>
    </div>
  )
}

function Slot({ item, onOpen, onClear }: { item?: Item; onOpen: () => void; onClear: () => void }) {
  if (!item) return <button className="bubble bubble--empty" onClick={onOpen} aria-label="Přidat produkt"><span className="bubble-plus">+</span><strong>Přidat produkt</strong></button>
  return (
    <div className="bubble">
      <img src={item.img} alt="" />
      <a href={`#/produkt/${item.slug}`}><strong>{item.name}</strong></a>
      <span className="muted">{item.category}</span>
      <span className="bubble-price">od {fmt(item.priceNum)}</span>
      <div className="pp-actions"><button className="btn" onClick={onOpen}>Změnit</button><button className="btn" onClick={onClear}>Odebrat</button></div>
    </div>
  )
}

export default function ComparePage() {
  const slots = compareStore.use()
  const [open, setOpen] = useState<number | null>(null)
  const a = bySlug(slots[0]), b = bySlug(slots[1])
  const rows = a && b ? [...new Set([...specsFor(a), ...specsFor(b)].map(([k]) => k))] : []
  const val = (i: Item, k: string) => specsFor(i).find(([kk]) => kk === k)?.[1] ?? '–'

  return (
    <main className="page"><h1>Porovnání produktů</h1>
      <div className="duel">
        <Slot item={a} onOpen={() => setOpen(0)} onClear={() => setSlot(0, '')} />
        <span className="duel-mid" aria-hidden="true">{a && b ? 'vs' : '+'}</span>
        <Slot item={b} onOpen={() => setOpen(1)} onClear={() => setSlot(1, '')} />
      </div>
      {a && b ? (
        <div className="cmp" style={{ gridTemplateColumns: '200px repeat(2, minmax(0, 1fr))' }}>
          {([['Nejlevnější cena', (i: Item) => fmt(i.priceNum)], ['Počet obchodů', (i: Item) => String(offersFor(i).length)]] as const).map(([k, f]) => [
            <div key={k} className="cmp-k">{k}</div>, <div key={k + 'a'} className={'cmp-v' + (k === 'Nejlevnější cena' && a.priceNum <= b.priceNum ? ' best-cell' : '')}><strong>{f(a)}</strong></div>, <div key={k + 'b'} className={'cmp-v' + (k === 'Nejlevnější cena' && b.priceNum <= a.priceNum ? ' best-cell' : '')}><strong>{f(b)}</strong></div>,
          ])}
          {rows.map((k) => [<div key={k} className="cmp-k">{k}</div>, <div key={k + 'a'} className="cmp-v">{val(a, k)}</div>, <div key={k + 'b'} className="cmp-v">{val(b, k)}</div>])}
        </div>
      ) : <p className="muted">Klikni na plus a vyber dva produkty, které chceš porovnat.</p>}
      {open !== null && <Picker taken={slots[open === 0 ? 1 : 0]} onClose={() => setOpen(null)} onPick={(s) => { setSlot(open, s); setOpen(null) }} />}
    </main>
  )
}
