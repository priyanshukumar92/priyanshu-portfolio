import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'  // ← Ye line already sahi
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
