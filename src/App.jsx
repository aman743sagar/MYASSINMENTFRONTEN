import {Routes,Route} from 'react-router-dom'
import Navbar from './Component/Navbar'
import Home from './Pages/Home'
import './App.css'
import SubmitTestimonial from './Pages/SubmitTestimonial'
import TestimonialDetail from './Pages/TestimonialDetail'
import AdminLogin from './Pages/AdminLogin'
import AdminPanel from './Pages/AdminPanel'
import ProtectedRoute from './Component/ProtectedRoute'


function App() {

  return (
    <div>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/submit' element={<SubmitTestimonial/>}/>
        <Route path='/testimonial/:id' element={<TestimonialDetail/>}/>
        <Route path='/admin/login' element={<AdminLogin/>}/>
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminPanel />
            </ProtectedRoute>
          }
        />
      </Routes>
    </div>
  )
}

export default App
