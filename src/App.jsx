import { Route, Routes } from "react-router-dom";
import Home from "./Pages/Home";
import React, { useState } from 'react'
import Navbar from "./Component/Navbar";
import About from "./Pages/About";
import Project from "./Pages/Project";
import Skill from "./Pages/Skill";
import Contact from "./Pages/Contact";
import Allpages from "./Pages/Allpages";
import Footer from "./Pages/Footer";

const App = () => {
  

 

  return (
    
     
<div className="min-h-screen bg-slate-900 text-white border" >
  <Navbar/>
<div className="pt-24">
    <Routes>
        <Route path ="/" element ={<Home/>}/>
         <Route path = "/about" element ={<About/>}/>
         <Route path="/projects" element = {<Project/>}/>
        <Route path="/contact" element = {<Contact/>}/>
         <Route path="/skill" element ={<Skill/>}/>
         <Route path="/a" element = {<Allpages/>}/>

        
      </Routes>
     <Footer/>
      </div>
      </div>
     
  )
}

export default App;