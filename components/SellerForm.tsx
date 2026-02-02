"use client"
import { useState } from "react";

export default function SellerForm() {
  const [formData, setFormData] = useState({
    title: "",
    type: "Sell",
    location: "",
    price: "",
    bedrooms: "",
    bathrooms: "",
    area: "",
    description: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Property Data:", formData);
    alert("Property Submitted Successfully!");
  };

  return (
    <div className="max-w-4xl mx-auto bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
      <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">
        List Your Property
      </h3>

      <form
        onSubmit={handleSubmit}
        className="grid md:grid-cols-2 gap-6"
      >
        {/* Title */}
        <div>
          <label className="block mb-2 text-sm font-medium text-gray-700">
            Property Title
          </label>
          <input
            name="title"
            onChange={handleChange}
            placeholder="e.g. Luxury Condo Downtown"
            className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            required
          />
        </div>

        {/* Type */}
        <div>
          <label className="block mb-2 text-sm font-medium text-gray-700">
            Listing Type
          </label>
          <select
            name="type"
            onChange={handleChange}
            className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          >
            <option value="Sell">Sell</option>
            <option value="Rent">Rent</option>
          </select>
        </div>

        {/* Location */}
        <div>
          <label className="block mb-2 text-sm font-medium text-gray-700">
            Location
          </label>
          <input
            name="location"
            onChange={handleChange}
            placeholder="City, Province"
            className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            required
          />
        </div>

        {/* Price */}
        <div>
          <label className="block mb-2 text-sm font-medium text-gray-700">
            Price (CAD)
          </label>
          <input
            name="price"
            type="number"
            onChange={handleChange}
            placeholder="Enter Price"
            className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            required
          />
        </div>

        {/* Bedrooms */}
        <div>
          <label className="block mb-2 text-sm font-medium text-gray-700">
            Bedrooms
          </label>
          <input
            name="bedrooms"
            type="number"
            onChange={handleChange}
            placeholder="Number of Bedrooms"
            className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        {/* Bathrooms */}
        <div>
          <label className="block mb-2 text-sm font-medium text-gray-700">
            Bathrooms
          </label>
          <input
            name="bathrooms"
            type="number"
            onChange={handleChange}
            placeholder="Number of Bathrooms"
            className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        {/* Area */}
        <div>
          <label className="block mb-2 text-sm font-medium text-gray-700">
            Area (sq.ft)
          </label>
          <input
            name="area"
            type="number"
            onChange={handleChange}
            placeholder="Property Area"
            className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        {/* Image Upload */}
        <div>
          <label className="block mb-2 text-sm font-medium text-gray-700">
            Property Images
          </label>
          <input
            type="file"
            multiple
            className="w-full border p-3 rounded-lg"
          />
        </div>

        {/* Description */}
        <div className="md:col-span-2">
          <label className="block mb-2 text-sm font-medium text-gray-700">
            Property Description
          </label>
          <textarea
            name="description"
            onChange={handleChange}
            placeholder="Write detailed description..."
            className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none h-32"
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="md:col-span-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 rounded-lg font-semibold hover:opacity-90 transition"
        >
          Submit Property
        </button>
      </form>
    </div>
  );
}

