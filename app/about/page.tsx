"use client";
import React from 'react';
import Card from '../../components/Card';
import ImageBlock from '../../components/ImageBlock';
import TextSection from '../../components/TextSection';
import StatsBox from '../../components/StatsBox';
import CTA from '../../components/CTA';

export default function About() {
  return (
    <div className="p-4 flex justify-center items-start min-h-screen bg-white">
      <Card title="About">
        <div className="flex flex-col items-center">
          <ImageBlock src="https://picsum.photos/800/600" alt="About Image" caption="" />
          <TextSection content="About Us" title="Details" />
          <StatsBox value="100" label="Users" />
        </div>
      </Card>
    </div>
  );
}