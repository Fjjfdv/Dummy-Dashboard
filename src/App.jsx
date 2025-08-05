import Dummydata from '../component/Dummydata'
import Register from '../component/Register'
import Login from '../component/Login'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from '../component/Navigation';

import './App.css'

function App() {

  return (
    < Router>
      <div className='App'>
        <Navigation/>
        <Routes>
          <Route path='/' element={<Dummydata />} />
          <Route path='/register' element={<Register />} />
          <Route path='/login' element={<Login />} />
        </Routes>
      </div>
    </Router>

  )
}

export default App
