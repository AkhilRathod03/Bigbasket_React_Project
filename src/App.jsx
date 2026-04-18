import React from 'react'
import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Login from './components/Login'
import Dashboard from './components/Dashboard'
import AdminError from './components/AdminError'
import Products from './components/Products'
import Navbar from './components/Navbar'
import CartItems from './components/CartItems'
import Home from './components/Home'
import UserLogin from './components/UserLogin'
import SearchResults from './components/SearchResults'
import Footer from './components/Footer'
import Toast from './components/Toast'
import Checkout from './components/Checkout'
import OrderSuccess from './components/OrderSuccess'
import CategoryPage from './components/CategoryPage'
import ProductDetails from './components/ProductDetails'
import OrderHistory from './components/OrderHistory'
import ScrollToTop from './components/ScrollToTop'

function App() {
  return (
    <div>
      <BrowserRouter>
        <ScrollToTop />
        <Toast />
        <Header></Header>
        <Navbar></Navbar>

        <Routes>
          <Route path='/' element={<Home></Home>}></Route>
          <Route path='/login' element={<Login></Login>}></Route>
          <Route path='/dashboard' element={<Dashboard></Dashboard>}></Route>
          <Route path='/error' element={<AdminError></AdminError>}></Route>
          <Route path='/products' element={<Products></Products>}></Route>
          
          {/* Simplified Dynamic Category Routes */}
          <Route path='/all' element={<CategoryPage category="all" title="All Products" />}></Route>
          <Route path='/beauty' element={<CategoryPage category="beauty" title="Beauty & Cosmetics" />}></Route>
          <Route path='/grocery' element={<CategoryPage category="groceries" title="Fresh Groceries" />}></Route>
          <Route path='/fragrances' element={<CategoryPage category="fragrances" title="Luxury Fragrances" />}></Route>
          <Route path='/furniture' element={<CategoryPage category="furniture" title="Modern Furniture" />}></Route>
          
          {/* New Details Route */}
          <Route path='/product/:id' element={<ProductDetails />}></Route>
          
          <Route path='/cartItems' element={<CartItems></CartItems>}></Route>
          <Route path='/orderHistory' element={<OrderHistory></OrderHistory>}></Route>
          <Route path='/userLogin' element={<UserLogin></UserLogin>}></Route>
          <Route path='/search' element={<SearchResults></SearchResults>}></Route>
          <Route path='/checkout' element={<Checkout></Checkout>}></Route>
          <Route path='/orderSuccess' element={<OrderSuccess></OrderSuccess>}></Route>
        </Routes>

        <Footer></Footer>
      </BrowserRouter>
    </div>
  )
}

export default App
