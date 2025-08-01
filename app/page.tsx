"use client";
import React from 'react';
import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();

  return (
    <div className="p-4 flex flex-col items-center min-h-screen bg-white">
      <h1 className="text-2xl font-bold mb-4">API Dashboard</h1>
      <div className="space-x-4">
        <button onClick={() => router.push('/welcome')} className="px-4 py-2 bg-blue-500 text-white rounded">
          Welcome
        </button>
        <button onClick={() => router.push('/home')} className="px-4 py-2 bg-blue-500 text-white rounded">
          Home
        </button>
        <button onClick={() => router.push('/about')} className="px-4 py-2 bg-blue-500 text-white rounded">
          About
        </button>
      </div>
    </div>
  );
}