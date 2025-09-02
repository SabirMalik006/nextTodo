"use client";
import Link from "next/link";

export default function SignupPage() {
  return (
    <main className="flex flex-col items-center justify-center h-screen bg-green-100">
     <div className="border border-gray-500 p-10 rounded-2xl " >
     <h1 className="text-3xl font-bold mb-4 text-center">Sign Up</h1>
      <form className="flex flex-col gap-4 w-64">
        <input type="text" placeholder="Name" className="border px-3 py-2 rounded-2xl" />
        <input type="email" placeholder="Email" className="border px-3 py-2 rounded-2xl" />
        <input type="password" placeholder="Password" className="border px-3 py-2 rounded-2xl" />
        <button type="submit" className="bg-green-600 text-white py-2 rounded-2xl transform hover:scale-105  ease-in-out duration-300">Sign Up</button>
      </form>
      <p className="mt-4">
        Already have an account? <Link href="/login" className="text-blue-500">Login</Link>
      </p>
     </div>
    </main>
  );
}
