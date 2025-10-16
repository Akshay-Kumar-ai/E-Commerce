import axios from "axios";
import { useState } from "react";
import { useSelector } from "react-redux";
// import p1_img from "../assets/Frontend_Assets/product_1.png";
import { Base_Url } from "../constants";

const CartCard = ({ item, userId, refreshCart }) => {
  const [quantity, setQuantity] = useState(item.quantity);
  const [size, setSize] = useState(item.size);

  const { product } = item;
  const { name, brand, description } = product;

  // Get image from Redux store
  const allProducts = useSelector((state) => state.products.allItems);
  const reduxProduct = allProducts.find((p) => p._id === product._id);
  const image = reduxProduct?.photoUrl;

  const new_price = item.price;
  const old_price = item.oldPrice;

  const handleIncrease = async () => {
    try {
      await axios.post(
        `${Base_Url}/addtocart`,
        {
          user_Id: userId,
          productId: product._id,
          size,
          quantity: 1,
          price: new_price,
        },
        { withCredentials: true }
      );
      setQuantity((q) => q + 1);
      refreshCart();
    } catch (err) {
      console.error(err.response?.data || err.message);
    }
  };

  const handleDecrease = async () => {
    try {
      await axios.post(
        `${Base_Url}/decrease`,
        { user_Id: userId, productId: product._id, size, quantity: 1 },
        { withCredentials: true }
      );
      setQuantity((q) => Math.max(1, q - 1));
      refreshCart();
    } catch (err) {
      console.error(err.response?.data || err.message);
    }
  };

  const handleSizeChange = async (e) => {
    const newSize = e.target.value;
    try {
      await axios.delete(`${Base_Url}/remove`, {
        data: { user_Id: userId, productId: product._id, size },
        withCredentials: true,
      });

      await axios.post(
        `${Base_Url}/addtocart`,
        {
          user_Id: userId,
          productId: product._id,
          size: newSize,
          quantity,
          price: new_price,
        },
        { withCredentials: true }
      );

      setSize(newSize);
      refreshCart();
    } catch (err) {
      console.error(err.response?.data || err.message);
    }
  };

  const handleRemoveItem = async () => {
    try {
      await axios.delete(`${Base_Url}/remove`, {
        data: { user_Id: userId, productId: product._id, size },
        withCredentials: true,
      });
      refreshCart();
    } catch (err) {
      console.error(err.response?.data || err.message);
    }
  };

  return (
    <div className="flex gap-6 rounded-xl p-4 shadow-md bg-gradient-to-r from-pink-200 to-orange-300 hover:shadow-lg transition relative">
      {/* Delete Button */}
      <button
        onClick={handleRemoveItem}
        className="absolute top-2 right-2 text-red-600 text-2xl font-bold hover:text-red-800"
      >
        ×
      </button>

      {/* Image */}
      <div className="w-50 h-60 border border-purple-300 rounded-xl shadow-xl shadow-red-400">
        <img src={image} alt={name} className="w-full h-full rounded-xl" />
      </div>

      {/* Details */}
      <div className="flex flex-col justify-between flex-1">
        {/* Title + Brand */}
        <div>
          <h1 className="text-sm text-amber-900 font-semibold uppercase tracking-wide">
            {brand}
          </h1>
          <h2 className="text-lg font-bold text-gray-900">{name}</h2>
          <p className="text-gray-700 text-sm mt-1 line-clamp-2">
            {description}
          </p>
        </div>

        {/* Size + Qty Controls */}
        <div className="flex items-center gap-6 mt-2 text-sm">
          {/* Size Dropdown */}
          <div className="flex items-center gap-2">
            <span className="font-medium text-gray-700">Size:</span>
            <select
              value={size}
              onChange={handleSizeChange}
              className="px-3 py-1 rounded-md border border-purple-400 bg-purple-100 text-purple-700 font-medium"
            >
              <option value="S">S</option>
              <option value="M">M</option>
              <option value="L">L</option>
              <option value="XL">XL</option>
            </select>
          </div>

          {/* Quantity Controls */}
          <div className="flex items-center gap-2">
            <span className="font-medium text-gray-700">Qty:</span>
            <button
              onClick={handleDecrease}
              className="px-2 py-1 rounded bg-red-400 text-white"
            >
              -
            </button>
            <span className="px-3 py-1 rounded-md bg-pink-200 text-pink-600 font-medium">
              {quantity}
            </span>
            <button
              onClick={handleIncrease}
              className="px-2 py-1 rounded bg-green-500 text-white"
            >
              +
            </button>
          </div>
        </div>

        {/* Price Section */}
        <div className="flex items-baseline gap-3 mt-3">
          <span className="text-xl font-bold text-pink-600">
            {new_price ? `₹${new_price.toFixed(2)}` : "N/A"}
          </span>
          <span className="text-sm line-through text-gray-500">
            {old_price ? `₹${old_price.toFixed(2)}` : ""}
          </span>
          {new_price && old_price && (
            <span className="text-sm font-semibold text-green-600 bg-green-100 px-2 py-0.5 rounded">
              Save {Math.round(((old_price - new_price) / old_price) * 100)}%
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default CartCard;
