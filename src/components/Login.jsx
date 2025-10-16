import axios from "axios";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Base_Url } from "../constants";
import { setUser } from "../store/userSlice";

export default function Login() {
  const darkMode = useSelector((state) => state.darkMode.value);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState("");
  const [emailId, setEmailId] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  // 🔹 Fetch current user on refresh
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axios.get(`${Base_Url}/user-profile`, {
          withCredentials: true,
        });
        dispatch(setUser(res.data)); // keep user in Redux
        // 🔹 Remove auto-navigation
        // navigate("/products");
      } catch (err) {
        console.log("Not logged in:", err.response?.data || err.message);
      }
    };
    fetchUser();
  }, [dispatch]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (isLogin) {
        // 🔹 LOGIN
        const res = await axios.post(
          `${Base_Url}/user-login`,
          { emailId, password },
          { withCredentials: true }
        );
        // alert("Login Successful ✅");

        // fetch user after login
        const userRes = await axios.get(`${Base_Url}/user-profile`, {
          withCredentials: true,
        });
        dispatch(setUser(userRes.data));
        navigate("/products"); // redirect to products
      } else {
        // 🔹 SIGNUP
        const res = await axios.post(
          `${Base_Url}/user-signup`,
          { name, emailId, password },
          { withCredentials: true }
        );
        // alert("Signup Successful ✅");

        // fetch user after signup
        const userRes = await axios.get(`${Base_Url}/user-profile`, {
          withCredentials: true,
        });
        dispatch(setUser(userRes.data));
        navigate("/products");
      }
    } catch (err) {
      console.error("Auth Error:", err.response?.data || err.message);
      alert(err.response?.data || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-16 flex flex-col items-center justify-center overflow-hidden">
      {/* Gradient Background */}
      <div
        className={`absolute inset-0 -z-10 animate-gradient bg-gradient-to-r
          ${
            darkMode
              ? "from-purple-900 via-black to-red-200"
              : "from-indigo-400 via-pink-200 to-purple-300"
          }
        `}
      ></div>

      {/* Glass Card */}
      <div
        className={`w-full max-w-md p-8 rounded-2xl shadow-xl transition
          ${
            darkMode
              ? "bg-white/10 backdrop-blur-lg border border-white/20 text-white"
              : "bg-black/20 backdrop-blur-lg border border-black/20 text-white"
          }
        `}
      >
        {/* Title */}
        <h2 className="text-2xl font-bold mb-6 text-center">
          {isLogin ? "Login" : "Create Account"}
        </h2>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full px-4 py-2 rounded-lg border border-white/20 bg-white/20 text-white placeholder-gray-300 focus:outline-none"
            />
          )}
          <input
            type="email"
            placeholder="Email"
            value={emailId}
            onChange={(e) => setEmailId(e.target.value)}
            required
            className="w-full px-4 py-2 rounded-lg border border-white/20 bg-white/20 text-white placeholder-gray-300 focus:outline-none"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full px-4 py-2 rounded-lg border border-white/20 bg-white/20 text-white placeholder-gray-300 focus:outline-none"
          />

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-2 rounded-lg font-semibold bg-gradient-to-r from-purple-500/70 to-pink-500/70 hover:from-purple-600/80 hover:to-pink-600/80 text-white transition"
          >
            {loading ? "Please wait..." : isLogin ? "Login" : "Sign Up"}
          </button>
        </form>

        {/* Toggle */}
        <p className="mt-6 text-center text-sm">
          {isLogin ? "Don’t have an account?" : "Already have an account?"}{" "}
          <button
            onClick={() => setIsLogin(!isLogin)}
            className="font-semibold underline text-blue-300"
          >
            {isLogin ? "Sign Up" : "Login"}
          </button>
        </p>
      </div>
    </div>
  );
}
