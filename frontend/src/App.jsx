import { Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar/Navbar'
import Footer from './components/Footer/Footer'
import DiabetesForm from './components/DiabetesForm/DiabetesForm' 
import Home from './pages/Home/Home'


const App = () => {
  return (
    <>
    <div>
      <Navbar/>
      <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/predict' element={<DiabetesForm/>}/>  
      </Routes>
    </div>
    <Footer/>
    </>
  )
}
export default App
