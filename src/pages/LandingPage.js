import React from 'react';
import { Box } from '@mui/material';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import HeroSection from '../sections/Hero';
import WinterCountdownTimer from '../components/WinterCountdownTimer';
import AboutSection from '../sections/AboutSection';
import FeaturesSection from '../sections/FeaturesSection';
import FAQSection from '../sections/FAQSection';
import ContactSection from '../components/ContactSection';
import Footer from '../components/Footer';

const LandingPage = () => {
  const { user } = useAuth();

  return (
    <Box sx={{ bgcolor: '#000000ff', minHeight: '100vh' }}>
      <Navbar user={user} />
      <HeroSection />
      <WinterCountdownTimer user={user} />
      <AboutSection />
      <FeaturesSection />
      <FAQSection />
      <ContactSection />
      <Footer />
    </Box>
  );
};

export default LandingPage;