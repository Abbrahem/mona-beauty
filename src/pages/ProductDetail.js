import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import api from '../utils/api.js';
import Navbar from '../components/Navbar.js';
import Footer from '../components/Footer.js';
import ProductCard from '../components/ProductCard.js';
import { useCart } from '../context/CartContext.js';
import Swal from 'sweetalert2';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [showDesc, setShowDesc] = useState(false);
  const [showUsage, setShowUsage] = useState(false);
  const { addToCart } = useCart();

  useEffect(() => {
    api.get(`/products/${id}`)
      .then(res => {
        setProduct(res.data);
        return api.get('/products');
      })
      .then(res => {
        const related = res.data.filter(p => p._id !== id).slice(0, 4);
        setRelatedProducts(related);
      })
      .catch(err => console.log(err));
  }, [id]);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    Swal.fire({
      icon: 'success',
      title: 'Added to Cart!',
      timer: 2000,
      showConfirmButton: false
    });
  };

  const handleCheckout = () => {
    addToCart(product, quantity);
    navigate('/checkout');
  };

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-beauty-pink mb-4"></div>
          <p className="text-xl font-semibold text-gray-700">Loading product details...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 pt-28 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Images */}
          <div>
            <img 
              src={product.images[selectedImage]} 
              alt={product.name}
              className="w-full h-96 object-cover rounded-lg mb-4"
            />
            <div className="grid grid-cols-4 gap-2">
              {product.images.map((img, index) => (
                <img
                  key={index}
                  src={img}
                  alt={`${product.name} ${index + 1}`}
                  onClick={() => setSelectedImage(index)}
                  className={`w-full h-24 object-cover rounded-lg cursor-pointer ${
                    selectedImage === index ? 'border-4 border-beauty-pink' : ''
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Details */}
          <div>
            <h1 className="text-4xl font-playfair font-bold mb-4">{product.name}</h1>
            <p className="text-beauty-pink text-3xl font-bold mb-6">{product.price} EGP</p>

            {/* Description Dropdown */}
            <div className="mb-4">
              <button
                onClick={() => setShowDesc(!showDesc)}
                className="w-full flex justify-between items-center bg-gray-100 p-4 rounded-lg"
              >
                <span className="font-semibold text-lg">Description</span>
                <svg className={`w-6 h-6 transform ${showDesc ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {showDesc && (
                <div className="p-4 bg-gray-50 rounded-b-lg">
                  <p className="text-gray-700">{product.description}</p>
                </div>
              )}
            </div>

            {/* Usage Dropdown */}
            <div className="mb-6">
              <button
                onClick={() => setShowUsage(!showUsage)}
                className="w-full flex justify-between items-center bg-gray-100 p-4 rounded-lg"
              >
                <span className="font-semibold text-lg">How to Use</span>
                <svg className={`w-6 h-6 transform ${showUsage ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {showUsage && (
                <div className="p-4 bg-gray-50 rounded-b-lg">
                  <p className="text-gray-700">{product.usage}</p>
                </div>
              )}
            </div>

            {/* Sold Out Badge */}
            {product.soldOut && (
              <div className="mb-6 bg-red-100 border-2 border-red-500 rounded-lg p-4 text-center">
                <span className="text-red-600 text-2xl font-bold">SOLD OUT</span>
              </div>
            )}

            {/* Quantity */}
            {!product.soldOut && (
              <div className="flex items-center gap-4 mb-6">
                <span className="font-semibold text-lg">Quantity:</span>
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 bg-gray-200 rounded-lg font-bold hover:bg-gray-300"
                >
                  -
                </button>
                <span className="w-16 text-center text-xl font-semibold">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 bg-gray-200 rounded-lg font-bold hover:bg-gray-300"
                >
                  +
                </button>
              </div>
            )}

            {/* Buttons */}
            <div className="space-y-4">
              {product.soldOut ? (
                <button
                  disabled
                  className="w-full bg-gray-400 text-white py-4 rounded-lg font-semibold text-lg cursor-not-allowed"
                >
                  SOLD OUT
                </button>
              ) : (
                <>
                  <button
                    onClick={handleAddToCart}
                    className="w-full bg-beauty-pink text-white py-4 rounded-lg font-semibold text-lg hover:bg-opacity-90 transition"
                  >
                    Add to Cart
                  </button>
                  <button
                    onClick={handleCheckout}
                    className="w-full bg-beauty-dark text-white py-4 rounded-lg font-semibold text-lg hover:bg-opacity-90 transition"
                  >
                    Proceed to Checkout
                  </button>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-16">
            <h2 className="text-3xl font-playfair font-bold mb-8">Related Products</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map(product => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default ProductDetail;
