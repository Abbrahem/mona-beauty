import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import api from '../utils/api.js';
import Navbar from '../components/Navbar.js';
import Footer from '../components/Footer.js';
import ProductCard from '../components/ProductCard.js';

const Category = () => {
  const { name } = useParams();
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [filteredProducts, setFilteredProducts] = useState([]);

  useEffect(() => {
    api.get(`/products?category=${name}`)
      .then(res => {
        setProducts(res.data);
        setFilteredProducts(res.data);
      })
      .catch(err => console.log(err));
  }, [name]);

  useEffect(() => {
    if (search) {
      setFilteredProducts(products.filter(p => 
        p.name.toLowerCase().includes(search.toLowerCase())
      ));
    } else {
      setFilteredProducts(products);
    }
  }, [search, products]);

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 pt-28 pb-16">
        <h1 className="text-4xl font-playfair font-bold text-center mb-8 text-beauty-dark">
          {name}
        </h1>

        <input
          type="text"
          placeholder="Search in this category..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-beauty-pink mb-8"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProducts.map(product => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-16">
            <p className="text-2xl text-gray-500">No products found in this category</p>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default Category;
