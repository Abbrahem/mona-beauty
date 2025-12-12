import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const AdminDashboard = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (!token) {
      navigate('/admin-login-mona');
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    navigate('/admin-login-mona');
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-beauty-pink text-white p-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-playfair font-bold">MONA-BEAUTY Admin</h1>
          <button
            onClick={handleLogout}
            className="bg-white text-beauty-pink px-4 py-2 rounded-lg font-semibold hover:bg-gray-100"
          >
            Logout
          </button>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <h2 className="text-3xl font-bold mb-8">Dashboard</h2>

        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <table className="w-full">
            <tbody>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-6">
                  <Link 
                    to="/admin/add-product"
                    className="text-xl font-semibold text-beauty-pink hover:text-beauty-gold flex items-center justify-between"
                  >
                    <span>Add New Product</span>
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-6">
                  <Link 
                    to="/admin/manage-products"
                    className="text-xl font-semibold text-beauty-pink hover:text-beauty-gold flex items-center justify-between"
                  >
                    <span>Manage Products</span>
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="p-6">
                  <Link 
                    to="/admin/orders"
                    className="text-xl font-semibold text-beauty-pink hover:text-beauty-gold flex items-center justify-between"
                  >
                    <span>Orders</span>
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
