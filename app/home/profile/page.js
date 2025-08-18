"use client";
import Image from "next/image";
import Link from "next/link";
import { useUserAuth } from "../../_utils/auth-context";

export default function Profile() {
    const { user, gitHubSignIn, firebaseSignOut } = useUserAuth();

    return (
        <main className="w-full h-full justify-items-center pt-5">
            {
                user ? (
                    <section>
                        <div className=" bg-neutral-900 text-center mb-4 border-amber-50 border p-4 rounded">
                            <div className="flex flex-row items-center justify-center space-x-4 mt-2">
                                <Image src={user.photoURL} alt="User's Profile Photo" className="w-25 justify-self-center border-1 bg-gray-700" />
                                <p className="text-lg text-white mt-2 max-w-xs">Username: {user.displayName} </p>
                                <p className="text-lg text-white mt-2 max-w-xs">Email: {user.email} </p>
                            </div>
                            <button 
                                onClick={firebaseSignOut} 
                                className="text-lg bg-blue-600 text-white rounded px-2 mt-4 hover:bg-blue-800" 
                                type="button">
                                Sign Out
                            </button>
                        </div>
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