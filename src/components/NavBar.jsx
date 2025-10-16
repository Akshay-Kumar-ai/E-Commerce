import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import axios from "axios";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { Base_Url } from "../constants";
// import { toggleDarkMode } from "../store/darkModeSlice";
import {
  setAllProducts,
  setCategoryProducts,
  setSelectedCategory,
} from "../store/productsSlice";
import { logoutUser } from "../store/userSlice"; // 👈 make sure you have this

export default function NavBar() {
  const darkMode = useSelector((state) => state.darkMode.value);
  const { selectedCategory } = useSelector((state) => state.products);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [avatarMenuOpen, setAvatarMenuOpen] = useState(false);

  // 🔹 Fetch all products once
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get(`${Base_Url}/allProducts`);
        const allProducts = res.data;

        // Save all products
        dispatch(setAllProducts(allProducts));

        // Build category-wise object
        const categoryObj = {
          men: allProducts.filter((p) => p.category?.toLowerCase() === "men"),
          women: allProducts.filter(
            (p) => p.category?.toLowerCase() === "women"
          ),
          kids: allProducts.filter((p) => p.category?.toLowerCase() === "kids"),
        };

        dispatch(setCategoryProducts(categoryObj)); // ✅ pass entire object
      } catch (err) {
        console.error("Failed to fetch products:", err);
      }
    };

    fetchProducts();
  }, [dispatch]);

  // 🔹 Handle category click
  const handleCategoryClick = (category) => {
    dispatch(setSelectedCategory(category));
    navigate("/"); // redirect to products page
    setMobileMenuOpen(false); // close mobile menu if open
  };

  // 🔹 Category button classes
  const getCategoryClass = (category) =>
    `hover:underline ${
      selectedCategory === category ? "font-bold underline" : ""
    }`;

  // 🔹 Handle Logout
  const handleLogout = () => {
    dispatch(logoutUser());
    setAvatarMenuOpen(false);
    navigate("/login");
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-colors duration-500 backdrop-blur-lg border-b ${
        darkMode ? "bg-black/40 border-white/20" : "bg-white/40 border-black/10"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 relative">
          {/* Left Section */}
          <div className="flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`md:hidden p-2 rounded hover:opacity-80 ${
                darkMode
                  ? "bg-white/10 hover:bg-white/20"
                  : "bg-black/10 hover:bg-black/20"
              }`}
            >
              ☰
            </button>

            <button
              onClick={() => handleCategoryClick("all")}
              className="ml-3 text-2xl font-bold tracking-wider bg-gradient-to-r from-purple-500 via-pink-500 to-red-800 text-transparent bg-clip-text"
            >
              MyShop
            </button>
          </div>

          {/* Center Section */}
          <div className="hidden md:flex space-x-6">
            <button
              onClick={() => handleCategoryClick("men")}
              className={getCategoryClass("men")}
            >
              Men
            </button>
            <button
              onClick={() => handleCategoryClick("women")}
              className={getCategoryClass("women")}
            >
              Women
            </button>
            <button
              onClick={() => handleCategoryClick("kids")}
              className={getCategoryClass("kids")}
            >
              Kids
            </button>
          </div>

          {/* Right Section */}
          <div className="flex items-center space-x-4">
            {/* <button
              onClick={() => dispatch(toggleDarkMode())}
              className={`p-2 rounded-full transition ${
                darkMode
                  ? "bg-white/10 hover:bg-white/20"
                  : "bg-black/10 hover:bg-black/20"
              }`}
            >
              {darkMode ? "🌞" : "🌙"}
            </button> */}
            <Link to="/cart">
              <ShoppingCartOutlinedIcon className="text-black-500" />
            </Link>

            {/* Avatar */}
            <div className="relative">
              <button
                onClick={() => setAvatarMenuOpen(!avatarMenuOpen)}
                className={`w-10 h-10 rounded-full overflow-hidden border-2 ${
                  darkMode ? "border-white/30" : "border-black/20"
                }`}
              >
                <img
                  src="https://i.pravatar.cc/40"
                  alt="user avatar"
                  className="w-full h-full object-cover"
                />
              </button>

              {avatarMenuOpen && (
                <div
                  className={`absolute right-0 mt-2 w-40 rounded-lg shadow-lg p-2 backdrop-blur-md ${
                    darkMode ? "bg-black/70" : "bg-white/70"
                  }`}
                >
                  <Link
                    to="/profile"
                    className={`block px-4 py-2 rounded ${
                      darkMode ? "hover:bg-white/10" : "hover:bg-black/10"
                    }`}
                    onClick={() => setAvatarMenuOpen(false)}
                  >
                    Profile
                  </Link>
                  <button
                    className={`block w-full text-left px-4 py-2 rounded ${
                      darkMode ? "hover:bg-white/10" : "hover:bg-black/10"
                    }`}
                    onClick={handleLogout}
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div
          className={`md:hidden px-4 pb-4 space-y-2 backdrop-blur-md ${
            darkMode ? "bg-black/70" : "bg-white/70"
          }`}
        >
          <button
            onClick={() => handleCategoryClick("men")}
            className="block py-2 hover:underline"
          >
            Men
          </button>
          <button
            onClick={() => handleCategoryClick("women")}
            className="block py-2 hover:underline"
          >
            Women
          </button>
          <button
            onClick={() => handleCategoryClick("kids")}
            className="block py-2 hover:underline"
          >
            Kids
          </button>
        </div>
      )}
    </nav>
  );
}
