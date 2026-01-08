// App.js
// src/App.js
// src/App.js
// src/App.js
import { Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import Menu from "./components/Menu";
import Wishlist from "./components/Wishlist";
import Navbar from "./components/Navbar";
import Cart from "./components/Cart";
import Footer from "./components/Footer";
import FoodDetail from "./components/FoodDetail"; 
import Payment from "./components/Payment";

export default function App() {
  return (
    <div className="app-grid">
      <Navbar className="navbar"/>
      <div className="main-cont">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/menu/:id" element={<FoodDetail />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/payment" element={<Payment />} />
        </Routes>
      </div>
      <Footer/>
    </div>
  );
}