import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="w-full bg-white shadow-sm border-b border-gray-200 fixed top-0 left-0 z-50">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 flex items-center justify-between h-16">
        {/* Left links */}
        <div className="flex items-center space-x-12">
          <Link to="/" className="text-gray-700 hover:text-blue-600 text-sm font-medium">Home</Link>
          <Link to="/buy" className="text-gray-700 hover:text-blue-600 text-sm font-medium">Buy</Link>
          <Link to="/rent" className="text-gray-700 hover:text-blue-600 text-sm font-medium">Rent</Link>
          <Link to="/sell" className="text-gray-700 hover:text-blue-600 text-sm font-medium">Sell</Link>
          {/*<Link to="/mortgage" className="text-gray-700 hover:text-blue-600 text-sm font-medium">Get a mortgage</Link>
          <Link to="/find-agent" className="text-gray-700 hover:text-blue-600 text-sm font-medium">Find an Agent</Link>*/}
        </div>
        {/* Center Logo */}
        <div>
          <img src="/kaif1.png" alt="Kaif-lol" className="h-12" />
        </div>
        {/* Right links */}
        <div className="flex items-center space-x-12">
          {/*<Link to="/manage-rentals" className="text-gray-700 hover:text-blue-600 text-sm font-medium">Manage Rentals</Link>*/}
          <Link to="/advertise" className="text-gray-700 hover:text-blue-600 text-sm font-medium">Advertise</Link>
          <Link to="/help" className="text-gray-700 hover:text-blue-600 text-sm font-medium">Help</Link>
          <Link to="/signin" className="text-gray-700 hover:text-blue-600 text-sm font-medium">Sign In</Link>
        </div>
      </div>
    </nav>

  );
}

export default Navbar;
