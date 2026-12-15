import logoWhite from '../assets/logo-white.png'
import { CATEGORIES, catHref } from '../data/catalog'

export default function Footer() {
  return (
    <>
      <footer className="foot" style={{ background: "#5173f5", color: "#ffffff" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1.3fr 1.6fr repeat(2, minmax(0, 1fr))", gap: "32px", maxWidth: "none", margin: "0 auto", padding: "52px 40px 36px", boxSizing: "border-box" }}>
      <div><a href="#" style={{ display: "flex", alignItems: "center", gap: "10px", color: "#ffffff" }}><img src={logoWhite} alt="" style={{ width: "32px", height: "32px" }} /><span style={{ fontSize: "21px", fontWeight: "900", color: "#ffffff" }}>Qompify</span></a><p style={{ margin: "14px 0 0", maxWidth: "300px", fontSize: "14.5px", lineHeight: "1.55", color: "rgba(255,255,255,.9)" }}>Porovnáváme ceny a parametry hardwaru, abys vybral správně a zaplatil méně.</p></div>
      <nav style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gridTemplateRows: "auto repeat(6, auto)", gridAutoFlow: "column", gap: "10px 24px", alignContent: "start", fontSize: "14.5px" }}><strong style={{ marginBottom: "4px", fontSize: "15px", gridColumn: "1 / -1", gridRow: "1" }}>Kategorie</strong>{CATEGORIES.map((c) => <a key={c} href={catHref(c)}>{c}</a>)}</nav>
      <nav style={{ display: "flex", flexDirection: "column", gap: "10px", fontSize: "14.5px" }}><strong style={{ marginBottom: "4px", fontSize: "15px" }}>Qompify</strong><a href="#">Slevy</a><a href="#/porovnani">Porovnání</a><a href="#">Poradna</a></nav>
      <nav style={{ display: "flex", flexDirection: "column", gap: "10px", fontSize: "14.5px" }}><strong style={{ marginBottom: "4px", fontSize: "15px" }}>Pomoc</strong><a href="#">O nás</a><a href="#">Jak to funguje</a><a href="#">Kontakt</a></nav>
      </div>
      <div style={{ maxWidth: "none", margin: "0 auto", padding: "18px 40px 26px", boxSizing: "border-box", borderTop: "1px solid rgba(255,255,255,.3)", fontSize: "13.5px", color: "rgba(255,255,255,.85)" }}>© 2026 Qompify · Ceny a dostupnost se mohou měnit. Před nákupem je vždy ověř v obchodě.</div>
      </footer>
    </>
  )
}
