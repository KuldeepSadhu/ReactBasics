import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import A from './components/A'
import Card from './components/Card';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <A />
    <Card />
  </StrictMode>
)
