import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState } from 'react'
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

const ModernPortfolio = lazy(() => import('./modern/ModernPortfolio'))

function App() {
  const [modern, setModern] = useState(false)
  const dialog = useRef(null)
  const trigger = useRef(null)
  const previousScroll = useRef(0)
  const previousUrl = useRef(null)
  const returning = useRef(false)
  const animationsStarted = useRef(false)
  useCaptureDeterrents(modern)

  useEffect(() => {
    if (animationsStarted.current) return
    AOS.init({ duration: 1000, once: true })
    animationsStarted.current = true
  }, [])

  useLayoutEffect(() => {
    if (modern) {
      window.scrollTo(0, 0)
    } else if (returning.current) {
      window.history.replaceState(window.history.state, "", previousUrl.current)
      window.scrollTo(0, previousScroll.current)
      trigger.current.focus({ preventScroll: true })
      returning.current = false
    }
  }, [modern])

  if (modern) {
    return (
      <Suspense fallback={<div className="edition-loading" role="status">Loading Modern with AI…</div>}>
        <ModernPortfolio onReturn={() => { returning.current = true; setModern(false) }} />
      </Suspense>
    )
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
            <button autoFocus type="button" onClick={() => {
              previousScroll.current = window.scrollY
              previousUrl.current = window.location.href
              dialog.current.close()
              setModern(true)
            }}>Open Modern with AI</button>
            <button type="button" onClick={() => dialog.current.close()}>Stay on this version</button>
          </div>
        </dialog>
    </>
  )
}

export default App
