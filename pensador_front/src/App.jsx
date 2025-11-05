import './App.css'
import { Routes, Route } from 'react-router-dom'
import { Login } from './pages/login'
import { Cadastro } from './pages/cadastro'
import { Pensamentos } from './pages/pensamentos'
import { ProtectRoute } from './components/ProtectRoute'

function App() {

  return (
    <div className='App'>
      <Routes>
        <Route path='/cadastro' element={<Cadastro />} />
        <Route path='/login' element={<Login />} />
        <Route path='/pensamentos' element={
          <ProtectRoute>
            <Pensamentos />
          </ProtectRoute>
        } />
        <Route path='*' element={<Login />} />
      </Routes>
    </div>
  )
}

export default App
