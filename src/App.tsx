import { useEffect, useState } from 'react'
import './App.css'
import { useRoutes } from 'react-router-dom'
import Home from './pages/Home'
import Detail from './pages/Detail'
import Category from './pages/Category'
import ClientLayout from './layouts/ClientLayout'
import AdminLayout from './layouts/AdminLayout'
// import Products from './pages/admin/Products'
// import ProductAdd from './pages/admin/ProductAdd'
import Cart from './pages/Cart'
// import ProductEdit from './pages/admin/ProductEdit'
import Categories from './pages/admin/Categories'
import Register from './pages/Register'
import Search from './pages/Search'
import Login from './pages/Login'


function App() {
  const router = useRoutes([
    {
      path: '/', Component: ClientLayout, children: [
        { path: '', Component: Home },
        { path: 'detail/:id', Component: Detail },  // dynamic route với id
        { path: 'category/:id', Component: Category },
        { path: 'cart', Component: Cart },
        { path: 'register', Component: Register },
        { path: 'login', Component: Login },
        { path: 'search', Component: Search },
      ]
    },
    {
      path: '/admin', Component: AdminLayout, children: [
        // { path: 'products', Component: Products },
        // { path: 'products/add', Component: ProductAdd },
        // { path: 'products/edit/:id', Component: ProductEdit },
        { path: 'categories', Component: Categories },
      ]
    }
  ])
  return router
}

export default App