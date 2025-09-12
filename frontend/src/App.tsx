import React, { useState, useEffect } from "react";
import { Route, Routes } from "react-router";
import { BrowserRouter } from "react-router";
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import House from "./pages/House";

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/house" element={<House />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
