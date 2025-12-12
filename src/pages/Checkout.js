import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api.js';
import Navbar from '../components/Navbar.js';
import Footer from '../components/Footer.js';
import { useCart } from '../context/CartContext.js';
import Swal from 'sweetalert2';

const SHIPPING_COST = 120;

const Checkout = () => {
  const navigate = useNavigate();
  const { cart, getCartTotal, clearCart } = useCart();
  const [formData, setFormData] = useState({
    customerName: '',
    address: '',
    phone1: '',
    phone2: ''
  });

  const subtotal = getCartTotal();
  const total = subtotal + SHIPPING_COST;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.phone1 === formData.phone2) {
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Phone numbers must be different'
      });
      return;
    }

    const orderData = {
      ...formData,
      products: cart.map(item => ({
        productId: item._id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        category: item.category,
        image: item.images[0]
      })),
      total
    };

    try {
      await api.post('/orders', orderData);
      clearCart();
      
      Swal.fire({
        icon: 'success',
        title: 'Order Placed Successfully!',
        html: `
          <p>Your order has been placed successfully!</p>
          <p>Delivery will take 3-7 days.</p>
          <p>We will contact you soon.</p>
          <p>Thank you for choosing MONA-BEAUTY!</p>
        `,
        confirmButtonColor: '#FF69B4'
      }).then(() => {
        navigate('/');
      });
    } catch (error) {
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Something went wrong. Please try again.'
      });
    }
  };

  // Redirect if cart is empty using useEffect
  React.useEffect(() => {
    if (cart.length === 0) {
      navigate('/cart');
    }
  }, [cart.length, navigate]);

  if (cart.length === 0) {
    return null;
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 pt-28 pb-16">
        <h1 className="text-4xl font-playfair font-bold mb-8">Checkout</h1>

        <div className="space-y-8">
          {/* Your Order - First */}
          <div>
            <h2 className="text-2xl font-bold mb-4">Your Order</h2>
            <div className="space-y-4 mb-6">
              {cart.map(item => (
                <div key={item._id} className="bg-white rounded-lg shadow-lg p-4 flex gap-4">
                  <img 
                    src={item.images[0]} 
                    alt={item.name}
                    className="w-20 h-20 object-cover rounded-lg flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold break-words">{item.name}</h3>
                    <p className="text-sm text-gray-600">Category: {item.category}</p>
                    <p className="text-beauty-pink font-bold">
                      {item.price} EGP x {item.quantity} = {item.price * item.quantity} EGP
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6">
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span className="font-semibold">{subtotal} EGP</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping:</span>
                  <span className="font-semibold">{SHIPPING_COST} EGP</span>
                </div>
                <div className="border-t pt-2 flex justify-between text-xl font-bold">
                  <span>Total:</span>
                  <span className="text-beauty-pink">{total} EGP</span>
                </div>
              </div>
            </div>
          </div>

          {/* Checkout Form - Second */}
          <div>
            <h2 className="text-2xl font-bold mb-4">Shipping Details</h2>
            <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-lg p-6">
              <div className="mb-4">
                <label className="block text-sm font-semibold mb-2">Full Name *</label>
                <input
                  type="text"
                  name="customerName"
                  value={formData.customerName}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-beauty-pink"
                />
              </div>

              <div className="mb-4">
                <label className="block text-sm font-semibold mb-2">Address *</label>
                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  required
                  rows="3"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-beauty-pink"
                />
              </div>

              <div className="mb-4">
                <label className="block text-sm font-semibold mb-2">Phone Number 1 *</label>
                <input
                  type="tel"
                  name="phone1"
                  value={formData.phone1}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-beauty-pink"
                />
              </div>

              <div className="mb-6">
                <label className="block text-sm font-semibold mb-2">Phone Number 2 * (Must be different)</label>
                <input
                  type="tel"
                  name="phone2"
                  value={formData.phone2}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-beauty-pink"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-beauty-pink text-white py-4 rounded-lg font-semibold text-lg hover:bg-opacity-90 transition"
              >
                Buy Now
              </button>
            </form>
          </div>

          {/* Delivery Information - Third */}
          <div className="bg-beauty-pink bg-opacity-10 rounded-lg p-6">
            <h3 className="font-bold text-lg mb-3">Delivery Information</h3>
            <p className="text-sm mb-2">📦 Delivery: 3-7 business days</p>
            <p className="text-sm mb-2">📍 العنوان: المحلة الكبرى - ميدان الشون - عمارة الليثي - الدور الرابع - بيوتي إليجانت</p>
            <p className="text-sm mb-2">
              💬 تواصل معنا على واتساب: 
              <a 
                href="https://wa.me/201272828240" 
                target="_blank"
                rel="noopener noreferrer"
                className="text-beauty-pink font-semibold ml-2 hover:underline"
              >
                +20 127 282 8240
              </a>
            </p>
            <p className="text-sm mb-2">
              📘 تابعنا على فيسبوك: 
              <a 
                href="https://www.facebook.com/share/17JTZmw7cp/" 
                target="_blank"
                rel="noopener noreferrer"
                className="text-beauty-pink font-semibold ml-2 hover:underline"
              >
                MONA-BEAUTY
              </a>
            </p>
            <p className="text-sm">🏪 زورنا أو اتصل بنا للمزيد من المعلومات</p>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Checkout;
