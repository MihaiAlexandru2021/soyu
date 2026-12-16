import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Menu from './pages/Menu'
import ProductDetail from './pages/ProductDetail'
import Login from './pages/admin/Login'
import AdminGuard from './pages/admin/AdminGuard'
import Products from './pages/admin/Products'
import ProductForm from './pages/admin/ProductForm'
import Lookups from './pages/admin/Lookups'
import { LangProvider } from './lib/i18n'
import './fonts'
import './ui/tokens.css'
import './ui/ui.css'
import './menu.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <LangProvider>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Menu />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/admin/login" element={<Login />} />
        <Route path="/admin" element={<AdminGuard />}>
          <Route index element={<Products />} />
          <Route path="product/new" element={<ProductForm />} />
          <Route path="product/:id" element={<ProductForm />} />
          <Route path="lookups" element={<Lookups />} />
        </Route>
      </Routes>
    </BrowserRouter>
    </LangProvider>
  </React.StrictMode>
)
