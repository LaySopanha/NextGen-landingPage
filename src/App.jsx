import React, { useEffect } from 'react';
import Layout from './components/Layout';
import HeroSection from './components/HeroSection';
import StorySection from './components/StorySection';
import DeviceShowcase from './components/DeviceShowcase';
import ServicesSection from './components/ServicesSection';
import BackgroundPattern from './components/BackgroundPattern';

function App() {
  return (
    <Layout>
      <BackgroundPattern />
      <HeroSection />
      <StorySection />
      <DeviceShowcase />
      <ServicesSection />
    </Layout>
  );
}

export default App;
