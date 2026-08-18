import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import Primer from './Primer'
import Variables from './Variables'


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Primer></Primer>
    <Variables></Variables>
  </StrictMode>,
)
