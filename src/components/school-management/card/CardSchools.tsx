"use client";

import { useGetAllSchools, useDeleteSchool } from "@/apis/school";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { SchoolCard } from "./SchoolCard";
import { AssignDrawer } from "../form";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

export const CardSchools = () => {
  const router = useRouter();
  const { data: schools, refetch } = useGetAllSchools();
  const { mutate: deleteSchool, isPending: isDeleting } = useDeleteSchool();

  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedSchoolId, setSelectedSchoolId] = useState<string | null>(null);

  // Open delete confirmation
  const openDeleteConfirm = (id: string) => {
    setDeleteId(id);
    setOpenDeleteDialog(true);
  };

  // Confirm delete
  const handleConfirmDelete = () => {
    if (!deleteId) return;
    deleteSchool(deleteId, {
      onSuccess: () => {
        setOpenDeleteDialog(false);
        setDeleteId(null);
        refetch();
      },
    });
  };

  // Open update page
  const handleUpdate = (schoolId: string) => {
    router.push(`/admin/school/update/${schoolId}`);
  };

  // Open assign drawer
  const handleAssign = (schoolId: string) => {
    setSelectedSchoolId(schoolId);
    setDrawerOpen(true);
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Schools</h1>

        <button
          onClick={() => router.push("/admin/school/create")}
          className="px-5 py-2 cursor-pointer rounded-full bg-green-500 text-white font-medium shadow hover:bg-green-600 transition"
        >
          + Create School
        </button>
      </div>

      {/* Schools List */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {schools?.map((school: any) => (
          <SchoolCard
            key={school._id}
            school={school}
            onUpdate={handleUpdate}
            onDelete={openDeleteConfirm}
            onAssign={handleAssign}
          />
        ))}
      </div>

      {/* ---------------- Delete Confirmation Dialog ---------------- */}
      <AlertDialog open={openDeleteDialog} onOpenChange={setOpenDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirm Delete</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this school? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>

          <AlertDialogFooter>
            <AlertDialogCancel disabled={isDeleting}>Cancel</AlertDialogCancel>

            <AlertDialogAction
              className="bg-red-600 hover:bg-red-700 text-white"
              disabled={isDeleting}
              onClick={handleConfirmDelete}
            >
              {isDeleting ? "Deleting..." : "Delete"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* ---------------- Assign Drawer ---------------- */}
      <AssignDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        schoolId={selectedSchoolId}
        refetch={refetch}
      />
    </div>
  );
};
