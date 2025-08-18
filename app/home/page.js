"use client";
import { useState, useEffect } from "react";
import BooksList from "./bookInfo";
import { useUserAuth } from "../_utils/auth-context";
import { useRouter } from "next/navigation";

export default function Page() {
    const { user, gitHubSignIn, firebaseSignOut } = useUserAuth();
    const router = useRouter();

    return (
        
        <main className="items-center space-y-4 p-4 w-2/3 mx-auto flex flex-row justify-between">
            {
                user ? (
                    <section>
                        <BooksList />
                    </section>
                ) : (
                    <section>
                        <p>You must be logged in to view this page</p>
                        <p className="text-center mt-4">
                            <Link href="/" className="text-blue-500 hover:underline">Go to Login</Link>
                        </p>
                    </section>
                )
            }
        </main>
    );
}