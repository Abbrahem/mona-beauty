import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../utils/api.js';
import Swal from 'sweetalert2';

const categories = ['All', 'Protein', 'Keratin', 'Shampoo', 'Conditioner', 'Hair Cream', 'Serum', 'Oils', 'Ampoules', 'Anti Hair Loss', 'Anti Dandruff'];

const ManageProducts = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (!token) {
      navigate('/admin-login-mona');
      return;
    }
    fetchProducts();
  }, [navigate]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const res = await api.get('/products');
      setProducts(res.data);
      setFilteredProducts(res.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let filtered = products;

    if (categoryFilter !== 'All') {
      filtered = filtered.filter(p => p.category === categoryFilter);
    }

    if (statusFilter === 'Available') {
      filtered = filtered.filter(p => !p.soldOut);
    } else if (statusFilter === 'Sold Out') {
      filtered = filtered.filter(p => p.soldOut);
    }

    setFilteredProducts(filtered);
  }, [categoryFilter, statusFilter, products]);

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: 'Delete Product?',
      text: 'This action cannot be undone',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#FF69B4',
      cancelButtonColor: '#1a1a1a',
      confirmButtonText: 'Yes, delete it!'
    });

    if (result.isConfirmed) {
      try {
        await api.delete(`/products/${id}`);
        fetchProducts();
        Swal.fire('Deleted!', 'Product has been deleted.', 'success');
      } catch (error) {
        Swal.fire('Error', 'Failed to delete product', 'error');
      }
    }
  };

  const handleEdit = (product) => {
    navigate('/admin/add-product', { state: { product } });
  };

  const handleToggleSold = async (id) => {
    try {
      await api.patch(`/products/${id}/toggle-sold`, {});
      fetchProducts();
    } catch (error) {
      Swal.fire('Error', 'Failed to update product status', 'error');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-beauty-pink text-white p-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-playfair font-bold">Manage Products</h1>
          <button
            onClick={() => navigate('/admin')}
            className="bg-white text-beauty-pink px-4 py-2 rounded-lg font-semibold"
          >
            Back to Dashboard
          </button>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Filters */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold mb-2">Filter by Category</label>
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-beauty-pink"
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">Filter by Status</label>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-beauty-pink"
              >
                <option value="All">All</option>
                <option value="Available">Available</option>
                <option value="Sold Out">Sold Out</option>
              </select>
            </div>
          </div>
        </div>

        {/* Products */}
        {loading ? (
          <div className="text-center py-16">
            <div className="inline-block animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-beauty-pink mb-4"></div>
            <p className="text-xl font-semibold text-gray-700">Loading products...</p>
          </div>
        ) : (
          <>
            <div className="space-y-4">
              {filteredProducts.map(product => (
                <div key={product._id} className="bg-white rounded-lg shadow-lg p-4 md:p-6">
                  <div className="flex flex-col md:flex-row gap-4 md:gap-6">
                    <img 
                      src={product.images[0]} 
                      alt={product.name}
                      className="w-full md:w-48 h-48 object-cover rounded-lg"
                    />
                    <div className="flex-1 min-w-0">
                      <h3 className="text-xl md:text-2xl font-bold mb-2 break-words">{product.name}</h3>
                      <p className="text-beauty-pink text-lg md:text-xl font-bold mb-2">{product.price} EGP</p>
                      <p className="text-gray-600 mb-2 text-sm md:text-base">Category: {product.category}</p>
                      <p className={`font-semibold text-sm md:text-base ${product.soldOut ? 'text-red-500' : 'text-green-500'}`}>
                        {product.soldOut ? 'SOLD OUT' : 'AVAILABLE'}
                      </p>
                    </div>
                    <div className="flex flex-row md:flex-col gap-2 w-full md:w-auto">
                      <button
                        onClick={() => handleDelete(product._id)}
                        className="flex-1 md:flex-none bg-red-500 text-white px-4 md:px-6 py-2 md:py-3 rounded-lg font-semibold hover:bg-red-600 text-sm md:text-base whitespace-nowrap"
                      >
                        Delete
                      </button>
                      <button
                        onClick={() => handleEdit(product)}
                        className="flex-1 md:flex-none bg-beauty-gold text-white px-4 md:px-6 py-2 md:py-3 rounded-lg font-semibold hover:bg-opacity-90 text-sm md:text-base whitespace-nowrap"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleToggleSold(product._id)}
                        className={`flex-1 md:flex-none px-4 md:px-6 py-2 md:py-3 rounded-lg font-semibold text-sm md:text-base whitespace-nowrap ${
                          product.soldOut 
                            ? 'bg-green-500 hover:bg-green-600 text-white' 
                            : 'bg-gray-500 hover:bg-gray-600 text-white'
                        }`}
                      >
                        {product.soldOut ? 'Available' : 'Sold Out'}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {filteredProducts.length === 0 && (
              <div className="text-center py-16">
                <p className="text-2xl text-gray-500">No products found</p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default ManageProducts;
