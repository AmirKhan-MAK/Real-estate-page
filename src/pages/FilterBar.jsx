// src/pages/FilterBar.js
import React from "react";

export default function FilterBar(props) {
    return (
        <section className="w-full bg-gray-50 flex justify-center">
            <div className="w-full bg-white rounded-lg shadow flex flex-col md:flex-row md:items-center md:space-x-3 px-3 py-2 mt-0 border border-gray-200">
                {/* Search Input */}
                <div className="flex items-center w-full md:w-auto mb-2 md:mb-0">
                    <input
                        type="text"
                        placeholder="Address, neighborhood, city, ZIP"
                        className="..."
                        value={props.searchCity}
                        onChange={e => props.setSearchCity(e.target.value)}
                    />

                    <button
                        type="submit"
                        className="ml-2 bg-blue-600 text-white rounded-md px-4 py-2 font-bold text-sm hover:bg-blue-700 transition"
                    >
                        Search
                    </button>
                </div>
                {/* Dropdowns */}
                <div className="flex flex-wrap gap-2 w-full md:w-auto justify-center">
                    <select className="border border-gray-300 rounded-md px-3 py-2 text-gray-800 text-sm bg-white focus:outline-none" value={props.location} onChange={e => props.setLocation(e.target.value)}>
                        <option>Location</option>
                        <option>Indore</option>
                        <option>Dewas</option>
                        <option>Ujjain</option>
                        <option>Delhi</option>
                        <option>Mumbai</option>
                        <option>bangalore</option>
                    </select>
                    <select className="border border-gray-300 rounded-md px-3 py-2 text-gray-800 text-sm bg-white focus:outline-none" value={props.price} onChange={e => props.setPrice(e.target.value)}>
                        <option>Price</option>
                        <option>₹20L-₹50L</option>
                        <option>₹50L-₹1Cr</option>
                    </select>

                    <select className="border border-gray-300 rounded-md px-3 py-2 text-gray-800 text-sm bg-white focus:outline-none" value={props.homeType} onChange={e => props.setHomeType(e.target.value)}>
                        <option>Home Type</option>
                        <option>House</option>
                        <option>Apartment</option>
                    </select>

                    <button className="bg-blue-600 text-white rounded-md px-3 py-2 font-bold text-sm hover:bg-blue-700 transition ml-2">
                        Save search
                    </button>
                </div>
            </div>
        </section>
    );
}
