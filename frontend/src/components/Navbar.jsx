import { useState } from "react";
import { motion } from "motion/react";
import { useDispatch, useSelector } from "react-redux";
import { BsCoin, BsRobot } from "react-icons/bs";
import { FaUserAstronaut } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { serverUrl } from "../App";
import { setUserData } from "../redux/userSlice";

function Navbar() {
  const { userData } = useSelector((state) => state.user);
  const [showCreditsPopup, setShowCreditsPopup] = useState(false);
  const [showUserPopup, setShowUserPopup] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await axios.get(`${serverUrl}/api/auth/logout`, { withCredentials: true });
      dispatch(setUserData(null));
      setShowUserPopup(false);
      navigate("/auth");
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  return (
    <div className="bg-[#f3f3f3] flex justify-center px-4 pt-6">
      <motion.div
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="w-full max-w-6xl bg-white rounded-3xl shadow-sm border border-gray-200 px-8 py-4 flex justify-between items-center relative"
      >
        <Link to="/" className="flex items-center gap-3 cursor-pointer">
          <div className="bg-black text-white p-2 rounded-lg">
            <BsRobot size={18} />
          </div>
          <h1 className="font-semibold text-lg text-black">preppilot-AI</h1>
        </Link>

        <div className="flex items-center gap-6 relative">
          <div className="relative">
            <button
              onClick={() => setShowCreditsPopup(!showCreditsPopup)}
              className="flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-full text-md hover:bg-gray-200 transition cursor-pointer"
            >
              <BsCoin size={20} />
              {userData?.credits ?? 0}
            </button>

            {showCreditsPopup && (
              <div className="absolute right-12.5 mt-3 w-64 bg-white border border-gray-200 rounded-xl p-5 z-50">
                <p className="text-gray-700 text-sm mb-4">Need more Credits to continue interviews?</p>
                <button
                  onClick={() => navigate("/pricing")}
                  className="w-full bg-black text-white py-2 rounded-lg text-sm cursor-pointer"
                >Buy More Credits
                </button>
              </div>
            )}
          </div>

          <div className="relative">
            <button
              onClick={() => setShowUserPopup(!showUserPopup)}
              className="w-9 h-9 bg-black text-white rounded-full flex items-center justify-center font-semibold cursor-pointer"
            >
              {userData?.name ? userData.name.charAt(0).toUpperCase() : <FaUserAstronaut size={18} />}
            </button>

            {showUserPopup && (
              <div className="absolute right-0 mt-3 w-48 bg-white border border-gray-200 rounded-xl p-4 z-50 shadow-sm">
                {userData ? (
                  <>
                    <p className="text-gray-800 font-medium text-sm truncate mb-3">{userData.name}</p>
                    <button
                      onClick={handleLogout}
                      className="w-full bg-black text-white py-2 rounded-lg text-sm cursor-pointer"
                    > <HioutlineLogout size={16} className="inline-block mr-2" />
                      Logout
                    </button>
                  </>
                ) : (
                  <button
                    onClick={() => {
                      setShowUserPopup(false);
                      navigate("/auth");
                    }}
                    className="w-full bg-black text-white py-2 rounded-lg text-sm cursor-pointer"
                  >
                    Sign In
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default Navbar;
