"use client";

import React, { useState } from "react";
import { useGetUserRoleQuery } from "@/apis";
import { ClassroomForm } from "../form/ClassroomForm";
import { toast } from "react-toastify";

// ShadCN imports
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2 } from "lucide-react";
import { useGetAllClassrooms,useCreateClassroom } from "@/apis/classrooms";

export const ClassRoomCard = () => {
  const [openCreate, setOpenCreate] = useState(false);
  const [openJoin, setOpenJoin] = useState(false);
  const [selectedClassroom, setSelectedClassroom] = useState<any>(null);

  const { data: classroomsData, refetch, isLoading, isError } =
    useGetAllClassrooms();
  const classrooms = classroomsData || [];

  const { mutateAsync: createClassroom, isPending: isCreating } =
    useCreateClassroom();

  const { data: role, isLoading: roleLoading } = useGetUserRoleQuery();

  const [joinCode, setJoinCode] = useState("");

  // ----- Create Classroom -----
  const handleSubmitCreate = async (values: any) => {
    try {
      await createClassroom(values);
      toast.success("Classroom created successfully!");
      setOpenCreate(false);
      refetch();
    } catch (err: any) {
      toast.error(err?.response?.data?.message || "Failed to create classroom");
    }
  };

  // ----- Open join dialog -----
  const handleOpenJoin = (classroom: any) => {
    setSelectedClassroom(classroom);
    setOpenJoin(true);
  };

  // ----- Join Submit -----
  const handleSubmitJoin = async () => {
    toast.info("Join classroom API not implemented yet");
  };

  // ----- Loading -----
  if (isLoading || roleLoading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex justify-center items-center min-h-[60vh] text-red-500">
        Failed to load classrooms
      </div>
    );
  }

  const isAdmin = role === "admin" || role === "super_admin";
  const isStudent = role === "student";

  return (
    <div className="p-6 flex justify-center items-start min-h-[80vh]">
      <Card className="w-full max-w-5xl shadow-xl rounded-2xl">
        <CardHeader className="flex flex-row justify-between items-center">
          <CardTitle className="text-xl font-bold">
            Classroom Management
          </CardTitle>

          {isAdmin && (
            <Button
              onClick={() => setOpenCreate(true)}
              className="rounded-lg px-5"
            >
              + Create Classroom
            </Button>
          )}
        </CardHeader>

        <CardContent>
          {classrooms.length === 0 ? (
            <p className="text-gray-600">
              No classrooms found.{" "}
              {isAdmin && "Create the first classroom to get started."}
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {classrooms.map((item: any) => (
                <Card
                  key={item._id}
                  className="rounded-xl shadow-md border p-4"
                >
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="font-semibold">{item.name}</h3>
                    {isStudent && (
                      <Button
                        size="sm"
                        onClick={() => handleOpenJoin(item)}
                      >
                        Join
                      </Button>
                    )}
                  </div>

                  <p className="text-gray-600 text-sm">📘 Subject: {item.subject}</p>
                  <p className="text-gray-600 text-sm">🏫 Class: {item.class}</p>

                  {isAdmin && item.code && (
                    <p className="text-gray-600 text-sm">🔑 Code: {item.code}</p>
                  )}
                </Card>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* ====================== CREATE CLASSROOM DIALOG ====================== */}
      {isAdmin && (
        <Dialog open={openCreate} onOpenChange={setOpenCreate}>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>Create Classroom</DialogTitle>
              <DialogDescription>
                Fill out the form below to create a new classroom.
              </DialogDescription>
            </DialogHeader>

            <ClassroomForm
              onSubmit={handleSubmitCreate}
              submitting={isCreating}
            />

            <DialogFooter>
              <Button variant="outline" onClick={() => setOpenCreate(false)}>
                Cancel
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}

      {/* ====================== JOIN CLASSROOM DIALOG ====================== */}
      {isStudent && selectedClassroom && (
        <Dialog open={openJoin} onOpenChange={setOpenJoin}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>
                Join Classroom: {selectedClassroom.name}
              </DialogTitle>
              <DialogDescription>
                Enter the classroom code to join.
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-3">
              <Label>Class Code</Label>
              <Input
                placeholder="Enter class code"
                value={joinCode}
                onChange={(e) => setJoinCode(e.target.value)}
              />
            </div>

            <DialogFooter className="mt-4">
              <Button variant="outline" onClick={() => setOpenJoin(false)}>
                Cancel
              </Button>
              <Button onClick={handleSubmitJoin}>Join</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
};
