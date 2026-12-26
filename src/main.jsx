import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { MotionConfig } from 'motion/react'
import './index.css'
import App from './App.jsx'
import NotFound from './pages/NotFound.jsx'

const basePath = import.meta.env.BASE_URL.replace(/\/+$/, '')
const currentPath = window.location.pathname.replace(/\/+$/, '') || '/'
const isHomePage =
  currentPath === (basePath || '/') || currentPath === `${basePath}/index.html`

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MotionConfig reducedMotion="user">
      {isHomePage ? <App /> : <NotFound />}
    </MotionConfig>
  </StrictMode>,
)
