import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Menu from './pages/Menu'
import ProductDetail from './pages/ProductDetail'
import Login from './pages/admin/Login'
import AdminGuard from './pages/admin/AdminGuard'
import Products from './pages/admin/Products'
import ProductForm from './pages/admin/ProductForm'
import { Categories, Ingredients, Allergens } from './pages/admin/Lookups'
import { NotFoundPage } from './components/ErrorPage'
import ErrorBoundary from './components/ErrorBoundary'
import { LangProvider } from './lib/i18n'
import './fonts'
import './ui/tokens.css'
import './ui/ui.css'
import './menu.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <LangProvider>
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <ErrorBoundary>
      <Routes>
        <Route path="/" element={<Menu />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/admin/login" element={<Login />} />
        <Route path="/admin" element={<AdminGuard />}>
          <Route index element={<Products />} />
          <Route path="product/new" element={<ProductForm />} />
          <Route path="product/:id" element={<ProductForm />} />
          <Route path="categories" element={<Categories />} />
          <Route path="ingredients" element={<Ingredients />} />
          <Route path="allergens" element={<Allergens />} />
          <Route path="lookups" element={<Navigate to="/admin/categories" replace />} />
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      </ErrorBoundary>
    </BrowserRouter>
    </LangProvider>
  </React.StrictMode>
)
