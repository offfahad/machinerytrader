import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react";

const Header = () => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <header className="fixed top-0 left-0 w-full bg-white bg-opacity-70 backdrop-blur-sm shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        <h1
          onClick={() => navigate("/")}
          className="text-xl font-bold text-gray-800 hover:text-red-600 transition cursor-pointer"
        >
          Equipment Finder
        </h1>

        <nav className="hidden md:block">
          <ul className="flex space-x-6 text-gray-600">
            <li className="hover:text-red-600 cursor-pointer">Home</li>
            <li className="hover:text-red-600 cursor-pointer">About</li>
            <li className="hover:text-red-600 cursor-pointer">Contact</li>
          </ul>
        </nav>

        <button
          className="md:hidden text-gray-800"
          onClick={toggleMenu}
          aria-label="Toggle Menu"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {isOpen && (
        <nav className="md:hidden bg-white shadow-lg border-t border-gray-200">
          <ul className="flex flex-col space-y-4 py-4 px-6 text-gray-700">
            <li
              className="hover:text-red-600 cursor-pointer"
              onClick={() => {
                navigate("/");
                setIsOpen(false);
              }}
            >
              Home
            </li>
            <li
              className="hover:text-red-600 cursor-pointer"
              onClick={() => setIsOpen(false)}
            >
              About
            </li>
            <li
              className="hover:text-red-600 cursor-pointer"
              onClick={() => setIsOpen(false)}
            >
              Contact
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
};

export default Header;
