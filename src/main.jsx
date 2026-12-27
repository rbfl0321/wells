import React from 'react'
import ReactDOM from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import DemoApp from './figma/DemoApp'
import './figma/demo.css'
import './figma/layout.css'
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode><HashRouter><DemoApp/></HashRouter></React.StrictMode>
)
