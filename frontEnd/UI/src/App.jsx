import { useState } from 'react'
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router'
import Header from './Componenets/Header'
import Home from './pages/Home'
import About from './pages/About'
import Auth from './pages/Auth'
import Login, { action as loginAction} from './pages/Login'
import Signup , {action as signupAction}from './pages/Signup'
import Chat, { action as chatAction, loader } from './pages/Chat'
function App() {
  const router = createBrowserRouter(createRoutesFromElements(
  <>
    <Route path='/' element={<Header/>}>
    <Route index element={<Home/>}/>
    <Route path='about' element={<About/>} />
    <Route path='authenticate' element={<Auth/>} />
    <Route path="login" element={<Login/>} action={loginAction}/>
    <Route path='signup' element={<Signup/>} action={signupAction}/>
    </Route>
    <Route path='chat' element={<Chat/>} loader = {loader} action={chatAction}/>
  </>
))

  return <RouterProvider router={router}/>
}

export default App
