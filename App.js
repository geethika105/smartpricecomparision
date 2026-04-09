import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Compare from "./pages/Compare";
import Trending from "./pages/Trending";
import About from "./pages/About";

function App() {
  const [products, setProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data.products));
  }, []);

  return (
    <BrowserRouter>
      <Navbar setSearchQuery={setSearchQuery} />

      <Routes>
        <Route
          path="/"
          element={<Home products={products} searchQuery={searchQuery} />}
        />
        <Route path="/compare/:id" element={<Compare />} />
        <Route path="/trending" element={<Trending products={products} />} />
        <Route path="/about" element={<About />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;