import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import api from '../../utils/api.js';
import Swal from 'sweetalert2';

const categories = ['Protein', 'Keratin', 'Shampoo', 'Conditioner', 'Hair Cream', 'Serum', 'Oils', 'Ampoules', 'Anti Hair Loss', 'Anti Dandruff'];

const AddProduct = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const editProduct = location.state?.product;

  const [formData, setFormData] = useState({
    name: '',
    price: '',
    description: '',
    usage: '',
    category: categories[0]
  });
  const [images, setImages] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (!token) {
      navigate('/admin-login-mona');
    }

    if (editProduct) {
      setFormData({
        name: editProduct.name,
        price: editProduct.price,
        description: editProduct.description,
        usage: editProduct.usage,
        category: editProduct.category
      });
    }
  }, [navigate, editProduct]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    setImages(files);
    if (files.length > 0) {
      Swal.fire({
        icon: 'success',
        title: 'Images Loaded!',
        text: `${files.length} image(s) selected`,
        timer: 2000,
        showConfirmButton: false
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem('adminToken');
    const data = new FormData();
    
    Object.keys(formData).forEach(key => {
      data.append(key, formData[key]);
    });

    images.forEach(image => {
      data.append('images', image);
    });

    try {
      if (editProduct) {
        await api.put(`/products/${editProduct._id}`, data, {
          headers: {
            'Content-Type': 'multipart/form-data'
          }
        });
        Swal.fire({
          icon: 'success',
          title: 'Product Updated!',
          timer: 2000,
          showConfirmButton: false
        });
      } else {
        await api.post('/products', data, {
          headers: {
            'Content-Type': 'multipart/form-data'
          }
        });
        Swal.fire({
          icon: 'success',
          title: 'Product Added!',
          timer: 2000,
          showConfirmButton: false
        });
      }
      navigate('/admin/manage-products');
    } catch (error) {
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: error.response?.data?.message || 'Something went wrong'
      });
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-beauty-pink text-white p-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-playfair font-bold">
            {editProduct ? 'Edit Product' : 'Add New Product'}
          </h1>
          <button
            onClick={() => navigate('/admin')}
            className="bg-white text-beauty-pink px-4 py-2 rounded-lg font-semibold"
          >
            Back to Dashboard
          </button>
        </div>
      </nav>

      <div className="max-w-3xl mx-auto px-4 py-8">
        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-lg p-8">
          <div className="mb-6">
            <label className="block text-sm font-semibold mb-2">Product Name *</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-beauty-pink"
            />
          </div>

          <div className="mb-6">
            <label className="block text-sm font-semibold mb-2">Price (EGP) *</label>
            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-beauty-pink"
            />
          </div>

          <div className="mb-6">
            <label className="block text-sm font-semibold mb-2">Description *</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              rows="4"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-beauty-pink"
            />
          </div>

          <div className="mb-6">
            <label className="block text-sm font-semibold mb-2">How to Use *</label>
            <textarea
              name="usage"
              value={formData.usage}
              onChange={handleChange}
              required
              rows="4"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-beauty-pink"
            />
          </div>

          <div className="mb-6">
            <label className="block text-sm font-semibold mb-2">Category *</label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-beauty-pink"
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div className="mb-6">
            <label className="block text-sm font-semibold mb-2">
              Upload Images * (First image will be the main image)
            </label>
            <input
              type="file"
              multiple
              accept="image/*"
              onChange={handleImageChange}
              required={!editProduct}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-beauty-pink"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-beauty-pink text-white py-4 rounded-lg font-semibold text-lg hover:bg-opacity-90 transition"
          >
            {editProduct ? 'Save Edit' : 'Add New Product'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddProduct;
