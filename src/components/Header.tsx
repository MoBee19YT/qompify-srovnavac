import { logo } from '../data/products'
import { catHref } from '../data/catalog'
import { useRoute } from '../lib/router'

export default function Header() {
  const route = useRoute()
  return (
    <>
      <header style={{ background: "#ffffff", borderBottom: "1px solid rgba(81,115,245,.28)" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr auto 1fr", alignItems: "center", gap: "36px", maxWidth: "none", margin: "0 auto", padding: "14px 40px", boxSizing: "border-box" }}>
      <a href="#" style={{ display: "flex", alignItems: "center", gap: "10px", color: "#1b2766", textDecoration: "none", flexShrink: "0", justifySelf: "start" }}><img src={logo} alt="" style={{ width: "34px", height: "34px", filter: "hue-rotate(20deg) saturate(1.3)" }} /><span style={{ fontSize: "23px", fontWeight: "900", letterSpacing: "-0.02em", color: "#1b2766" }}>Qompify</span></a>
      <nav className="topnav" aria-label="Hlavní menu" style={{ justifySelf: "center", display: "flex", alignItems: "center", gap: "26px", fontSize: "15px", fontWeight: "500" }}>
      {[['#/', 'Domů'], ['#/porovnani', 'Porovnání'], ['#/', 'Slevy'], ['#/', 'Poradna'], ['#/', 'O nás']].map(([href, label], i) => {
        const on = (i === 0 && (route === '' || route === '/')) || (i === 1 && route === '/porovnani')
        return <a key={label} href={href} aria-current={on ? 'page' : undefined} style={{ boxShadow: on ? 'inset 0 -2px 0 #5173f5' : 'none', padding: '6px 0' }}>{label}</a>
      })}</nav>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", gap: "12px" }}>
      <form className="searchtop sx" role="search">
      <label htmlFor="q1" style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}>Hledat</label>
      <input id="q1" type="search" placeholder="Hledat produkt, např. RTX 5070…" />
      <button type="submit" aria-label="Hledat"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><path d="M21 21l-4.35-4.35"></path></svg></button></form>
      <nav className="topnav" aria-label="Účet"><a href="#" style={{ display: "inline-flex", alignItems: "center", gap: "8px", height: "42px", padding: "0 16px", border: "1.5px solid rgba(81,115,245,.45)", borderRadius: "8px", boxSizing: "border-box", fontSize: "15px", fontWeight: "500" }}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="8.5" r="3.6"></circle><path d="M4.8 19.5c1.4-3.2 4-4.8 7.2-4.8s5.8 1.6 7.2 4.8"></path></svg>Přihlásit</a></nav></div>
      </div></header>

      <nav className="catnav" aria-label="Kategorie" style={{ borderBottom: "1px solid rgba(81,115,245,.28)", background: "#ffffff" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "30px", maxWidth: "none", margin: "0 auto", padding: "0 40px", boxSizing: "border-box", overflowX: "auto", fontSize: "14.5px", fontWeight: "500", whiteSpace: "nowrap" }}><a href={catHref("Grafické karty")} style={{ padding: "13px 0" }}>Grafické karty</a><a href={catHref("Procesory")} style={{ padding: "13px 0" }}>Procesory</a><a href={catHref("Základní desky")} style={{ padding: "13px 0" }}>Základní desky</a><a href={catHref("Paměti RAM")} style={{ padding: "13px 0" }}>Paměti RAM</a><a href={catHref("Úložiště")} style={{ padding: "13px 0" }}>Úložiště</a><a href={catHref("Zdroje")} style={{ padding: "13px 0" }}>Zdroje</a><a href={catHref("Chladiče")} style={{ padding: "13px 0" }}>Chladiče</a><a href={catHref("Skříně")} style={{ padding: "13px 0" }}>Skříně</a><a href={catHref("Monitory")} style={{ padding: "13px 0" }}>Monitory</a><a href={catHref("Notebooky")} style={{ padding: "13px 0" }}>Notebooky</a><a href={catHref("Mobily")} style={{ padding: "13px 0" }}>Mobily</a></div></nav>
    </>
  )
}
