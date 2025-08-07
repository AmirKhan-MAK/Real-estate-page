import React, { useState } from "react";
import FilterBar from "./FilterBar";
import PropertyList from "./PropertyList";
import properties from "../data/propertiesData"; // Yahi import ho, yahi data use ho
//import PropertyDetails from "./PropertyDetails"; // Import new component
import PropertyDetails from "../components/PropertyDetails";


export default function Buy() {
    // --- FILTER STATES ---
    const [searchCity, setSearchCity] = useState("");
    const [location, setLocation] = useState("");
    const [price, setPrice] = useState("");
    const [homeType, setHomeType] = useState("");
    const [selectedProperty, setSelectedProperty] = useState(null);


    // --- FILTERING LOGIC ---
    const filtered = properties.filter((item) => {
        // Search input (partial match on city)
        const searchCityMatch =
            searchCity === "" || item.city.toLowerCase().includes(searchCity.toLowerCase());

        // Location dropdown (exact match)
        const locationMatch =
            location === "" || item.city.toLowerCase() === location.toLowerCase();

        // Home type dropdown (exact match)
        const homeTypeMatch =
            homeType === "" || item.type.toLowerCase() === homeType.toLowerCase();

        // Price range dropdown
        const priceMatch =
            price === "" ||
            (price === "₹20L-₹50L" && item.price >= 2000000 && item.price <= 5000000) ||
            (price === "₹50L-₹1Cr" && item.price > 5000000 && item.price <= 10000000);

        // Combine all filters
        return searchCityMatch && locationMatch && homeTypeMatch && priceMatch;
    });

    return (
        <>
            {/* Padding for fixed navbar */}
            <div className="pt-16"></div>

            {/* Filter/Search Bar */}
            <FilterBar
                searchCity={searchCity}
                setSearchCity={setSearchCity}
                location={location}
                setLocation={setLocation}
                price={price}
                setPrice={setPrice}
                homeType={homeType}
                setHomeType={setHomeType}
            />
 
            {/* Properties Card Grid */}
            <div className="px-18 py-4">
                <PropertyList properties={filtered} onPropertyClick={setSelectedProperty} />
            </div>

            {/* The details modal/drawer */}
            <PropertyDetails
                property={selectedProperty}
                onClose={() => setSelectedProperty(null)}
            />
        </>
    );
}
