import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './components/Home'
import Login from './components/Login'
import Error from './components/Error'
import ProtectedRoutes from './components/ProtectedRoutes'
import Admin from './components/Admin'
import Product from './components/Product'
import Cat from './components/Cat'

function App() {
  return (
    <div>
      <BrowserRouter>
        <Routes>

          <Route path='/admin' element={<ProtectedRoutes children={<Admin />} />} >
          <Route path='product' element={<Product />}/>
          <Route path='category' element={<Cat />}/>
          </Route>
          <Route path='/' element={<Home />} />
          <Route path='/login' element={<Login />} />
          <Route path='*' element={<Error />} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
