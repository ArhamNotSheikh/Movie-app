import { useState } from 'react' 
import './css/App.css'
import Home from './pages/home'
import Fav from './pages/fav'
import Moviecard from './Componenets/Moviecard'
import { Routes, Route } from 'react-router-dom'
import NavBar from './Componenets/navbar'
import { MovieProvider } from './context/MovieContest'

function App() {
  

  return (
    <MovieProvider>
      <NavBar />
      <main className='Main-content'>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/fav' element={<Fav />} />
        </Routes>
      </main>
    </MovieProvider>
  )
}

export default App
