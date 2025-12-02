"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { useGetSchoolById, useUpdateSchool } from "@/apis/school";

import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/ui/form";

import { Loader2, School } from "lucide-react";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";

// ------------------- ZOD SCHEMA -------------------
const updateSchoolSchema = z.object({
  name: z.string().min(1, "School name is required"),
  domain: z.string().min(1, "Domain is required"),
  phoneNumber: z.string().min(1, "Phone number is required"),
  email: z.string().email("Valid email is required"),
  address: z.object({
    addressLine1: z.string().min(1, "Address line 1 is required"),
    addressLine2: z.string().optional(),
    city: z.string().min(1, "City is required"),
    state: z.string().min(1, "State is required"),
    postalCode: z.string().min(1, "Postal code is required"),
    country: z.string().min(1, "Country is required"),
  }),
});

type UpdateSchoolType = z.infer<typeof updateSchoolSchema>;

// ------------------- COMPONENT -------------------
interface SchoolUpdateProps {
  schoolId: string;
}

export const UpdateSchoolForm = ({ schoolId }: SchoolUpdateProps) => {
  const router = useRouter();

  // Hook Form
  const form = useForm<UpdateSchoolType>({
    resolver: zodResolver(updateSchoolSchema),
    defaultValues: {
      name: "",
      domain: "",
      phoneNumber: "",
      email: "",
      address: {
        addressLine1: "",
        addressLine2: "",
        city: "",
        state: "",
        postalCode: "",
        country: "",
      },
    },
  });

  // Fetch school data
  const { data: schoolData, isLoading, refetch } = useGetSchoolById(schoolId);

  // Update mutation
  const updateSchoolMutation = useUpdateSchool();

  // Set default values when data loads
  useEffect(() => {
    if (schoolData) {
      form.reset({
        name: schoolData.name,
        domain: schoolData.domain,
        phoneNumber: schoolData.phoneNumber,
        email: schoolData.email,
        address: {
          addressLine1: schoolData.address?.addressLine1 || "",
          addressLine2: schoolData.address?.addressLine2 || "",
          city: schoolData.address?.city || "",
          state: schoolData.address?.state || "",
          postalCode: schoolData.address?.postalCode || "",
          country: schoolData.address?.country || "",
        },
      });
    }
  }, [schoolData, form]);

  // Submit Handler
  const onSubmit = (values: UpdateSchoolType) => {
    updateSchoolMutation.mutate(
      { id: schoolId, data: values },
      {
        onSuccess: async () => {
          toast.success("School updated successfully!");
          await refetch();
          router.push("/admin/dashboard");
        },
        onError: (err: any) =>
          toast.error(err?.message || "Failed to update school"),
      }
    );
  };

  // Loading State
  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-[50vh]">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="flex justify-center px-4 py-6">
      <Card className="w-full max-w-4xl shadow-md rounded-xl">
        <CardHeader className="flex flex-row items-center gap-2">
          <School size={22} />
          <CardTitle className="text-lg font-semibold">
            Update School Information
          </CardTitle>
        </CardHeader>

        <CardContent>
          <Form {...form}>
            <form
              className="space-y-8"
              onSubmit={form.handleSubmit(onSubmit)}
            >
              {/* Top info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* School name */}
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>School Name</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Green International School"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Domain */}
                <FormField
                  control={form.control}
                  name="domain"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Domain</FormLabel>
                      <FormControl>
                        <Input placeholder="greenvalley.edutech" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              {/* Row: phone + email */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* phone */}
                <FormField
                  control={form.control}
                  name="phoneNumber"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Phone Number</FormLabel>
                      <FormControl>
                        <Input placeholder="+8801712345676" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* email */}
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="contact@greenvalley.edu"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              {/* Address Card */}
              <Card className="border shadow-sm rounded-lg mt-2">
                <CardHeader>
                  <CardTitle className="text-sm font-medium">
                    Address Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Address line 1 + 2 */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="address.addressLine1"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Address Line 1</FormLabel>
                          <FormControl>
                            <Input placeholder="123 Main Street" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="address.addressLine2"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Address Line 2</FormLabel>
                          <FormControl>
                            <Input placeholder="Near Central Park" {...field} />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                  </div>

                  {/* City / State / Postal */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <FormField
                      control={form.control}
                      name="address.city"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>City</FormLabel>
                          <FormControl>
                            <Input placeholder="Dhaka" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="address.state"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>State</FormLabel>
                          <FormControl>
                            <Input placeholder="Dhaka" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="address.postalCode"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Postal Code</FormLabel>
                          <FormControl>
                            <Input placeholder="1206" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  {/* Country */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="address.country"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Country</FormLabel>
                          <FormControl>
                            <Input placeholder="Bangladesh" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Submit button */}
              <Button
                type="submit"
                className="w-full h-12 text-base font-semibold"
                disabled={updateSchoolMutation.isPending}
              >
                {updateSchoolMutation.isPending
                  ? "Updating..."
                  : "Update School"}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
};
