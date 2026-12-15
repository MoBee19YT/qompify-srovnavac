import { useMemo, useState } from 'react'
import { bySlug, catalog, descFor, fmt, historyFor, offersFor, specsFor } from '../data/catalog'
import ProductCard from '../components/ProductCard'
import { compareStore, toggleCompare } from '../lib/store'

const star = (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3 6.9 7.5.7-5.7 5 1.7 7.3L12 17.8 5.5 21.9l1.7-7.3-5.7-5 7.5-.7z" /></svg>
)

function Chart({ pts }: { pts: number[] }) {
  const [hover, setHover] = useState<number | null>(null)
  const W = 760, H = 220, P = 8
  const min = Math.min(...pts), max = Math.max(...pts), span = Math.max(1, max - min)
  const x = (i: number) => P + (i / (pts.length - 1)) * (W - P * 2)
  const y = (v: number) => H - P - ((v - min) / span) * (H - P * 2 - 10)
  const line = pts.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ')
  const i = hover ?? pts.length - 1
  return (
    <div className="chart">
      <div className="chart-read"><strong>{fmt(pts[i])}</strong><span>{hover === null ? 'dnes' : `před ${pts.length - 1 - hover} dny`}</span></div>
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" onMouseLeave={() => setHover(null)}
        onMouseMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); setHover(Math.max(0, Math.min(pts.length - 1, Math.round(((e.clientX - r.left) / r.width) * (pts.length - 1))))) }}>
        <path d={`${line} L${x(pts.length - 1)},${H} L${x(0)},${H} Z`} fill="rgba(81,115,245,.12)" />
        <path d={line} fill="none" stroke="#5173f5" strokeWidth="2.4" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
        <line x1={x(i)} x2={x(i)} y1="0" y2={H} stroke="#1b2766" strokeOpacity=".3" vectorEffect="non-scaling-stroke" />
        <circle cx={x(i)} cy={y(pts[i])} r="5" fill="#5173f5" stroke="#fff" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      </svg>
    </div>
  )
}

export default function ProductPage({ slug }: { slug: string }) {
  const p = bySlug(slug)
  const [onlyStock, setOnlyStock] = useState(false)
  const [sort, setSort] = useState<'price' | 'rating' | 'delivery'>('price')
  const [range, setRange] = useState(90)
  const compare = compareStore.use()
  const [tab, setTab] = useState<'nabidky' | 'popis' | 'specifikace' | 'historie' | 'podobne'>('nabidky')

  const offers = useMemo(() => (p ? offersFor(p) : []), [p])
  const shown = useMemo(() => {
    const l = offers.filter((o) => !onlyStock || o.stock === 'Skladem')
    const dv = (d: string) => (d === 'zítra' ? 1 : parseInt(d.replace(/\D/g, ''), 10))
    return [...l].sort((a, b) => sort === 'price' ? a.price + a.ship - (b.price + b.ship) : sort === 'rating' ? b.rating - a.rating : dv(a.delivery) - dv(b.delivery))
  }, [offers, onlyStock, sort])
  const hist = useMemo(() => (p ? historyFor(p, range) : []), [p, range])

  if (!p) return <main className="page"><h1>Produkt nenalezen</h1><a className="lnk" href="#/">Zpět na úvod</a></main>

  const best = Math.min(...offers.map((o) => o.price))
  const avgRating = Math.round((offers.reduce((s, o) => s + o.rating, 0) / offers.length) * 10) / 10
  const inCompare = compare.includes(p.slug)
  const similar = catalog.filter((c) => c.category === p.category && c.slug !== p.slug).slice(0, 6)
  const avg = Math.round(hist.reduce((s, v) => s + v, 0) / hist.length)

  return (
    <main className="page">
      <nav className="crumbs" aria-label="Drobečková navigace"><a href="#/">Domů</a><span>/</span><a href="#/">{p.category}</a><span>/</span><span>{p.name}</span></nav>

      <section className="pp-top">
        <div className="pp-img"><img src={p.img} alt={p.name} />{p.badge && <span className="pbadge pbadge--left">{p.badge}</span>}{p.discount && <span className="pbadge pbadge--right">{p.discount}</span>}</div>
        <div className="pp-info">
          <span className="atag">{p.category}</span>
          <h1>{p.name}</h1>
          <div className="pp-rate"><span className="stars">{star}{star}{star}{star}{star}</span><strong>{avgRating}</strong><span className="muted">· hodnocení obchodů · {offers.length} nabídek</span></div>
          <div className="pp-price">
            <span className="muted">nejnižší cena</span>
            <strong>{fmt(best)}</strong>
            {p.oldPrice && <s className="pold">{p.oldPrice}</s>}
          </div>
          <div className="pp-actions">
            <button className="btn btn--solid" onClick={() => setTab('nabidky')}>Zobrazit {offers.length} nabídek</button>
            <button className={'btn' + (inCompare ? ' btn--on' : '')} onClick={() => toggleCompare(p.slug)}>{inCompare ? '✓ V porovnání' : 'Porovnat'}</button>
          </div>
          <ul className="pp-points"><li>Porovnáno v {offers.length} českých e-shopech</li><li>Ceny aktualizujeme několikrát denně</li><li>Kupuješ přímo v obchodě, my nic neprodáváme</li></ul>
        </div>
      </section>

      <div className="tabs" role="tablist" aria-label="Sekce produktu">
        {([['nabidky', `Obchody (${offers.length})`], ['popis', 'Popis'], ['specifikace', 'Specifikace'], ['historie', 'Historie cen'], ['podobne', 'Podobné produkty']] as const).map(([id, l]) => (
          <button key={id} role="tab" aria-selected={tab === id} className={tab === id ? 'on' : ''} onClick={() => setTab(id)}>{l}</button>
        ))}
      </div>

      {tab === 'nabidky' && <section id="nabidky" className="blk">
        <header className="blk-h"><h2>Obchody, kde koupíš {p.name}</h2>
          <div className="filters">
            <label className="chk"><input type="checkbox" checked={onlyStock} onChange={(e) => setOnlyStock(e.target.checked)} />Jen skladem</label>
            <select value={sort} onChange={(e) => setSort(e.target.value as typeof sort)} aria-label="Řazení">
              <option value="price">Nejlevnější (s dopravou)</option><option value="rating">Nejlépe hodnocené</option><option value="delivery">Nejrychlejší doručení</option>
            </select>
          </div>
        </header>
        <div className="offers">
          {shown.map((o) => (
            <div key={o.shop} className="offer">
              <div className="shop"><span className="shop-logo">{o.shop[0]}</span><div><strong>{o.shop}</strong><span className="muted rate">{star}{o.rating} · {o.reviews.toLocaleString('cs-CZ')} hodnocení</span></div></div>
              <div className="o-meta"><span className={'stock' + (o.stock === 'Skladem' ? ' stock--in' : '')}>{o.stock}</span><span className="muted">doručení {o.delivery}</span></div>
              <div className="o-ship muted">{o.ship ? `doprava ${fmt(o.ship)}` : 'doprava zdarma'}</div>
              <div className="o-price"><strong>{fmt(o.price)}</strong>{o.price === best && <span className="best">Nejlevnější</span>}</div>
              <a className="btn btn--solid" href="#" onClick={(e) => e.preventDefault()}>Do obchodu</a>
            </div>
          ))}
          {!shown.length && <p className="muted">Žádný obchod nemá produkt skladem.</p>}
        </div>
      </section>}

      {tab === 'popis' && <section id="popis" className="blk"><h2>Popis</h2><p className="desc">{descFor(p)}</p></section>}

      {tab === 'specifikace' && <section id="specifikace" className="blk"><h2>Specifikace</h2>
        <dl className="specs">{specsFor(p).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      </section>}

      {tab === 'historie' && <section id="historie" className="blk"><header className="blk-h"><h2>Vývoj ceny</h2>
        <div className="seg">{[[30, '30 dní'], [90, '3 měsíce'], [365, 'Rok']].map(([d, l]) => <button key={d} className={range === d ? 'on' : ''} onClick={() => setRange(d as number)}>{l}</button>)}</div></header>
        <Chart pts={hist} />
        <div className="stats"><div><span className="muted">Nejnižší</span><strong>{fmt(Math.min(...hist))}</strong></div><div><span className="muted">Průměr</span><strong>{fmt(avg)}</strong></div><div><span className="muted">Nejvyšší</span><strong>{fmt(Math.max(...hist))}</strong></div></div>
      </section>}

      {tab === 'podobne' && <section id="podobne" className="blk"><h2>Podobné produkty</h2><div className="simgrid">{similar.map((s) => <ProductCard key={s.slug} product={s} />)}</div></section>}
    </main>
  )
}
