import{ BrowserRouter, Router, Routes, Route } from 'react-router-dom'
import Home from './Home'
import About from './About'
import Contact from './Contact'


function App() {

  return (
    <div>
      <BrowserRouter>
        <Home></Home>
        <Routes>
          <Route path='/' element={<Home></Home>}> </Route>
          <Route path='/acerca' element={<About></About>}> </Route>
          <Route path='/contacto' element={<Contact></Contact>}> </Route>
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
