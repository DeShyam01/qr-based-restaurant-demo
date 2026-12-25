import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/global.css'
import Home from './pages/Home/Home'
import Layout from './Layout'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Menu from './pages/Menu/Menu'
import { menuItems } from './data/MenuItems'
import Cart from './components/Cart/Cart'
import Dashboard from './pages/dashboard/Dashboard'
import Login from './pages/dashboard/Login'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Layout />}>
          <Route index element={<Home />}/>
          <Route path='/menu' element={<Menu items={menuItems}/>}/>
          <Route path='/menu/:foodCategory' element={<Menu items={menuItems}/>}/>
          <Route path='/cart' element={<Cart />}/>
          <Route path='/dashboard' element={<Dashboard />}/>
          <Route path='/login' element={<Login />}/>
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
