'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import React, { useEffect } from 'react';

export default function GoogleAuthCallbackPage() {
  const params = useSearchParams();
  const router = useRouter();

  useEffect(() => {
    const accessToken = params.get("accessToken");
    const refreshToken = params.get("refreshToken");

    if (accessToken) {
      localStorage.setItem("access_token", accessToken);
      document.cookie = `access_token=${accessToken}; path=/`;
    }

    if (refreshToken) {
      localStorage.setItem("refresh_token", refreshToken);
      document.cookie = `refresh_token=${refreshToken}; path=/`;
    }

    // Redirect to homepage
    router.replace("/");
  }, [params, router]);

  return (
    <div className="flex h-screen w-full items-center justify-center">
      <p className="text-lg font-medium">Signing you in...</p>
    </div>
  );
}
