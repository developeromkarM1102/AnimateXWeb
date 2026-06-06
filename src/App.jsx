import { Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './Pages/Home'
import Agence from './Pages/Agence'
import Projects from './Pages/Project'
import Navbar from './components/Navigation/Navbar'
import FullScreenNav from './components/Navigation/FullScreenNav'


function App() {

  return (
    <div className="text-white">
      <Navbar/>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/menu' element={<FullScreenNav />} />
        <Route path='/agence' element={<Agence />} />
        <Route path='/projects' element={<Projects />} />
      </Routes>
    </div> 
  )
}

export default App
