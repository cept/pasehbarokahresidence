import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import ReactGA from 'react-ga4'

// Measurement ID Google Analytics
const GA_MEASUREMENT_ID = "G-CKNSNMTF5B";

ReactGA.initialize(GA_MEASUREMENT_ID);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
