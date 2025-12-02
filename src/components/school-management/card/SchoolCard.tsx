"use client";

import { Props } from "@/interfaces/school.card.interface";
import React from "react";

export const SchoolCard: React.FC<Props> = ({
  school,
  onUpdate,
  onDelete,
  onAssign,
}) => {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden transform transition hover:scale-100 duration-300 border border-gray-100 relative">
      {/* Shape Background */}
      <div className="relative flex items-center justify-center p-6 bg-gray-50">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 64 64"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="absolute w-20 h-20 text-blue-100"
          style={{ zIndex: 0 }}
        >
          <path d="M32 4L2 20l30 16 30-16-30-16z" />
          <path d="M2 20v24l30 16 30-16V20" />
          <path d="M2 44l30-16 30 16" />
        </svg>
        <h2 className="text-2xl font-bold text-gray-800 relative z-10 truncate">
          {school.name}
        </h2>
      </div>

      {/* Content */}
      <div className="p-6 text-center">
        <ul className="space-y-3 mb-6 text-gray-700 text-sm">
          <li>
            <span className="font-semibold">Address:</span>{" "}
            {school.address.addressLine1}, {school.address.addressLine2},{" "}
            {school.address.city}, {school.address.state},{" "}
            {school.address.postalCode}, {school.address.country}
          </li>
          <li>
            <span className="font-semibold">Phone:</span> {school.phoneNumber}
          </li>
          <li>
            <span className="font-semibold">Email:</span> {school.email}
          </li>
          <li>
            <span className="font-semibold">Status:</span>{" "}
            <span
              className={`${
                school.status === "active"
                  ? "text-green-500"
                  : "text-red-500"
              } font-medium`}
            >
              {school.status.charAt(0).toUpperCase() + school.status.slice(1)}
            </span>
          </li>
        </ul>

        {/* Action Buttons */}
        <div className="flex flex-wrap justify-center gap-3">
          <button
            onClick={() => onUpdate(school._id)}
            className="px-7 py-2 cursor-pointer rounded-full border border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white transition"
          >
            Update
          </button>
          <button
            onClick={() => onDelete(school._id)}
            className="px-7 py-2 cursor-pointer rounded-full border border-red-500 text-red-500 hover:bg-red-500 hover:text-white transition"
          >
            Delete
          </button>
          <button
            onClick={() => onAssign(school._id)}
            disabled={school.status === "active"} 
            className={`px-7 py-2 rounded-full border transition
              ${
                school.status === "active"
                  ? "border-gray-300 text-gray-300 cursor-not-allowed"
                  : "border-green-500 text-green-500 hover:bg-green-500 hover:text-white cursor-pointer"
              }`}
          >
            Assign
          </button>
        </div>
      </div>
    </div>
  );
};
