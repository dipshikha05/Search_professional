import './App.css'
import {Navigate, Route, Routes} from "react-router-dom"
import Login from './features/login/login'
import Register from './features/register/register'
import Homepage from './features/home/homepage'
import EditableProfile from './features/profile/profile.paage'


function App() {
 
   return (
    <Routes>
      <Route path='/' element = {
       
          <Login />
       
      } />

      <Route path='/register' element = {
        
          <Register />
        
      } />

      <Route path='/home' element = {
       
          <Homepage />
      } />


      <Route path='/profile' element = {
       
          <EditableProfile />
      } />
    </ Routes>

    
    
  )

}

export default App
