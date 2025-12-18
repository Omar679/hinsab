import React from 'react';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import About from '../components/About';
import FeaturedProducts from '../components/FeaturedProducts';
import Testimonials from '../components/Testimonials';
import Contact from '../components/Contact';

function Home() {
  return (
    <main>
      <Hero />
      {/* <About /> */}
      <FeaturedProducts />
      {/* <Testimonials /> */}
      <Contact />
    </main>
  );
}

export default Home;
