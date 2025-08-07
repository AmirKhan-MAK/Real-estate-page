import React from "react";
export default function PropertyDetails({ property, onClose }) {
  if (!property) return null;
  return (
    <div className="fixed inset-0 z-40 bg-black/40 flex items-center justify-center">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-xl p-6 relative">
        <button
          className="absolute top-4 right-5 text-gray-500 text-2xl font-bold hover:text-gray-800"
          onClick={onClose}
        >×</button>
        <img src={property.image} alt={property.title} className="w-full h-56 object-cover rounded-lg mb-6" />
        <h2 className="text-2xl font-bold">{property.title}</h2>
        <p className="text-gray-600">{property.city}</p>
        <p className="text-blue-700 font-semibold text-lg mb-3">₹{property.price.toLocaleString()}</p>
        <p className="text-gray-700 mb-4">{property.description}</p>
      </div>
    </div>
  );
}
