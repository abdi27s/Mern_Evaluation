import React from "react";
import { Route, Routes } from "react-router";
import About from "./pages/About.jsx";
import Homepage from "./pages/Homepage.jsx";
import Productdetail from "./pages/Productdetail.jsx";
import Product from "./pages/Product.jsx";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Homepage />} />
      <Route path="/about" element={<About />} />
      <Route path="/product" element={<Product />} />
      <Route path="/product/:id" element={<Productdetail />} />
    </Routes>
  );
};

export default App;
