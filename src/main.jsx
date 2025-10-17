import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { APIProvider } from '@vis.gl/react-google-maps'
import { GOOGLE_MAP_API_KEY } from './map-api-key.jsx'
  
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <APIProvider apiKey={GOOGLE_MAP_API_KEY}>
    <App />
</APIProvider>
  </StrictMode>,
)
