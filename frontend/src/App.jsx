import Header from './components/Header.jsx'
import ProductInfo from './components/ProductInfo.jsx'
import './App.css'

function App() {
  return (
    <>
      <Header />
      <main className="home-content">
        <p>  Cette application permet de consulter les produits et de suivre  leurs prix et les quantités en stock.</p>
        <ProductInfo />
      </main>
    </>
  )
}

export default App
