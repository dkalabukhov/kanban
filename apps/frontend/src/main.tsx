import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@/app/styles/globals.scss'
import { Provider } from 'react-redux'
import { store } from './app/store.ts'
import { AuthProvider } from './app/providers/AuthProvider.tsx'
import { AppRouter } from './app/router/AppRouter.tsx'
import { ToastProvider } from './app/providers/ToastProvider.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <AuthProvider>
          <AppRouter />
          <ToastProvider />
      </AuthProvider>
    </Provider>
  </StrictMode>,
)
