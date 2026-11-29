import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import FirewallGuard from './components/FirewallGuard.jsx'
import SubscribeBar from './components/SubscribeBar.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <FirewallGuard siteId="founder-order" />
    <App />
    <SubscribeBar />
  </React.StrictMode>
)
