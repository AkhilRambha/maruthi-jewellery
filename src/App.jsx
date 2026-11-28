import Home from './pages/home/home.jsx'
import About from './pages/about/about.jsx'
import Contact from './pages/contact/contact.jsx'
import Jewellery from './pages/jewellery/jewellery.jsx'
import Navbar from './components/Navbar.jsx'
import './App.css'

const pages = {
  '/': Home,
  '/about': About,
  '/contact': Contact,
  '/jewellery': Jewellery,
}

function App() {
  const currentPath = window.location.pathname.replace(/\/+$/, '') || '/'
  const CurrentPage = pages[currentPath] || Home

  return (
    <div className="storefront">
      <Navbar currentPath={currentPath} />
      <main className="page-shell">
        <CurrentPage />
      </main>
    </div>
  )
}

export default App
