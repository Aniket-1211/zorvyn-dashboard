import { useEffect } from 'react'
import { useSelector } from 'react-redux'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import zorvynIcon from './icons/zorvynIcon1.jpg'
import Docs from './pages/Docs.jsx'
import Home from './pages/Home.jsx'
import Insights from './pages/Insights.jsx'
import Transactions from './pages/Transactions.jsx'
import { selectTheme } from './redux/selectors.js'

function App() {
  const theme = useSelector(selectTheme)

  useEffect(() => {
    document.body.classList.toggle('theme-dark', theme === 'dark')
    document.title = 'zorvyn - aniket'

    let favicon = document.querySelector("link[rel='icon']")

    if (!favicon) {
      favicon = document.createElement('link')
      favicon.setAttribute('rel', 'icon')
      document.head.appendChild(favicon)
    }

    favicon.setAttribute('href', zorvynIcon)
  }, [theme])

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/docs" element={<Docs />} />
        <Route path="/insights" element={<Insights />} />
        <Route path="/transactions" element={<Transactions />} />
      </Routes>
    </>
  )
}

export default App
