import React from "react";
import { FiPhone } from "react-icons/fi";

function BusinessCard({ image, name, title, phone }) {
  return (
    <div className="max-w-sm w-full bg-black rounded-2xl shadow p-6">
      <div className="flex items-center">
        <img
          src={image}
          alt="profile"
          className="h-20 w-20 rounded-full mb-10 object-cover border"
        />

        <div className="ml-8 flex flex-col">
          <h3 className="text-lg font-semibold text-amber-900">{name}</h3>
          <p className="text-sm text-amber-600">{title}</p>
        </div>
      </div>

      <a
        href={`tel:${phone}`}
        className="mt-3 inline-flex text-white items-center gap-2 text-sm px-3 py-1.5 rounded-full border border-amber-200 hover:bg-amber-200 hover:text-amber-700"
      >
        <FiPhone className="text-amber-700" />
        <span>{phone}</span>
      </a>
    </div>
  );
}

export default BusinessCard;
