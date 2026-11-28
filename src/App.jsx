
import './App.css'
import { Routes, Route, Navigate } from 'react-router'
import { useState } from 'react'
import { RECIPES  } from './data/recipies'
import Navbar from './components/navbar'
import Home from './pages/home/home'
import Favorites from './pages/favorites/favorites'
import Recipies from './pages/recipies/recipies'
import NotFound from './pages/notFound'


function App() {
  const [favorites, setFavorites] = useState([])

  const handleFavorites = (id) => {
     if(favorites.includes(id)){
      favorites.filter((favorite) => (id !== favorite))
     }else{
      setFavorites([...favorites, id])
     }
  }

  return (
    <>
    <Navbar favorites={favorites}/>
    <main className='App page'>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/favoritas" element={<Favorites favorites={favorites}/>} />
        <Route path="/favs" element={<Navigate to="/favoritas" replace />} />
        <Route path="/recetas" element={<Recipies recipies={RECIPES} onFavorite={handleFavorites}/>} />
        <Route path="*" element={<NotFound />} />

      </Routes>
    </main>
    </>
  )
}

export default App
