import React from 'react'
import { createRoot } from 'react-dom/client'
import { WhetherApp } from './WhetherApp'
import './style.css'

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <WhetherApp />
  </React.StrictMode>
)
