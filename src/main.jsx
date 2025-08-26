import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Skill from './CV/Skills.jsx'
import Contact from './CV/Contact.jsx'
import Home from './CV/Home.jsx'
import About from './CV/About.jsx'
import Layout from './Layout.jsx'
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider, useLoaderData } from 'react-router-dom';

const router=createBrowserRouter(
   createRoutesFromElements(
  <Route path='/' element={<Layout/>}>
    <Route path='/' element={<Home/>}/>
    <Route path='/about' element={<About/>}/>
    <Route path='/skills' element={<Skill/>}/>
    <Route path='/contact' element={<Contact/>}/>

  </Route>
   )
)

createRoot(document.getElementById('root')).render(
  <StrictMode>
   <RouterProvider router={router}/>
  </StrictMode>
)
