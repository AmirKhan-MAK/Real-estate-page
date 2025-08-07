/*import PropertyCard from "./PropertyCard";

export default function PropertyList({ properties }) {
  return (
    <div className="grid gap-8 grid-cols-[repeat(auto-fit,minmax(280px,1fr))]">
      {properties.map(item => (
        <PropertyCard key={item.id} property={item} />
      ))}
    </div>
  );
}*/

import PropertyCard from "./PropertyCard";

export default function PropertyList({ properties, onPropertyClick }) {
  return (
    <div className="grid gap-8 grid-cols-[repeat(auto-fit,minmax(280px,1fr))]">
      {properties.map(item => (
        <PropertyCard
          key={item.id}
          property={item}
          onClick={() => onPropertyClick?.(item)}
        />
      ))}
    </div>
  );
}
