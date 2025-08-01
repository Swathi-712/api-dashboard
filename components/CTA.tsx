"use client";
import React, { useState } from 'react';

interface CTAProps {
  text: string;
  onClick: () => void;
}

export default function CTA({ text, onClick }: CTAProps) {
  const [clicks, setClicks] = useState(0);

  return (
    <button
      onClick={() => {
        onClick();
        setClicks(clicks + 1);
      }}
      className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-200"
    >
      {text} (Clicked {clicks} times)
    </button>
  );
}