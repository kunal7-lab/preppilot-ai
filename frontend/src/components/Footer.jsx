import React from "react";
import { BsRobot } from "react-icons/bs";

function Footer() {
    return (
        <div className="bg-[#f3f3f3] flex justify-center px-4 py-10">
            <div className="w-full max-w-6xl bg-white rounded-[24px] shadow-sm border border-gray-200 py-8 px-3 text-center">

                <div className="flex justify-center items-center gap-3 mb-3">
                    <div className="bg-black text-white p-2 rounded-lg">
                        <BsRobot size={16} />
                    </div>
                    <h2 className="font-semibold">PrepPilot AI</h2>
                </div>

                <p className="text-gray-500 text-sm max-w-xl mx-auto">
                    Prepare smarter with AI-powered mock interviews, personalized
                    feedback, and actionable insights to strengthen your technical
                    skills, communication, and interview confidence.
                </p>

                <div className="border-t border-gray-200 mt-6 pt-4">
                    <p className="text-xs text-gray-500">
                        © {new Date().getFullYear()} PrepPilot AI.
                        Developed by Kunal Pimpalkar.
                    </p>

                    <p className="text-xs text-gray-400 mt-1">
                        Released under the MIT License.
                    </p>
                </div>

            </div>
        </div>
    );
}

export default Footer;