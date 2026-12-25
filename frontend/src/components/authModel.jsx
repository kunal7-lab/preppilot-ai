import { useEffect } from "react";
import { useSelector } from "react-redux";
import { FaTimes } from "react-icons/fa";
import Auth from "../pages/Auth";

function AuthModel({ onclose }) {
    const { userData } = useSelector((state) => state.user);

    useEffect(() => {
        if (userData) {
            onclose();
        }
    }, [userData, onclose]);

    return (
        <div className="fixed inset-0  z-999 flex items-center justify-center bg-black/10 backdrop-blur-sm px-4">
            <div className="relative w-full max-w-md">
                <button
                    type="button"
                    onClick={onclose}
                    className="absolute top-2 right-2 z-10 text-gray-500 hover:text-black text-xl"
                    aria-label="Close"
                >
                    <FaTimes size={18} />
                </button>
                <Auth isModel={true} />
            </div>
        </div>
    );
}

export default AuthModel;