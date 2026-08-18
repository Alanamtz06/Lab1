import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import HolaMundo from './HolaMundo'
import Segundo from './Segundo'
import Tercero from './Tercero'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HolaMundo></HolaMundo>
    <Segundo></Segundo>
    <Tercero></Tercero>
  </StrictMode>,
)
