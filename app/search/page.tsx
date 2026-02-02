"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, MapPin, SlidersHorizontal, RotateCcw } from "lucide-react";

export default function PropertyFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [filters, setFilters] = useState({
    location: searchParams.get("location") || "",
    type: searchParams.get("type") || "buy",
    priceRange: searchParams.get("priceRange") || "",
    bedrooms: searchParams.get("bedrooms") || "",
    sort: searchParams.get("sort") || "",
  });

  useEffect(() => {
    setFilters({
      location: searchParams.get("location") || "",
      type: searchParams.get("type") || "buy",
      priceRange: searchParams.get("priceRange") || "",
      bedrooms: searchParams.get("bedrooms") || "",
      sort: searchParams.get("sort") || "",
    });
  }, [searchParams]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value,
    });
  };

  const handleSearch = () => {
    const query = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value) query.append(key, value);
    });
    router.push(`/search?${query.toString()}`);
  };

  const resetFilters = () => {
    setFilters({
      location: "",
      type: "buy",
      priceRange: "",
      bedrooms: "",
      sort: "",
    });
    router.push("/search");
  };

  // COMMON CLASS FOR INPUTS & SELECTS
  const inputClass =
    "w-full p-4 border rounded-2xl bg-gray-50 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-blue-500 shadow-sm transition hover:shadow-md appearance-none";

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">

      {/* HEADER */}
      <div className="max-w-6xl mx-auto text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900">
          Find Your Dream Property
        </h1>
        <p className="mt-2 text-gray-600 text-lg">
          Search MLS listings for buying or renting across Canada.
        </p>
      </div>

      {/* FILTER CARD */}
      <div className="max-w-6xl mx-auto bg-white p-8 rounded-3xl shadow-xl border border-gray-100">

        {/* Filters Header */}
        <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
          <div className="flex items-center gap-3">
            <SlidersHorizontal className="text-blue-600" />
            <h3 className="text-2xl font-semibold text-gray-800">
              Property Filters
            </h3>
          </div>
          <button
            onClick={resetFilters}
            className="flex items-center gap-1 text-sm text-gray-600 hover:text-red-600 transition"
          >
            <RotateCcw size={16} />
            Reset All
          </button>
        </div>

        {/* FILTER GRID */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">

          {/* Location */}
          <div className="relative md:col-span-2">
            <MapPin className="absolute left-4 top-4 text-gray-400" size={18} />
            <input
              name="location"
              value={filters.location}
              onChange={handleChange}
              placeholder="City, Province or Postal Code"
              className={inputClass + " pl-11"}
            />
          </div>

          {/* Buy / Rent */}
          <select
            name="type"
            value={filters.type}
            onChange={handleChange}
            className={inputClass + " text-gray-900"}
          >
            <option value="buy" disabled className="text-gray-400">Select Type</option>
            <option value="buy">Buy</option>
            <option value="rent">Rent</option>
          </select>

          {/* Price Range */}
          <select
            name="priceRange"
            value={filters.priceRange}
            onChange={handleChange}
            className={inputClass + " text-gray-900"}
          >
            <option value="" disabled className="text-gray-400">Select Price Range</option>
            <option value="0-1000">$0 - $1,000</option>
            <option value="1000-2000">$1,000 - $2,000</option>
            <option value="2000-5000">$2,000 - $5,000</option>
            <option value="5000-10000">$5,000 - $10,000</option>
            <option value="10000+">$10,000+</option>
          </select>

          {/* Bedrooms */}
          <select
            name="bedrooms"
            value={filters.bedrooms}
            onChange={handleChange}
            className={inputClass + " text-gray-900"}
          >
            <option value="" disabled className="text-gray-400">Bedrooms</option>
            <option value="1">1+</option>
            <option value="2">2+</option>
            <option value="3">3+</option>
            <option value="4">4+</option>
            <option value="5">5+</option>
          </select>

          {/* Sort */}
          <select
            name="sort"
            value={filters.sort}
            onChange={handleChange}
            className={inputClass + " md:col-span-2 text-gray-900"}
          >
            <option value="" disabled className="text-gray-400">Sort By</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
            <option value="newest">Newest Listings</option>
          </select>
        </div>

        {/* ACTION BUTTONS */}
        <div className="mt-6 flex justify-end gap-3 flex-wrap">
          <button
            onClick={resetFilters}
            className="flex items-center gap-2 border border-gray-300 text-gray-700 px-6 py-3 rounded-2xl hover:bg-gray-100 transition font-medium"
          >
            Clear
          </button>

          <button
            onClick={handleSearch}
            className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-2xl hover:bg-blue-700 transition font-medium shadow-md hover:shadow-lg"
          >
            <Search size={18} />
            Search Properties
          </button>
        </div>
      </div>

      {/* INFO FOOTER */}
      <div className="max-w-6xl mx-auto text-center mt-12 text-gray-600 text-sm">
        MLSFinder © 2026 | Your trusted Canadian real estate platform
      </div>

    </div>
  );
}
