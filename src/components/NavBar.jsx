import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import axios from "axios";
import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { Base_Url } from "../constants";
import {
  setAllProducts,
  setCategoryProducts,
  setSelectedCategory,
} from "../store/productsSlice";
import { logoutUser } from "../store/userSlice";

export default function NavBar() {
  const { selectedCategory } = useSelector((state) => state.products);
  const user = useSelector((state) => state.user.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [avatarMenuOpen, setAvatarMenuOpen] = useState(false);

  const avatarRef = useRef(null); // 🔹 Ref for avatar dropdown

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (avatarRef.current && !avatarRef.current.contains(event.target)) {
        setAvatarMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Fetch all products on mount
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get(`${Base_Url}/allProducts`);
        const allProducts = res.data;

        dispatch(setAllProducts(allProducts));

        const categoryObj = {
          men: allProducts.filter((p) => p.category?.toLowerCase() === "men"),
          women: allProducts.filter(
            (p) => p.category?.toLowerCase() === "women"
          ),
          kids: allProducts.filter((p) => p.category?.toLowerCase() === "kids"),
        };
        dispatch(setCategoryProducts(categoryObj));
        dispatch(setSelectedCategory("all"));
      } catch (err) {
        console.error("Failed to fetch products:", err);
      }
    };

    fetchProducts();
  }, [dispatch]);

  const handleCategoryClick = (category) => {
    dispatch(setSelectedCategory(category));
    navigate("/");
    setMobileMenuOpen(false);
  };

  const getCategoryClass = (category) =>
    `hover:underline ${
      selectedCategory === category ? "font-bold underline" : ""
    }`;

  // const handleLogout = () => {
  //   dispatch(logoutUser());
  //   setAvatarMenuOpen(false);
  //   // navigate("/login");
  // };
  const handleLogout = async () => {
    try {
      await axios.post(
        `${Base_Url}/user-logout`,
        {},
        { withCredentials: true }
      );
      dispatch(logoutUser()); // Clear Redux state
      setAvatarMenuOpen(false);
      // navigate("/login");
    } catch (err) {
      console.error("Logout failed:", err.response?.data || err.message);
    }
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 border-b bg-white/40 backdrop-blur-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 relative">
          {/* Left Section */}
          <div className="flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded hover:opacity-80 bg-black/10 hover:bg-black/20"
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
            <Link to="/cart">
              <ShoppingCartOutlinedIcon className="text-black" />
            </Link>

            {!user ? (
              <button
                onClick={() => navigate("/login")}
                className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-lg transition"
              >
                Login
              </button>
            ) : (
              <div
                ref={avatarRef}
                className="relative flex items-center space-x-2 cursor-pointer"
              >
                {user.profilePic ? (
                  <img
                    src={user.profilePic}
                    alt="Profile"
                    className="w-10 h-10 rounded-full object-cover"
                    onClick={() => setAvatarMenuOpen(!avatarMenuOpen)}
                  />
                ) : (
                  <AccountCircleIcon
                    className="w-10 h-10"
                    onClick={() => setAvatarMenuOpen(!avatarMenuOpen)}
                  />
                )}
                <span
                  className="font-medium"
                  onClick={() => setAvatarMenuOpen(!avatarMenuOpen)}
                >
                  {user.name}
                </span>

                {avatarMenuOpen && (
                  <div className="absolute right-0 mt-12 w-40 bg-white rounded-lg shadow-lg p-2">
                    <Link
                      to="/profile"
                      className="block px-4 py-2 hover:bg-gray-200 rounded"
                      onClick={() => setAvatarMenuOpen(false)}
                    >
                      Profile
                    </Link>
                    <button
                      className="block w-full text-left px-4 py-2 hover:bg-gray-200 rounded"
                      onClick={handleLogout}
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden px-4 pb-4 space-y-2 bg-white/70 backdrop-blur-md">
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
