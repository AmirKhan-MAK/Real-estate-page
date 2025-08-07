import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
//import Footer from "./components/Footer";

import Home from "./pages/Home";
import Buy from "./pages/Buy";
//import Listings from "./pages/Listings";
//import PropertyDetails from "./pages/PropertyDetails";
//import Contact from "./pages/Contact";
//import About from "./pages/About";

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar />

        {/* Main content */}
        <main className="flex-grow bg-gray-100">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/buy" element={<Buy />} />
            {/*<Route path="/listings" element={<Listings />} />
            <Route path="/property/:id" element={<PropertyDetails />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/about" element={<About />} />*/}
          </Routes>

        </main>

        {/*<Footer />*/}
      </div>
    </Router>
  );
}

export default App;
