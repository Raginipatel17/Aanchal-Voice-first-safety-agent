
import { useState } from "react";
import { Settings } from "lucide-react";
import logo from "../assets/logo.png";
import PersonalSetting from "../pages/PersonalSetting";
import "../App.css";

export function Header() {
    const [slider, setSlider] = useState(false);

    return (
        <>
            <header className="sticky top-0 z-40 w-full bg-white border-b border-gray-200 shadow-sm">

                <div className="max-w-9xl mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="flex items-center justify-between h-20">

                        {/* Logo and Brand */}
                        <div className="flex items-center gap-3">

                            <img
                                src={logo}
                                alt="Aanchal Logo"
                                className="h-12 sm:h-14 w-auto object-contain"
                            />

                            <div className="hidden sm:block border-l border-gray-200 pl-3">
                                <p className="text-sm font-semibold text-gray-800">
                                    Personal Safety Assistant
                                </p>

                                <p className="text-xs text-gray-500 mt-0.5">
                                    Your safety, always within reach.
                                </p>
                            </div>

                        </div>

                        {/* Settings Button */}
                        <button
                            type="button"
                            onClick={() => setSlider(!slider)}
                            aria-label="Open personal settings"
                            aria-expanded={slider}
                            title="Personal Settings"
                            className="flex items-center gap-2
                                       px-3 sm:px-4 py-2.5
                                       rounded-xl border border-gray-200
                                       bg-white text-gray-700
                                       hover:bg-gray-50 hover:border-gray-300
                                       transition-all duration-200
                                       focus:outline-none focus:ring-2
                                       focus:ring-blue-500 focus:ring-offset-2 cursor-pointer"
                        >

                            <Settings
                                size={20}
                                strokeWidth={1.8}
                            />

                            <span className="hidden sm:inline text-sm font-medium">
                                Settings
                            </span>

                        </button>

                    </div>

                </div>

            </header>

            {/* Personal Settings Sidebar */}
            <PersonalSetting
                className={slider ? "sidebar-slider" : "sidebar-hidden"}
                closeSidebar={() => setSlider(false)}
            />
        </>
    );
}
