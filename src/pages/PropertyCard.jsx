export default function PropertyCard({ property }) {
  return (
    //<div className="border p-1 rounded">
    <div className="
      rounded-2xl shadow-xl bg-white/30
      ring-1 ring-white/40
      backdrop-blur-md
      border border-gray-200
      p-4
      flex flex-col
      items-left
      text-left
      transition
      hover:scale-105
      hover:shadow-2xl
      bg-gray-500
      bg-clip-padding
      backdrop-filter
      backdrop-blur-sm
      bg-opacity-10
      backdrop-saturate-100
      backdrop-contrast-100
       onClick={onClick}
    ">
      <img src={property.image} alt={property.title} className="w-full h-44 object-cover" />
      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-bold text-xl text-gray-800 mb-1">{property.title}</h3>
        <p className="text-gray-600 text-sm">{property.city}</p>
        <p className="mt-2 text-blue-600 text-lg font-semibold">₹{property.price.toLocaleString()}</p>
        <p className="text-xs text-gray-400 mt-1 flex-1">{property.description}</p>
        <button className="mt-4 w-full bg-blue-600 text-white rounded-md font-semibold py-2 hover:bg-blue-700 transition">
          View Details
        </button>
      </div>
    </div>
  );
}
