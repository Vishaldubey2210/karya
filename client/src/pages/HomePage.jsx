import { useState } from 'react';
import SeoHead from '../components/SeoHead.jsx';
import HeroSection from '../components/HeroSection.jsx';
import ShopSection from '../components/ShopSection.jsx';
import CategoriesSection from '../components/CategoriesSection.jsx';
import AboutSection from '../components/AboutSection.jsx';
import WhyChooseUsSection from '../components/WhyChooseUsSection.jsx';
import FaqSection from '../components/FaqSection.jsx';
import ContactSection from '../components/ContactSection.jsx';

export default function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [loadedProducts, setLoadedProducts] = useState([]);

  return (
    <>
      <SeoHead
        title="Nexora Store | Curated Electronics, Fashion & Home Essentials"
        description="Shop curated electronics, fashion, home essentials and accessories at Nexora Store. Discover quality products and an effortless shopping experience."
        path="/"
        includeSchemas
        products={loadedProducts}
      />
      <HeroSection />
      <ShopSection
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        onProductsLoaded={setLoadedProducts}
      />
      <CategoriesSection onSelectCategory={setSelectedCategory} />
      <AboutSection />
      <WhyChooseUsSection />
      <FaqSection />
      <ContactSection />
    </>
  );
}
