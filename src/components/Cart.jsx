import axios from "axios";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Base_Url } from "../constants";
import CartCard from "./CartCard";
import PricingCard from "./PricingCard";

const Cart = () => {
  const user = useSelector((state) => state.user.user);
  const [cartItems, setCartItems] = useState([]);
  const [summary, setSummary] = useState(null);

  const fetchCart = async () => {
    try {
      if (!user?._id) return;
      const res = await axios.get(`${Base_Url}/getcart/${user._id}`, {
        withCredentials: true,
      });
      setCartItems(res.data.cart.items || []);
      setSummary(res.data.summary);
    } catch (err) {
      console.error("Error fetching cart:", err.response?.data || err.message);
    }
  };

  // 🔹 Clear entire cart
  const handleClearCart = async () => {
    if (!user?._id) return;
    try {
      await axios.delete(`${Base_Url}/clear/${user._id}`, {
        withCredentials: true,
      });
      fetchCart();
    } catch (err) {
      console.error("Error clearing cart:", err.response?.data || err.message);
    }
  };

  useEffect(() => {
    fetchCart();
  }, [user]);

  return (
    <div className="bg-pink-100 min-h-screen rounded-2xl">
      <div className="flex opacity-90 p-6 gap-6">
        {/* Cart Items */}
        <div className="mt-2 flex-1 space-y-4">
          {cartItems.length > 0 ? (
            cartItems.map((item, index) => (
              <CartCard
                key={index}
                item={item}
                userId={user._id}
                refreshCart={fetchCart}
              />
            ))
          ) : (
            <p className="text-center text-gray-600 mt-10">
              Your cart is empty 🛒
            </p>
          )}
        </div>

        {/* Pricing Summary */}
        <div className="mt-2 w-1/3 flex flex-col gap-4">
          {cartItems.length > 0 && (
            <button
              onClick={handleClearCart}
              className="px-4 py-2 bg-red-500 text-white font-semibold rounded rounded-xl hover:bg-red-600 transition"
            >
              Clear Cart
            </button>
          )}
          <PricingCard summary={summary} />
        </div>
      </div>
    </div>
  );
};

export default Cart;
