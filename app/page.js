"use client";
import Image from "next/image";
import Link from "next/link";
import { useUserAuth } from "./_utils/auth-context";
import { redirect } from 'next/navigation';

export default function LandingPage() {
    // Use the useUserAuth hook to get the user object and the login and logout functions
    const { user, gitHubSignIn, firebaseSignOut } = useUserAuth();

    async function handleSignIn() {
        // Sign in to Firebase with GitHub authentication
        try {
            await gitHubSignIn();
        } catch (error) {
            console.log(error);
        }
        redirect('/home');
    }
    async function handleSignOut() {
        // Sign out of Firebase
        try {
            await firebaseSignOut();
        } catch (error) {
            console.log(error);
        }
    }
    return (
        <main className="bg-gray-600 max-w-sm w-full justify-self-center rounded-2xl border flex flex-col items-center p-4">
            <header>
                <h1 className="text-2xl font-serif underline my-4">Firebase Auth</h1>  
            </header>

            {
                user ? (
                    <section>
                        <div>
                            <p className="text-center">
                                Welcome, {user.displayName} ({user.email})
                                <Image
                                    src={user.photoURL}
                                    alt={`${user.displayName || 'User'}'s profile`}
                                    width={100}  // Required
                                    height={100} // Required
                                    className="rounded-full border border-gray-300 bg-gray-700 object-cover"
                                    priority={true}
                                    onError={(e) => {
                                        e.currentTarget.src = '/default-avatar.png';
                                    }}
                                />
                                <Link href="./main-page" className="hover:text-blue-300">Check out YomuKura</Link>
                            </p>
                        </div>
                        <div className="text-center mb-4">
                            <button 
                                onClick={handleSignOut} 
                                className="text-lg bg-blue-600 text-white rounded px-2 mt-4 hover:bg-blue-800" 
                                type="button">
                                Sign Out
                            </button>
                        </div>
                    </section>
                ) : (
                    <section className="text-center mb-4">
                        <button 
                        onClick={handleSignIn} 
                        className="text-lg bg-blue-600 text-white rounded px-2 mt-4 hover:bg-blue-800" 
                        type="button">
                            Sign In With Github
                        </button>
                    </section>
                )
            }
        </main>
    );
}