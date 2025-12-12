import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api.js';
import Navbar from '../components/Navbar.js';
import Footer from '../components/Footer.js';

const categories = [
  { name: 'Protein', nameAr: 'بروتين' },
  { name: 'Keratin', nameAr: 'كفاير' },
  { name: 'Shampoo', nameAr: 'شامبو' },
  { name: 'Conditioner', nameAr: 'بلسم' },
  { name: 'Hair Cream', nameAr: 'حمام كريم' },
  { name: 'Serum', nameAr: 'سيرم' },
  { name: 'Oils', nameAr: 'زيوت' },
  { name: 'Ampoules', nameAr: 'امبولات' },
  { name: 'Anti Hair Loss', nameAr: 'وقف تساقط' },
  { name: 'Anti Dandruff', nameAr: 'شامبو القشره' }
];

const Home = () => {
  const [showAll, setShowAll] = useState(false);
  const [latestProduct, setLatestProduct] = useState(null);

  useEffect(() => {
    api.get('/products?limit=1')
      .then(res => setLatestProduct(res.data[0]))
      .catch(err => console.log(err));
  }, []);

  const displayedCategories = showAll ? categories : categories.slice(0, 6);

  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-[90vh] mt-20 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="/hero.jpg" 
            alt="Hero Background" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        </div>
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-playfair font-bold mb-5">
            MONA BEAUTY
          </h1>
          <p className="text-base sm:text-lg md:text-xl mb-8 max-w-2xl mx-auto">
            Premium Beauty Products for Your Perfect Look
          </p>
          <Link to="/products">
            <button className="relative bg-white text-beauty-pink px-12 py-4 rounded-full font-semibold text-lg overflow-hidden group">
              <span className="relative z-10 group-hover:text-white transition-colors duration-500">Shop Now</span>
              <span className="absolute inset-0 bg-beauty-pink transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></span>
              <span className="absolute inset-0 bg-beauty-pink transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-right"></span>
            </button>
          </Link>
        </div>
      </section>

      {/* Categories Section */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-4xl font-playfair font-bold text-center mb-12 text-beauty-dark">
          Our Categories
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {displayedCategories.map((category, index) => (
            <Link 
              key={index}
              to={`/category/${category.name}`}
              className="group"
            >
              <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="h-48 bg-gradient-to-br from-beauty-pink to-beauty-gold flex items-center justify-center">
                  <h3 className="text-3xl font-playfair font-bold text-white">
                    {category.name}
                  </h3>
                </div>
                <div className="p-6 text-center">
                  <p className="text-xl font-semibold text-beauty-dark">
                    {category.name}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
        
        <div className="text-center mt-8">
          {!showAll ? (
            <button 
              onClick={() => setShowAll(true)}
              className="bg-beauty-pink text-white px-8 py-3 rounded-lg font-semibold hover:bg-beauty-gold transition"
            >
              Show More
            </button>
          ) : (
            <button 
              onClick={() => setShowAll(false)}
              className="bg-beauty-dark text-white px-8 py-3 rounded-lg font-semibold hover:bg-beauty-pink transition"
            >
              Show Less
            </button>
          )}
        </div>
      </section>

      {/* About Section */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-lg text-center">
              <div className="w-16 h-16 bg-beauty-pink rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">Premium Quality</h3>
              <p className="text-gray-600">We offer only the best products for your hair care needs</p>
            </div>
            
            <div className="bg-white p-8 rounded-lg shadow-lg text-center">
              <div className="w-16 h-16 bg-beauty-gold rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">Expert Team</h3>
              <p className="text-gray-600">Our professional team ensures the best results</p>
            </div>
            
            <div className="bg-white p-8 rounded-lg shadow-lg text-center">
              <div className="w-16 h-16 bg-beauty-pink rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">Online Booking</h3>
              <p className="text-gray-600">Book your appointment online anytime</p>
            </div>
          </div>
        </div>
      </section>

      {/* Latest Product */}
      {latestProduct && (
        <section className="max-w-7xl mx-auto px-4 py-16">
          <h2 className="text-4xl font-playfair font-bold text-center mb-12 text-beauty-dark">
            Latest Product
          </h2>
          <Link to={`/product/${latestProduct._id}`} className="block max-w-md mx-auto">
            <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
              <img 
                src={latestProduct.images[0]} 
                alt={latestProduct.name}
                className="w-full h-64 object-cover"
              />
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-2">{latestProduct.name}</h3>
                <p className="text-beauty-pink text-xl font-bold">{latestProduct.price} EGP</p>
              </div>
            </div>
          </Link>
        </section>
      )}

      <Footer />
    </div>
  );
};

export default Home;
