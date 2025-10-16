import axios from "axios";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
// import p1_img from "../assets/Frontend_Assets/product_1.png";
import { Base_Url } from "../constants";
import { setUser } from "../store/userSlice"; // ✅ Import Redux Action

const Profile = () => {
  const { user, isAuthenticated } = useSelector((state) => state.user);
  const [wantsToSell, setWantsToSell] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  if (!isAuthenticated || !user) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <h2 className="text-xl font-semibold text-gray-700 mb-4">
          You are not logged in
        </h2>
        <button
          onClick={() => navigate("/login")}
          className="px-6 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition"
        >
          Please Login
        </button>
      </div>
    );
  }

  const { name, emailId, isSeller, createdAt, _id } = user;

  const handleBecomeSeller = async () => {
    if (!wantsToSell) {
      alert("Please tick the checkbox first!");
      return;
    }

    try {
      const response = await axios.post(`${Base_Url}/become-seller`, {
        userId: _id,
      });

      // ✅ Update Redux Store
      dispatch(setUser(response.data.data));
      alert("You are now a Seller!");
    } catch (error) {
      console.error(error);
      alert("Failed to enable selling");
    }
  };

  return (
    <div className="flex flex-col gap-6 rounded-xl p-6 shadow-md bg-gradient-to-r from-indigo-200 to-purple-300 hover:shadow-lg transition relative max-w-lg mx-auto mt-10">
      {/* Profile Image & Info */}
      <div className="flex gap-6">
        {/* <div className="w-32 h-32 border-2 border-purple-400 rounded-full shadow-lg overflow-hidden">
          <img src={p1_img} alt={name} className="w-full h-full object-cover" />
        </div> */}

        <div className="flex flex-col justify-center flex-1">
          <h1 className="text-xl font-bold text-gray-900">{name}</h1>
          <p className="text-gray-700 text-sm">{emailId}</p>

          {isSeller && (
            <span className="mt-3 px-3 py-1 rounded-md text-sm font-medium bg-green-100 text-green-600">
              Seller
            </span>
          )}

          <p className="text-xs text-gray-500 mt-3">
            Joined on {new Date(createdAt).toLocaleDateString()}
          </p>

          {/* ✅ Add Your Product Button for Sellers */}
          {isSeller && (
            <button
              onClick={() => navigate("/add-product")}
              className="mt-4 w-full py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
            >
              Add Your Product
            </button>
          )}
        </div>
      </div>

      {/* ✅ Become Seller Section */}
      {!isSeller && (
        <div className="mt-4 p-4 bg-white/40 rounded-lg shadow-inner">
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={wantsToSell}
              onChange={() => setWantsToSell(!wantsToSell)}
              className="w-5 h-5"
            />
            <label className="text-gray-800 font-medium">
              I want to start selling products
            </label>
          </div>
          <button
            onClick={handleBecomeSeller}
            className="mt-3 w-full py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition"
          >
            Enable Selling
          </button>
        </div>
      )}
    </div>
  );
};

export default Profile;
