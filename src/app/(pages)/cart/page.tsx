import { apiServices } from "@/services/api";
import InnerCart from "./InnerCart";
import React from "react";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { redirect } from "next/navigation";

export default async function Cart() {
    const session = await getServerSession(authOptions);
    if (!session?.accessToken) {
        redirect("/auth/signin");
    }
    const response = await apiServices.getUserCart(session.accessToken);

    return (
        <div className="bg-orange-50">
            <div className="container mx-auto px-4 py-8">
                <InnerCart cartData={response} />
            </div>
        </div>

    );
}
