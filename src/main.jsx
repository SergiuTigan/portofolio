import React from 'react'
import { hydrateRoot, createRoot } from 'react-dom/client'
import './styles.css'
import './demo-dark.css'
import App from './App.jsx'

// the HTML is prerendered: hydrate it instead of throwing it away and painting again
const root = document.getElementById('root')
const app = <React.StrictMode><App /></React.StrictMode>
if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)
