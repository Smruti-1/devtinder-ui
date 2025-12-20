import React, { useState } from "react";
import { useSelector } from "react-redux";

const Navbar = () => {
  const user = useSelector((store) => store.user);
  const [open, setOpen] = useState(false);

  return (
    <div className="w-full h-16 bg-slate-600 flex items-center justify-between px-8">
      
      {/* Left */}
      <h1 className="text-xl font-bold text-white">
        DevTinder
      </h1>

      {/* Right */}
      {user && (
        <div className="flex items-center gap-4 relative">
          
          <p className="text-white text-sm">
            Welcome, {user.firstName}
          </p>

          {/* Avatar */}
          <img
            src={user.photoUrl}
            alt="User"
            className="w-10 h-10 rounded-full cursor-pointer border border-white"
            onClick={() => setOpen(!open)}
          />

          {/* Dropdown (CLICK ONLY) */}
          {open && (
            <div className="absolute right-0 top-14 bg-white shadow-lg rounded-md w-40">
              <ul className="text-sm text-gray-700">
                <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                  Profile
                </li>
                <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                  Settings
                </li>
                <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                  Logout
                </li>
              </ul>
            </div>
          )}

        </div>
      )}
    </div>
  );
};

export default Navbar;
