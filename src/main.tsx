
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import 'primereact/resources/themes/saga-blue/theme.css';  // theme
import 'primereact/resources/primereact.min.css';          // core css
import 'primeicons/primeicons.css';                        // icons
import 'primeflex/primeflex.css';                          // layout helpers
import 'primereact/resources/themes/lara-light-blue/theme.css'   // Theme
import 'primereact/resources/primereact.min.css'                // Core PrimeReact
import 'primeicons/primeicons.css'                              // Icons
import 'primeflex/primeflex.css'                                // PrimeFlex utilities
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
