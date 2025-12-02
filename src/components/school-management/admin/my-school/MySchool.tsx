"use client";

import React from "react";
import { useGetMySchool } from "@/apis/school";
import { useRouter } from "next/navigation";

// shadcn
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import {
  Building,
  Mail,
  Phone,
  Globe,
  BadgeCheck,
  Clock,
  Edit3,
  MapPin,
  AlertCircle,
} from "lucide-react";

export const MySchool = () => {
  const router = useRouter();
  const { data: school, isLoading: schoolLoading } = useGetMySchool();

  if (schoolLoading) {
    return (
      <div className="flex justify-center items-center min-h-[80vh]">
        <div className="animate-pulse flex flex-col items-center">
          <div className="h-8 w-48 bg-slate-200 rounded-md mb-4"></div>
          <div className="h-4 w-64 bg-slate-200 rounded-md"></div>
        </div>
      </div>
    );
  }

  if (!school) {
    return (
      <div className="flex justify-center mt-10 text-slate-600">
        No school found for this user.
      </div>
    );
  }

  const handleUpdateSchool = () => {
    router.push(`/admin/my-school/${school._id}`);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-slate-50 to-blue-50">
      <Card className="max-w-3xl w-full bg-white rounded-xl border border-slate-100 shadow-xl overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-green-700 to-green-800 text-white px-8 py-6">
          <div className="flex items-center justify-between">
            {/* School Name */}
            <div>
              <CardTitle className="text-2xl font-bold">{school.name}</CardTitle>
              <p className="text-green-100 mt-1 flex items-center">
                <Building className="h-4 w-4 mr-2" /> Educational Institution
              </p>
            </div>

            {/* Status Icon */}
            <div
              className={`p-2 rounded-full ${
                school.status === "active" ? "bg-green-500/20" : "bg-red-500/20"
              }`}
            >
              {school.status === "active" ? (
                <BadgeCheck className="h-8 w-8 text-green-300" />
              ) : (
                <AlertCircle className="h-8 w-8 text-red-300" />
              )}
            </div>
          </div>
        </div>

        {/* Main Content */}
        <CardContent className="p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* ---------------- ADDRESS ---------------- */}
            <div className="bg-slate-50 p-5 border rounded-lg hover:border-blue-200 transition">
              <h3 className="text-sm font-semibold text-slate-500 mb-3 flex items-center">
                <MapPin className="h-4 w-4 mr-2" /> Address
              </h3>

              <p className="text-slate-800">
                {school.address?.addressLine1 || "N/A"}
                {school.address?.addressLine2 && (
                  <> , {school.address.addressLine2}</>
                )}
                {school.address?.city && <> , {school.address.city}</>}
                {school.address?.state && <> , {school.address.state}</>}
                {school.address?.postalCode && <> {school.address.postalCode}</>}
              </p>
            </div>

            {/* ---------------- CONTACT ---------------- */}
            <div className="bg-slate-50 p-5 border rounded-lg hover:border-blue-200 transition">
              <h3 className="text-sm font-semibold text-slate-500 mb-3">
                Contact Information
              </h3>

              <div className="space-y-2">
                <p className="flex items-center text-slate-800">
                  <Mail className="h-4 w-4 mr-2 text-blue-500" />
                  <a
                    href={`mailto:${school.email}`}
                    className="hover:text-blue-600 transition"
                  >
                    {school.email}
                  </a>
                </p>

                <p className="flex items-center text-slate-800">
                  <Phone className="h-4 w-4 mr-2 text-blue-500" />
                  <a
                    href={`tel:${school.phoneNumber}`}
                    className="hover:text-blue-600 transition"
                  >
                    {school.phoneNumber}
                  </a>
                </p>
              </div>
            </div>

            {/* ---------------- DOMAIN ---------------- */}
            <div className="bg-slate-50 p-5 border rounded-lg hover:border-blue-200 transition">
              <h3 className="text-sm font-semibold text-slate-500 mb-3 flex items-center">
                <Globe className="h-4 w-4 mr-2" /> Domain
              </h3>

              <a
                href={`https://${school.domain}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center text-blue-600 hover:text-blue-800 transition"
              >
                {school.domain}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 ml-1"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                  />
                </svg>
              </a>
            </div>

            {/* ---------------- STATUS ---------------- */}
            <div className="bg-slate-50 p-5 border rounded-lg hover:border-blue-200 transition">
              <h3 className="text-sm font-semibold text-slate-500 mb-3">
                Status
              </h3>

              <span
                className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                  school.status === "active"
                    ? "bg-green-100 text-green-800"
                    : "bg-red-100 text-red-800"
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full mr-2 ${
                    school.status === "active"
                      ? "bg-green-500"
                      : "bg-red-500"
                  }`}
                ></span>
                {school.status === "active" ? "Active" : "Inactive"}
              </span>
            </div>
          </div>

          {/* Update Button */}
          <Button
            onClick={handleUpdateSchool}
            className="w-full h-12 bg-green-600 hover:bg-green-700 text-white flex items-center justify-center shadow-md"
          >
            <Edit3 className="h-5 w-5 mr-2" />
            Update School Information
          </Button>
        </CardContent>

        {/* Footer */}
        <div className="px-8 py-4 bg-slate-50 border-t text-sm text-slate-500 flex flex-col sm:flex-row justify-between">
          <span className="flex items-center">
            <Clock className="h-4 w-4 mr-1" />
            Created:{" "}
            {new Date(school.createdAt).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </span>

          <span className="flex items-center mt-2 sm:mt-0">
            <Clock className="h-4 w-4 mr-1" />
            Updated:{" "}
            {new Date(school.updatedAt).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </span>
        </div>
      </Card>
    </div>
  );
};
