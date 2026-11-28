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
  const [favoriteIds, setFavoriteIds] = useState([])

  const toggleFavorite = (recipeId) => {
     if(favoriteIds.includes(recipeId)){
      const updatedFavoriteIds = favoriteIds.filter((favorite) => (recipeId !== favorite))
      setFavoriteIds(updatedFavoriteIds)
     }else{
      setFavoriteIds([...favoriteIds, recipeId])
     }
  }

  return (
    <>
    <Navbar favoriteIds={favoriteIds}/>
    <main className='App page'>
      <Routes>
        <Route path="/" element={<Home favoriteIds={favoriteIds}/>} />
        <Route path="/favoritas" element={<Favorites recipes={RECIPES } favoriteIds={favoriteIds} toggleFavorite={toggleFavorite}/>} />
        <Route path="/favs" element={<Navigate to="/favoritas" replace />} />
        <Route path="/recetas" element={<Recipies recipes={RECIPES} favoriteIds={favoriteIds} toggleFavorite={toggleFavorite}/>} />
        <Route path="*" element={<NotFound />} />

      </Routes>
    </main>
    </>
  )
}

export default App
