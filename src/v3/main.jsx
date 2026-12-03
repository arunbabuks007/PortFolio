import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Portfolio from './Portfolio'

// Entry for modern.html — the 3D edition, on its own page with its own styles.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Portfolio onReturn={() => { window.location.href = './index.html' }} />
  </StrictMode>,
)
