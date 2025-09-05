import React, { useEffect, useState } from "react";
import { useLocation, useParams, useNavigate } from "react-router-dom";
import { fetchEquipmentById } from "../services/api";

const EquipmentDetailPage = () => {
  const { id } = useParams();
  const { state } = useLocation();
  const [equipment, setEquipment] = useState(state?.equipment || null);
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    if (!equipment) {
      const loadEquipment = async () => {
        const eq = await fetchEquipmentById(id);
        setEquipment(eq);
      };
      loadEquipment();
    }
  }, [id, equipment]);

  if (!equipment) {
    return <p className="text-center mt-10 text-gray-500">Loading...</p>;
  }

  const handlePrev = () => {
    setCurrentImage((prev) =>
      prev === 0 ? equipment.images.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setCurrentImage((prev) =>
      prev === equipment.images.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <div className="max-w-7xl mx-auto mt-16 px-6 grid grid-cols-1 lg:grid-cols-2 gap-10">
      {/* Left Side - Images */}
      <div className="relative">
        <img
          src={equipment.images[currentImage]}
          alt={equipment.title}
          className="w-full h-[450px] object-cover rounded-lg shadow-md"
        />

        {/* Prev/Next Buttons */}
        <button
          onClick={handlePrev}
          className="absolute left-2 top-1/2 -translate-y-1/2 bg-white p-2 rounded-full shadow hover:bg-gray-100"
        >
          ◀
        </button>
        <button
          onClick={handleNext}
          className="absolute right-2 top-1/2 -translate-y-1/2 bg-white p-2 rounded-full shadow hover:bg-gray-100"
        >
          ▶
        </button>

        {/* Thumbnails */}
        <div className="flex gap-3 mt-4 justify-center">
          {equipment.images.map((img, index) => (
            <img
              key={index}
              src={img}
              onClick={() => setCurrentImage(index)}
              alt={`${equipment.title} ${index}`}
              className={`w-20 h-20 object-cover rounded-md cursor-pointer border-2 ${
                currentImage === index ? "border-blue-600" : "border-gray-200"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Right Side - Details */}
      <div className="sticky top-24 self-start bg-white rounded-lg shadow p-6">
        <h1 className="text-3xl font-bold mb-3">{equipment.title}</h1>
        <p className="text-gray-600 mb-6">{equipment.description}</p>

        {/* Price */}
        <div className="mb-6">
          <span className="text-gray-500">Price:</span>
          <p className="text-2xl font-bold text-blue-600">
            ${equipment.price.toLocaleString()}
          </p>
        </div>

        {/* Specs */}
        <h3 className="font-semibold text-lg mb-3">Specifications</h3>
        <div className="grid grid-cols-2 gap-3 mb-6">
          <div>
            <p className="text-gray-500">Year</p>
            <p>{equipment.year}</p>
          </div>
          <div>
            <p className="text-gray-500">Hours</p>
            <p>{equipment.hours}</p>
          </div>
          <div>
            <p className="text-gray-500">Location</p>
            <p>{equipment.location}</p>
          </div>
        </div>

        <div className="space-y-2">
          {Object.entries(equipment.specifications).map(([key, value]) => {
            const formattedKey = key.charAt(0).toUpperCase() + key.slice(1);
            return (
              <div
                key={key}
                className="flex justify-between border-b pb-1 text-sm"
              >
                <span className="text-gray-500">{formattedKey}:</span>
                <span className="font-medium">{value}</span>
              </div>
            );
          })}
        </div>

        {/* Actions */}
        <div className="mt-6 flex gap-3">
          <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold">
            Contact Seller
          </button>
          <button className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-6 py-3 rounded-lg font-semibold">
            Save
          </button>
        </div>
      </div>
    </div>
  );
};

export default EquipmentDetailPage;
