import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="pt-16 bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="relative w-full h-80 md:h-96 flex items-center justify-center bg-gray-100 overflow-hidden">
          {/* Background image */}
          <img
            src="/abcd99.webp"
            alt="Hero"
            className="absolute inset-0 w-full h-full object-cover"
            style={{ zIndex: 1 }}
          />
          {/* Overlay */}
          <div className="absolute inset-0 bg-black bg-opacity-30" style={{ zIndex: 2 }} />
          {/* Centered text and search bar */}
          <div className="relative z-10 flex flex-col items-center justify-center w-full px-4">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 text-center drop-shadow ">
              Agents. Tours.<br></br> Loans. Homes.
            </h1>
            <form className="flex w-full max-w-md">
              <input
                className="flex-1 rounded-l-md border-0 focus:ring-2 focus:ring-blue-600 px-4 py-2 outline-none"
                type="text"
                placeholder="Enter an address, neighborhood, city, or ZIP code"
              />
              <button
                type="submit"
                className="bg-blue-600 text-white rounded-r-md px-5 font-semibold hover:bg-blue-700 transition"
              >
                Search
              </button>
            </form>
          </div>
        </div>

      </header>

      {/* Quick Action Cards — 2nd Screenshot Style */}
      <section className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-5 py-10">
        {/* Buy a home */}
        <div className="border border-gray-200 bg-white rounded-xl flex flex-col items-center text-center py-20 px-1 hover:shadow-md transition ">
          <img src="/buy-icon.webp" alt="Buy" className="h-12 mb-6" />
          <h2 className="text-xl font-bold mb-2">Buy a home</h2>
          <p className="text-black-500 mb-6 text-sm text-center ">
            Find your place with an immersive photo experience and the most listings.
          </p>
          <Link
            to="/buy"
            className="px-5 py-2 rounded border border-blue-700 text-blue-700 font-semibold hover:bg-blue-50 transition"
          >
            Browse homes
          </Link>
        </div>
        {/* Sell a home */}
        <div className="border border-gray-200 bg-white rounded-xl flex flex-col items-center text-center py-20 px-6 hover:shadow-md transition">
          <img src="/sell-icon.webp" alt="Sell" className="h-12 mb-4" />
          <h2 className="text-xl font-bold mb-2">Sell a home</h2>
          <p className="text-gray-500 mb-6 text-sm">
            We help you navigate a successful sale at every step.
          </p>
          <Link
            to="/sell"
            className="px-5 py-2 rounded border border-blue-700 text-blue-700 font-semibold hover:bg-blue-50 transition"
          >
            See your options
          </Link>
        </div>
        {/* Rent a home */}
        <div className="border border-gray-200 bg-white rounded-xl flex flex-col items-center text-center py-20 px-6 hover:shadow-md transition">
          <img src="/Rent-icon.webp" alt="Rent" className="h-12 mb-4" />
          <h2 className="text-xl font-bold mb-2">Rent a home</h2>
          <p className="text-gray-500 mb-6 text-sm">
            Enjoy a seamless renting experience from shopping, to applying, to paying rent.
          </p>
          <Link
            to="/rent"
            className="px-5 py-2 rounded border border-blue-700 text-blue-700 font-semibold hover:bg-blue-50 transition"
          >
            Find rentals
          </Link>
        </div>
      </section>



      {/* Recommended & Popular Homes Showcase */}
      <section className="max-w-7xl mx-auto px-4 py-8">
        <h2 className="text-2xl font-bold mb-6">Homes For You</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {/* Home Card 1 */}
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <img src="/house5.jpg" alt="Home 1" className="w-full h-66 object-cover" />
            <div className="p-4">
              <h3 className="font-bold text-lg text-gray-800">$699,000</h3>
              <p className="text-gray-500 text-sm">3 bds | 2 ba | 1,560 sqft | Pearl River, NY</p>
              <p className="text-xs text-gray-400 mt-1">Backyard oasis</p>
              <Link to="/listing/359-orangeburg-road" className="text-blue-600 text-sm font-semibold mt-2 inline-block">
                View details
              </Link>
            </div>
          </div>
          {/* Home Card 2 */}
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <img src="/house2.jpg" alt="Home 2" className="w-full h-66 object-cover" />
            <div className="p-4">
              <h3 className="font-bold text-lg text-gray-800">$530,000</h3>
              <p className="text-gray-500 text-sm">3 bds | 2 ba | 1,187 sqft | Pearl River, NY</p>
              <p className="text-xs text-gray-400 mt-1">Spacious bedrooms</p>
              <Link to="/listing/133-carroll-st" className="text-blue-600 text-sm font-semibold mt-2 inline-block">
                View details
              </Link>
            </div>
          </div>
          {/* Home Card 3 */}
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <img src="/house3.jpg" alt="Home 3" className="w-full h-66 object-cover" />
            <div className="p-4">
              <h3 className="font-bold text-lg text-gray-800">$609,000</h3>
              <p className="text-gray-500 text-sm">4 bds | 2 ba | 1,476 sqft | Pearl River, NY</p>
              <p className="text-xs text-gray-400 mt-1">12 days on Zillow</p>
              <Link to="/listing/89-secor-blvd" className="text-blue-600 text-sm font-semibold mt-2 inline-block">
                View details
              </Link>
            </div>
          </div>
          {/* Home Card 4 */}
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <img src="/house4.jpg" alt="Home 4" className="w-full h-66 object-cover" />
            <div className="p-4">
              <h3 className="font-bold text-lg text-gray-800">$600,000</h3>
              <p className="text-gray-500 text-sm">3 bds | 2 ba | 1,417 sqft | Pearl River, NY</p>
              <p className="text-xs text-gray-400 mt-1">3D Tour</p>
              <Link to="/listing/10-mountain-view" className="text-blue-600 text-sm font-semibold mt-2 inline-block">
                View details
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* About & Call to Action */}
      <section className="max-w-3xl mx-auto px-4 py-10 text-center">
        <h3 className="text-lg font-semibold mb-2">About Zillow's Recommendations</h3>
        <p className="text-gray-500 text-sm">
          Recommendations are based on your location and search activity, such as the homes you've viewed and the filters you've used. We use this information to bring similar homes to your attention, so you don’t miss out.
        </p>
      </section>

      {/* BuyAbility Section */}
      <section className="bg-gray-100 py-10">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between">
          {/* Info Card */}
          <div className="bg-white shadow-md rounded-lg p-6 w-full md:w-2/5 mb-6 md:mb-0">
            <h4 className="font-bold text-xl mb-2 text-blue-700">Find homes you can afford with BuyAbility<sup>SM</sup></h4>
            <p className="text-gray-500 text-sm mb-4">
              Answer a few questions. We'll highlight homes you’re likely to qualify for.
            </p>
            <Link
              to="/buyability"
              className="bg-blue-600 text-white rounded px-5 py-3 hover:bg-blue-700 font-semibold"
            >
              Let's get started
            </Link>
          </div>
          {/* Affordable Homes Showcase */}
          <div className="flex-1 flex gap-5 justify-center">
            <div className="bg-white rounded-lg shadow w-60">
              <img src="/afod1.jpg" alt="Affordable Home 1" className="w-full h-32 object-cover" />
              <div className="p-3">
                <span className="text-xs bg-orange-100 text-orange-600 px-2 py-1 rounded-full mb-2 inline-block">
                  Within BuyAbility
                </span>
                <p className="text-gray-700 text-sm">3 bd | 2 ba | Family-friendly</p>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow w-60">
              <img src="/affordable2.jpg" alt="Affordable Home 2" className="w-full h-32 object-cover" />
              <div className="p-3">
                <span className="text-xs bg-orange-100 text-orange-600 px-2 py-1 rounded-full mb-2 inline-block">
                  Within BuyAbility
                </span>
                <p className="text-gray-700 text-sm">4 bd | 3 ba | Great location</p>
              </div>
            </div>
            {/* Add more cards as needed */}
          </div>
        </div>
      </section>
    </div>
  );
}
