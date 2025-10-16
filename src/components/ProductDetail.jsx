import StarIcon from "@mui/icons-material/Star";
import axios from "axios";
import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import { Base_Url } from "../constants";
import Products from "./Products";

const ProductDetail = () => {
  const location = useLocation();
  const productDetail = location.state?.product;

  // 🔹 Hooks at the top
  const [selectedSize, setSelectedSize] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("error"); // "success" or "error"

  const user = useSelector((state) => state.user.user);

  // Early return if no product
  if (!productDetail) {
    return <div className="mt-5 text-center">Product not found.</div>;
  }

  const image = productDetail?.photoUrl;
  const brand = productDetail?.brand;
  const name = productDetail?.name;
  const description = productDetail?.description;
  const price = productDetail?.variants?.S?.price;
  const old_price = productDetail?.variants?.S?.old_price;
  const rating = productDetail?.rating;
  const discountedPercentage = Math.floor(100 - (price / old_price) * 100);

  // 🔹 Add to cart handler
  const handleAddToCart = async () => {
    setMessage("");
    if (!selectedSize) {
      setMessageType("error");
      setMessage("Please select a size!");
      return;
    }

    if (!user?._id) {
      setMessageType("error");
      setMessage("You must be logged in to add items to cart!");
      return;
    }

    try {
      setLoading(true);
      const selectedVariant = productDetail.variants[selectedSize];
      if (!selectedVariant) {
        setMessageType("error");
        setMessage("Invalid size selected!");
        return;
      }

      await axios.post(
        `${Base_Url}/addtocart`,
        {
          user_Id: user._id,
          productId: productDetail._id,
          size: selectedSize,
          quantity: 1,
          price: selectedVariant.price,
          oldPrice: selectedVariant.old_price,
        },
        { withCredentials: true }
      );

      setMessageType("success");
      setMessage("Product added to cart!");
    } catch (error) {
      console.error(error);
      setMessageType("error");
      setMessage("Failed to add product to cart.");
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Auto-hide messages after 3 seconds
  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => setMessage(""), 3000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  return (
    <div className="mt-5">
      <div className="flex">
        {/* Left: Product Image */}
        <div className="mx-20 max-w-100 max-h-110 min-w-100 min-h-110">
          <img src={image} alt={name} className="rounded-xl" />
        </div>

        {/* Right: Product Details */}
        <div className="mt-15 mx-5 w-full">
          <h1 className="font-semibold text-4xl">{brand}</h1>
          <h1 className="mt-2 text-xl text-gray-500">{name}</h1>
          <h1 className="mt-5 text-md text-gray-900">{description}</h1>

          {/* Rating */}
          <div className="w-15 mt-5 bg-black/40 text-white text-sm px-2 py-1 rounded-lg flex items-center gap-1">
            <StarIcon fontSize="small" />
            {rating}
          </div>

          {/* Pricing */}
          <h1 className="mt-5">
            <span className="text-gray-950 font-bold">₹{price}</span>{" "}
            <span className="text-gray-500 line-through">₹{old_price}</span>{" "}
            <span className="text-red-500">({discountedPercentage}% OFF)</span>
          </h1>

          {/* Sizes */}
          <h1 className="my-5">Select Size</h1>
          <div className="flex items-center">
            {Object.keys(productDetail.variants).map((size) => (
              <div
                key={size}
                onClick={() => setSelectedSize(size)}
                className={`w-12 h-12 border rounded-full flex items-center justify-center font-semibold ml-2 cursor-pointer 
                  ${
                    selectedSize === size
                      ? "border-red-500 bg-red-400 text-white"
                      : "border-gray-400 hover:border-red-500 hover:bg-red-100"
                  }`}
              >
                <h1>{size}</h1>
              </div>
            ))}
          </div>

          {/* Inline message near size/add-to-cart */}
          {message && (
            <p
              className={`mt-2 text-sm font-medium ${
                messageType === "success" ? "text-green-600" : "text-red-600"
              }`}
            >
              {message}
            </p>
          )}

          {/* Add to Cart */}
          <div
            onClick={handleAddToCart}
            className={`my-8 p-4 rounded-xl flex justify-center items-center cursor-pointer 
              ${loading ? "bg-gray-400" : "bg-red-400 hover:bg-red-500"}`}
          >
            <h1 className="font-semibold text-2xl text-white">
              {loading ? "Adding..." : "Add to Cart"}
            </h1>
          </div>
        </div>
      </div>

      {/* Related Products */}
      <div className="mt-30">
        <h1 className="text-2xl font-semibold mb-4 ml-4">More Products</h1>
        <Products />
      </div>
    </div>
  );
};

export default ProductDetail;
