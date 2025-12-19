import { createRoot } from 'react-dom/client'
import { StrictMode } from 'react'
import './index.css'
import { MovieApp } from './MovieApp'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MovieApp />
  </StrictMode>,
)
