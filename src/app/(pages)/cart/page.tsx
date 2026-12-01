"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { LoadingSpinner } from "@/components/shared/LoadingSpinner";
import { useAuth } from "@/contexts/authContext";
import { GetUserCartResponse } from "@/interfaces/cart";
import { apiServices } from "@/services/api";
import InnerCart from "./InnerCart";

export default function CartPage() {
  const router = useRouter();
  const { accessToken, isLoaded } = useAuth();
  const [cartData, setCartData] = useState<GetUserCartResponse | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!isLoaded) return;
    if (!accessToken) {
      router.replace("/auth/signin");
      return;
    }

    let isActive = true;
    apiServices.getUserCart(accessToken)
      .then((response) => {
        if (isActive) setCartData(response);
      })
      .catch(() => {
        if (isActive) setError(true);
      });

    return () => {
      isActive = false;
    };
  }, [accessToken, isLoaded, router]);

  if (!isLoaded || (!cartData && !error)) {
    return (
      <div className="container mx-auto flex min-h-[300px] items-center justify-center px-4 py-8">
        <LoadingSpinner />
      </div>
    );
  }

  if (!accessToken) return null;

  if (error || !cartData) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <p className="text-red-500">Unable to load your cart. Please try again.</p>
        <button
          className="mt-4 rounded-md bg-orange-500 px-4 py-2 text-white hover:bg-orange-600"
          onClick={() => window.location.reload()}
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="bg-orange-50">
      <div className="container mx-auto px-4 py-8">
        <InnerCart cartData={cartData} />
      </div>
    </div>
  );
}
