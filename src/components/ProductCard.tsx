import type { Product } from '../types'
import { slugify } from "../data/catalog"

const shopIcon = (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3 9l1.5-5h15L21 9" />
    <path d="M4 9v11h16V9" />
    <path d="M3 9h18" />
    <path d="M9 20v-6h6v6" />
  </svg>
)

export default function ProductCard({ product: p }: { product: Product }) {
  return (
    <a href={`#/produkt/${slugify(p.name)}`} className="pcard">
      <div className="pimg">
        <img src={p.img} alt={p.name} />
        {p.badge && <span className="pbadge pbadge--left">{p.badge}</span>}
        {p.discount && <span className="pbadge pbadge--right">{p.discount}</span>}
      </div>
      <div className="pbody">
        <h3>{p.name}</h3>
        {p.oldPrice && <s className="pold">{p.oldPrice}</s>}
        <strong className="pprice">
          <span>od </span>
          {p.price}
        </strong>
        <span className="pshops">
          {shopIcon}
          {p.shops}
        </span>
      </div>
    </a>
  )
}
