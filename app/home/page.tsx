"use client";
import React from 'react';
import Card from '../../components/Card';
import ImageBlock from '../../components/ImageBlock';
import TextSection from '../../components/TextSection';
import StatsBox from '../../components/StatsBox';
import CTA from '../../components/CTA';

export default function Home() {
  return (
    <div className="p-4 flex justify-center items-start min-h-screen bg-white">
      <Card title="Home">
        <div className="flex flex-col items-center">
          <ImageBlock src="https://picsum.photos/800/600" alt="Home Image" caption="" />
          <TextSection content="Welcome to Home" title="Info" />
          <CTA text="Home CTA" onClick={() => alert('Clicked!')} />
        </div>
      </Card>
    </div>
  );
}