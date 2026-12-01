"use client"

import CartContextProvider from "@/contexts/cartContext";
import { AuthProvider } from "@/contexts/authContext";
import { Toaster } from 'react-hot-toast'

export default function Providers({ children }: { children: React.ReactNode }) {
    return (
        <AuthProvider>
            <CartContextProvider>
                {children}
                <Toaster />
            </CartContextProvider>
        </AuthProvider>
    );
}
