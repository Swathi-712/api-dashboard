"use client";
import React from 'react';
import Card from '../components/Card';
import ImageBlock from '../components/ImageBlock';
import TextSection from '../components/TextSection';
import StatsBox from '../components/StatsBox';
import CTA from '../components/CTA';

export default function Page() {
  const handleClick = () => alert('Button clicked!');
  return (
    <div className="p-4 min-h-screen bg-white flex justify-center items-start">
      <Card title="Welcome">
        <div className="flex flex-col items-center">
          <ImageBlock src="https://picsum.photos/800/600" alt="Sample Image" caption="beautiful view" />
          <TextSection content="This is a sample text section for the dashboard." title="About" />
          <div className="flex space-x-4 mt-4">
            <StatsBox value="100" label="Users" />
            <StatsBox value="50" label="Posts" />
          </div>
          <CTA text="Learn More" onClick={handleClick} />
        </div>
      </Card>
    </div>
  );
}