import { useMemo, useState } from 'react'
import { CATEGORIES, catalog, slugify } from '../data/catalog'
import ProductCard from '../components/ProductCard'

export default function CategoryPage({ slug }: { slug: string }) {
  const cat = CATEGORIES.find((c) => slugify(c) === slug)
  const [sort, setSort] = useState<'price' | 'priceDesc' | 'shops'>('price')
  const [brand, setBrand] = useState('')
  const [sale, setSale] = useState(false)
  const all = useMemo(() => catalog.filter((p) => p.category === cat), [cat])
  const brands = [...new Set(all.map((p) => p.brand))].sort()
  const list = useMemo(() => all.filter((p) => (!brand || p.brand === brand) && (!sale || p.discount))
    .sort((a, b) => sort === 'price' ? a.priceNum - b.priceNum : sort === 'priceDesc' ? b.priceNum - a.priceNum : b.shopCount - a.shopCount), [all, brand, sale, sort])
  if (!cat) return <main className="page"><h1>Kategorie nenalezena</h1><a className="lnk" href="#/">Zpět na úvod</a></main>
  return (
    <main className="page">
      <nav className="crumbs" aria-label="Drobečková navigace"><a href="#/">Domů</a><span>/</span><span>{cat}</span></nav>
      <header className="blk-h"><h1>{cat} <span className="muted">({list.length})</span></h1>
        <div className="filters">
          <label className="chk"><input type="checkbox" checked={sale} onChange={(e) => setSale(e.target.checked)} />Jen ve slevě</label>
          {brands.length > 1 && <select value={brand} onChange={(e) => setBrand(e.target.value)} aria-label="Značka"><option value="">Všechny značky</option>{brands.map((b) => <option key={b}>{b}</option>)}</select>}
          <select value={sort} onChange={(e) => setSort(e.target.value as typeof sort)} aria-label="Řazení"><option value="price">Nejlevnější</option><option value="priceDesc">Nejdražší</option><option value="shops">Nejvíc obchodů</option></select>
        </div>
      </header>
      {list.length ? <div className="catgrid">{list.map((p) => <ProductCard key={p.slug} product={p} />)}</div> : <p className="muted">V této kategorii zatím nic nemáme.</p>}
    </main>
  )
}
