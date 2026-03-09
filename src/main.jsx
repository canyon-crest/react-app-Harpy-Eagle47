import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Nav from './Nav.jsx'
import App from './App.jsx'
import Card from './Card.jsx'



createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Nav />
    <Card Name="Apples" Description="They are apples" />
    <Card Name="Pears" Description="They are pears" />
    <Card Name="Grapes" Description="They are green grapes" />
    <App /> 
  </StrictMode>,
)
