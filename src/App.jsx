import MovieCard from "./components/MovieCard"
import './App.css'
import Home from './pages/Home.jsx'
import { Route , Routes } from "react-router-dom"
import Favourite from "./pages/Favourite.jsx"
import ShowDetail from "./pages/ShowDetail.jsx"
import NavBar from "./components/NavBar.jsx"
function App() {
  return(
    <>
      <NavBar></NavBar>
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />}></Route>
          <Route path="/favourites" element={<Favourite />}></Route>
          <Route path="/show/:id" element={<ShowDetail />}></Route>
        </Routes>
      </main>
    </>
  )
}

export default App
