import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext.js';
import Swal from 'sweetalert2';

const ProductCard = ({ product }) => {
  const [showQuickView, setShowQuickView] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [showDesc, setShowDesc] = useState(false);
  const [showUsage, setShowUsage] = useState(false);
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(product, quantity);
    Swal.fire({
      icon: 'success',
      title: 'Added to Cart!',
      text: `${product.name} has been added to your cart`,
      timer: 2000,
      showConfirmButton: false
    });
    setShowQuickView(false);
  };

  return (
    <>
      <div className="relative group">
        <Link to={`/product/${product._id}`}>
          <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300">
            <div className="relative h-64 overflow-hidden">
              <img 
                src={product.images[0]} 
                alt={product.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
              {product.soldOut && (
                <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                  <span className="text-white text-2xl font-bold">SOLD OUT</span>
                </div>
              )}
            </div>
            <div className="p-4">
              <h3 className="text-lg font-semibold mb-2 truncate">{product.name}</h3>
              <p className="text-beauty-pink text-xl font-bold">{product.price} EGP</p>
            </div>
          </div>
        </Link>

        {/* Quick View Button */}
        {!product.soldOut && (
          <button
            onClick={() => setShowQuickView(true)}
            className="absolute top-4 right-4 w-12 h-12 bg-white bg-opacity-80 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-beauty-pink hover:text-white"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
          </button>
        )}
      </div>

      {/* Quick View Modal */}
      {showQuickView && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4" onClick={() => setShowQuickView(false)}>
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-xl relative" onClick={(e) => e.stopPropagation()}>
            {/* Close Button */}
            <button
              onClick={() => setShowQuickView(false)}
              className="absolute top-3 right-3 w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition z-10"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <div className="p-6">
              {/* Product Image */}
              <div className="relative mb-4">
                <img 
                  src={product.images[0]} 
                  alt={product.name}
                  className="w-full h-64 object-cover rounded-lg"
                />
                {product.soldOut && (
                  <div className="absolute inset-0 bg-black bg-opacity-60 flex items-center justify-center rounded-lg">
                    <span className="text-white text-2xl font-bold">SOLD OUT</span>
                  </div>
                )}
              </div>

              {/* Product Info */}
              <h2 className="text-2xl font-bold mb-2">{product.name}</h2>
              <p className="text-beauty-pink text-2xl font-bold mb-4">{product.price} EGP</p>

              {/* Description Dropdown */}
              <div className="mb-3">
                <button
                  onClick={() => setShowDesc(!showDesc)}
                  className="w-full flex justify-between items-center bg-gray-100 p-3 rounded-lg hover:bg-gray-200 transition"
                >
                  <span className="font-semibold">Description</span>
                  <svg className={`w-5 h-5 transform transition-transform ${showDesc ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {showDesc && (
                  <div className="p-3 bg-gray-50 rounded-b-lg mt-1">
                    <p className="text-gray-700 text-sm">{product.description}</p>
                  </div>
                )}
              </div>

              {/* Usage Dropdown */}
              <div className="mb-4">
                <button
                  onClick={() => setShowUsage(!showUsage)}
                  className="w-full flex justify-between items-center bg-gray-100 p-3 rounded-lg hover:bg-gray-200 transition"
                >
                  <span className="font-semibold">How to Use</span>
                  <svg className={`w-5 h-5 transform transition-transform ${showUsage ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {showUsage && (
                  <div className="p-3 bg-gray-50 rounded-b-lg mt-1">
                    <p className="text-gray-700 text-sm">{product.usage}</p>
                  </div>
                )}
              </div>

              {/* Quantity */}
              {!product.soldOut && (
                <div className="flex items-center gap-3 mb-4">
                  <span className="font-semibold">Quantity:</span>
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))} 
                    className="w-9 h-9 bg-gray-200 rounded-lg font-bold hover:bg-gray-300 transition"
                  >
                    -
                  </button>
                  <span className="w-12 text-center text-lg font-semibold">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(quantity + 1)} 
                    className="w-9 h-9 bg-gray-200 rounded-lg font-bold hover:bg-gray-300 transition"
                  >
                    +
                  </button>
                </div>
              )}

              {/* Buttons */}
              <div className="space-y-3">
                {product.soldOut ? (
                  <button
                    disabled
                    className="w-full bg-gray-400 text-white py-3 rounded-lg font-semibold cursor-not-allowed"
                  >
                    SOLD OUT
                  </button>
                ) : (
                  <button
                    onClick={handleAddToCart}
                    className="w-full bg-beauty-pink text-white py-3 rounded-lg font-semibold hover:bg-opacity-90 transition"
                  >
                    Add to Cart
                  </button>
                )}
                <button
                  onClick={() => setShowQuickView(false)}
                  className="w-full bg-gray-200 text-gray-800 py-3 rounded-lg font-semibold hover:bg-gray-300 transition"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ProductCard;
