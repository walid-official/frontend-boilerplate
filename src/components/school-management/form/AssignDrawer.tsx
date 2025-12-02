"use client";

import React, { useEffect, useState } from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerDescription,
  DrawerFooter,
} from "@/components/ui/drawer";

import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/ui/form";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue,
} from "@/components/ui/select";

import { AssignDrawerProps } from "@/interfaces/AssignDrawer.interface";
import { useAssignAdminUser, useGetAllFilerUsers } from "@/apis";

/* ---------------- ZOD SCHEMAS ---------------- */
const existingUserSchema = z.object({
  userId: z.string().min(1, "User is required"),
  name: z.string().optional(),
  email: z.string().optional(),
  number: z.string().optional(),
  password: z.string().min(1, "Password is required"),
});

const newUserSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Valid email is required"),
  number: z.string().min(1, "Number is required"),
  password: z.string().min(1, "Password is required"),
});

/* ------------------------------------------------ */

export const AssignDrawer: React.FC<AssignDrawerProps> = ({
  open,
  onClose,
  schoolId,
  refetch,
}) => {
  const [activeTab, setActiveTab] = useState("existing");

  const { data: users = [] } = useGetAllFilerUsers({ enabled: open });
  const createAssignAdminUser = useAssignAdminUser();

  /* ---------- Forms ---------- */
  const existingForm = useForm<z.infer<typeof existingUserSchema>>({
    resolver: zodResolver(existingUserSchema),
    defaultValues: {
      userId: "",
      name: "",
      email: "",
      number: "",
      password: "",
    },
  });

  const newForm = useForm<z.infer<typeof newUserSchema>>({
    resolver: zodResolver(newUserSchema),
    defaultValues: {
      name: "",
      email: "",
      number: "",
      password: "",
    },
  });

  /* ---------- Auto-fill existing user ---------- */
  const handleUserSelect = (userId: string) => {
    const user = users.find((u: any) => u._id === userId);
    if (user) {
      existingForm.setValue("name", user.name);
      existingForm.setValue("email", user.email);
      existingForm.setValue("number", user.number);
      existingForm.setValue("password", "");
    }
  };

  /* ---------- Submit logic for both tabs ---------- */
  const handleSubmitExisting = (values: any) => {
    createAssignAdminUser.mutate(
      { ...values, schoolId },
      {
        onSuccess: () => {
          existingForm.reset();
          onClose();
          refetch();
        },
      }
    );
  };

  const handleSubmitNew = (values: any) => {
    createAssignAdminUser.mutate(
      { ...values, schoolId },
      {
        onSuccess: () => {
          newForm.reset();
          onClose();
          refetch();
        },
      }
    );
  };

  return (
    <Drawer open={open} onOpenChange={onClose}>
      <DrawerContent className="max-w-md ml-auto border-l p-4">
        <DrawerHeader>
          <DrawerTitle>Assign School to Admin User</DrawerTitle>
          <DrawerDescription>
            Choose an existing user or create a new one.
          </DrawerDescription>
        </DrawerHeader>

        <Tabs
          value={activeTab}
          onValueChange={setActiveTab}
          className="w-full mt-2"
        >
          <TabsList className="grid grid-cols-2 w-full">
            <TabsTrigger value="existing">Active User</TabsTrigger>
            <TabsTrigger value="new">New User</TabsTrigger>
          </TabsList>

          {/* ---------------- EXISTING USER TAB ---------------- */}
          <TabsContent value="existing" className="mt-4">
            <Form {...existingForm}>
              <form
                onSubmit={existingForm.handleSubmit(handleSubmitExisting)}
                className="space-y-4"
              >
                {/* Select User */}
                <FormField
                  control={existingForm.control}
                  name="userId"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Select User</FormLabel>
                      <Select
                        onValueChange={(value) => {
                          field.onChange(value);
                          handleUserSelect(value);
                        }}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Choose user" />
                          </SelectTrigger>
                        </FormControl>

                        <SelectContent>
                          {users.map((u: any) => (
                            <SelectItem key={u._id} value={u._id}>
                              {u.name} ({u.email})
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Disabled Fields */}
                <FormField
                  control={existingForm.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Full Name</FormLabel>
                      <FormControl>
                        <Input {...field} disabled />
                      </FormControl>
                    </FormItem>
                  )}
                />

                <FormField
                  control={existingForm.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email</FormLabel>
                      <FormControl>
                        <Input {...field} disabled />
                      </FormControl>
                    </FormItem>
                  )}
                />

                <FormField
                  control={existingForm.control}
                  name="number"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Number</FormLabel>
                      <FormControl>
                        <Input {...field} disabled />
                      </FormControl>
                    </FormItem>
                  )}
                />

                {/* Password */}
                <FormField
                  control={existingForm.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Password</FormLabel>
                      <FormControl>
                        <Input
                          type="password"
                          placeholder="Enter password"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button
                  type="submit"
                  className="w-full"
                  disabled={createAssignAdminUser.isPending}
                >
                  {createAssignAdminUser.isPending
                    ? "Assigning..."
                    : "Assign"}
                </Button>
              </form>
            </Form>
          </TabsContent>

          {/* ---------------- NEW USER TAB ---------------- */}
          <TabsContent value="new" className="mt-4">
            <Form {...newForm}>
              <form
                onSubmit={newForm.handleSubmit(handleSubmitNew)}
                className="space-y-4"
              >
                <FormField
                  control={newForm.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Full Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter full name" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={newForm.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter email" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={newForm.control}
                  name="number"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Number</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter phone number" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={newForm.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Password</FormLabel>
                      <FormControl>
                        <Input
                          type="password"
                          placeholder="Enter password"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button
                  type="submit"
                  className="w-full"
                  disabled={createAssignAdminUser.isPending}
                >
                  {createAssignAdminUser.isPending
                    ? "Assigning..."
                    : "Assign User"}
                </Button>
              </form>
            </Form>
          </TabsContent>
        </Tabs>

        <DrawerFooter />
      </DrawerContent>
    </Drawer>
  );
};
