import React from "react";
import { useNavigate } from "react-router-dom";
export default function CategoryCard({ name, image }) {
  const navigate = useNavigate();

  return (
    <div
      className="rounded-xl overflow-hidden shadow hover:scale-105 transition bg-white"
      onClick={() => {
        navigate("/category/" + name);
      }}
    >
      <div className="w-full h-40 md:h-48">
        <img src={image} alt={name} className="w-full h-full object-cover" />
      </div>

      {/* Text */}
      <div className="p-3 text-center font-semibold">{name}</div>
    </div>
  );
}
