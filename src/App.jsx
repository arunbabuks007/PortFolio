import { useEffect, useRef } from 'react'
import Navbar from './components/NavBar/Navbar'
import Hero from './components/Hero/Hero'
import About from './components/About/About'
import Services from './components/Services/Services'
import MyWork from './components/MyWork/MyWork'
import Contact from './components/Contact/Contact'
import Footer from './components/Footer/Footer'
import Experience from './components/Experience/Experience'
import { useCaptureDeterrents } from './components/useCaptureDeterrents'
import AOS from 'aos'
import 'aos/dist/aos.css'
import './edition.css'

// "Modern with AI" opens the 3D edition on its own page (modern.html → src/v3), so the two
// designs never share stylesheets. The earlier modern edition is still in src/modern.
const RETURN_KEY = 'classic-return'

function App() {
  const dialog = useRef(null)
  const trigger = useRef(null)
  const animationsStarted = useRef(false)
  useCaptureDeterrents(false)

  // Coming back from the 3D edition: restore where the visitor was.
  useEffect(() => {
    let saved = null
    try { saved = JSON.parse(sessionStorage.getItem(RETURN_KEY) || 'null'); sessionStorage.removeItem(RETURN_KEY) } catch { saved = null }
    if (saved) {
      if (saved.hash) window.history.replaceState(window.history.state, '', saved.hash)
      setTimeout(() => { window.scrollTo(0, saved.y || 0); trigger.current?.focus({ preventScroll: true }) }, 60)
    }
  }, [])

  useEffect(() => {
    if (animationsStarted.current) return
    AOS.init({ duration: 1000, once: true })
    animationsStarted.current = true
  }, [])

  const openModern = () => {
    try { sessionStorage.setItem(RETURN_KEY, JSON.stringify({ y: window.scrollY, hash: window.location.hash || '' })) } catch { /* ignore */ }
    dialog.current.close()
    window.location.href = './modern.html'
  }

  return (
    <>
        <Navbar/>
        <Hero/>
        <button className="edition-trigger" ref={trigger} type="button"
          onClick={() => dialog.current.showModal()} aria-haspopup="dialog">
          <span aria-hidden="true">✦</span> Modern with AI
        </button>
        <About/>
        <Experience/>
        <Services/>
        <MyWork/>
        <Contact/>
        <Footer/>
        <dialog className="edition-dialog" ref={dialog} aria-labelledby="edition-title"
          aria-describedby="edition-description" onClose={() => trigger.current?.focus({ preventScroll: true })}>
          <h2 id="edition-title">Explore Modern with AI</h2>
          <p id="edition-description">See the same portfolio in a new interactive 3D experience.</p>
          <div className="edition-actions">
            <button autoFocus type="button" onClick={openModern}>Open Modern with AI</button>
            <button type="button" onClick={() => dialog.current.close()}>Stay on this version</button>
          </div>
        </dialog>
    </>
  )
}

export default App
