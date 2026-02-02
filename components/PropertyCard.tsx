import Link from "next/link";

interface PropertyCardProps {
  id: string;
  title: string;
  location: string;
  price: number;
  type: "Rent" | "Sale";
  image?: string;
  beds?: number;
  baths?: number;
}

export default function PropertyCard({
  id,
  title,
  location,
  price,
  type,
  image = "/property-placeholder.jpg",
  beds = 2,
  baths = 1,
}: PropertyCardProps) {
  return (
    <div className="bg-white rounded-xl shadow hover:shadow-lg transition duration-300 overflow-hidden border">
      
      {/* IMAGE SECTION */}
      <div className="relative">
        <img
          src={image}
          alt={title}
          className="w-full h-48 object-cover"
        />

        <span className="absolute top-2 left-2 bg-black text-white text-xs px-3 py-1 rounded">
          {type}
        </span>
      </div>

      {/* CONTENT */}
      <div className="p-4">
        <h3 className="font-semibold text-lg line-clamp-1">
          {title}
        </h3>

        <p className="text-gray-600 text-sm">
          {location}
        </p>

        <div className="flex items-center gap-4 text-sm text-gray-700 mt-2">
          <span>🛏 {beds} Beds</span>
          <span>🛁 {baths} Baths</span>
        </div>

        <p className="mt-2 font-bold text-xl text-green-700">
          ${price.toLocaleString()} {type === "Rent" ? "/ month" : ""}
        </p>

        <Link
          href={`/property/${id}`}
          className="mt-4 block text-center bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded w-full transition"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}
