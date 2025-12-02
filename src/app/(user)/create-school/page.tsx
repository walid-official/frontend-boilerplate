'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { SchoolForm } from '@/components/school-management';
import { useGetUser } from '@/apis';
import { HOME_PATH } from '@/constants';

const CreateSchoolPage = () => {
  const router = useRouter();
  const { data: user, isLoading } = useGetUser();

  console.log(user)

  useEffect(() => {
    if (!isLoading && user) {
      // Check if user has admin or super_admin role
      const rolePermission = (user as any)?.role;
      if (rolePermission !== 'admin' && rolePermission !== 'super_admin') {
        // Redirect non-admin users to home
        router.push(HOME_PATH);
      }
    }
  }, [user, isLoading, router]);

  // Show loading state
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  // Check if user has permission
  const rolePermission = (user as any)?.role;
  if (rolePermission !== 'admin' && rolePermission !== 'super_admin') {
    return null; // Will redirect in useEffect
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-teal-50/30 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <SchoolForm />
      </div>
    </div>
  );
};

export default CreateSchoolPage;
