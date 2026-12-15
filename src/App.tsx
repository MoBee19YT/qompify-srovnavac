import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import ProductPage from './pages/ProductPage'
import CategoryPage from './pages/CategoryPage'
import ComparePage from './pages/ComparePage'
import { useRoute } from './lib/router'
import { compareStore } from './lib/store'

export default function App() {
  const route = useRoute()
  const compare = compareStore.use().filter(Boolean)
  const m = route.match(/^\/produkt\/(.+)$/)
  const m2 = route.match(/^\/kategorie\/(.+)$/)
  return (
    <div style={{ color: '#1b2766', background: '#ffffff', minHeight: '100vh' }}>
      <Header />
      {m ? <ProductPage key={m[1]} slug={m[1]} /> : m2 ? <CategoryPage slug={m2[1]} /> : route === '/porovnani' ? <ComparePage /> : <Home />}
      {compare.length > 0 && route !== '/porovnani' && (
        <a className="cmpbar" href="#/porovnani">Porovnat ({compare.length})<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a>
      )}
      <Footer />
    </div>
  )
}
