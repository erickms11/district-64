import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { registerSW } from 'virtual:pwa-register'

// Força atualização imediata do PWA preservando o localStorage (histórico, ELO e conquistas)
const hadController =
  typeof navigator !== 'undefined' && 'serviceWorker' in navigator
    ? Boolean(navigator.serviceWorker.controller)
    : false

let isRefreshing = false
if (typeof navigator !== 'undefined' && 'serviceWorker' in navigator) {
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!hadController || isRefreshing) return
    isRefreshing = true
    window.location.reload()
  })
}

const updateSW = registerSW({
  immediate: true,
  onNeedRefresh() {
    updateSW(true)
  },
  onRegisteredSW(_swUrl, registration) {
    if (!registration) return

    // Verifica atualizações ao voltar para o app em segundo plano (PWA instalado)
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') {
        registration.update().catch(() => {})
      }
    })

    // Verificação periódica em sessões longas (a cada 30 min)
    setInterval(() => {
      registration.update().catch(() => {})
    }, 30 * 60 * 1000)
  }
})

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
