import React, { useState, useEffect } from "react";
import { Route, Routes } from "react-router";
import { BrowserRouter } from "react-router";
import Home from "./pages/Home";
import Menu from "./pages/Menu";


const App: React.FC = () => {


  return (
 <BrowserRouter>
 <Routes>
  <Route path="/" element={<Home/>}/>
  <Route path="/menu" element={<Menu/>}/>

 </Routes>
 </BrowserRouter>
  );
};

export default App;
