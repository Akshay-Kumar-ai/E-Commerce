import { useSelector } from "react-redux";
import { Route, Routes } from "react-router-dom";

import AddProduct from "./components/AddProduct";
import Cart from "./components/Cart";
import Footer from "./components/Footer";
import Login from "./components/Login";
import Navbar from "./components/NavBar";
import ProductDetail from "./components/ProductDetail";
import Products from "./components/Products";
import Profile from "./components/Profile"; // 👈 Import Profile

import MyOrders from "./components/MyOrders";
import "./index.css";

export default function App() {
  const darkMode = useSelector((state) => state.darkMode.value);

  return (
    // <Router>
    <div className={`flex flex-col min-h-screen ${darkMode ? "dark" : ""}`}>
      <Navbar />

      {/* Main content (pushed below Navbar) */}
      <main className="flex-grow mt-16 p-4">
        <Routes>
          <Route path="/" element={<Products />} />
          <Route path="/login" element={<Login />} />
          <Route path="/products" element={<Products />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/add-product" element={<AddProduct />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/orders" element={<MyOrders />} />
        </Routes>
      </main>

      <Footer />
    </div>
    // </Router>
  );
}
