import React from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/dancing-script/700.css'
import '@fontsource/quicksand/500.css'
import '@fontsource/quicksand/700.css'
import './styles.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
