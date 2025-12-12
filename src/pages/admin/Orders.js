import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../utils/api.js';
import Swal from 'sweetalert2';

const Orders = () => {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (!token) {
      navigate('/admin-login-mona');
      return;
    }
    fetchOrders();
  }, [navigate]);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const res = await api.get('/orders');
      setOrders(res.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await api.patch(`/orders/${orderId}/status`, { status: newStatus });
      fetchOrders();
      Swal.fire({
        icon: 'success',
        title: 'Status Updated!',
        timer: 2000,
        showConfirmButton: false
      });
    } catch (error) {
      Swal.fire('Error', 'Failed to update status', 'error');
    }
  };

  const handleDelete = async (orderId) => {
    const result = await Swal.fire({
      title: 'Delete Order?',
      text: 'This action cannot be undone',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#FF69B4',
      cancelButtonColor: '#1a1a1a',
      confirmButtonText: 'Yes, delete it!'
    });

    if (result.isConfirmed) {
      try {
        await api.delete(`/orders/${orderId}`);
        fetchOrders();
        Swal.fire('Deleted!', 'Order has been deleted.', 'success');
      } catch (error) {
        Swal.fire('Error', 'Failed to delete order', 'error');
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-beauty-pink text-white p-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-playfair font-bold">Orders</h1>
          <button
            onClick={() => navigate('/admin')}
            className="bg-white text-beauty-pink px-4 py-2 rounded-lg font-semibold"
          >
            Back to Dashboard
          </button>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {loading ? (
          <div className="text-center py-16">
            <div className="inline-block animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-beauty-pink mb-4"></div>
            <p className="text-xl font-semibold text-gray-700">Loading orders...</p>
          </div>
        ) : (
          <>
            <div className="space-y-6">
              {orders.map(order => (
            <div key={order._id} className="bg-white rounded-lg shadow-lg p-6">
              {/* Date and Time */}
              <div className="mb-4 pb-4 border-b">
                <p className="text-sm text-gray-600">
                  {new Date(order.createdAt).toLocaleString('en-US', {
                    dateStyle: 'full',
                    timeStyle: 'short'
                  })}
                </p>
              </div>

              {/* Products */}
              <div className="mb-4">
                <h3 className="font-bold mb-3">Products:</h3>
                {order.products.map((product, index) => (
                  <div key={index} className="flex gap-4 mb-3 pb-3 border-b">
                    <img 
                      src={product.image} 
                      alt={product.name}
                      className="w-20 h-20 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <p className="font-semibold">{product.name}</p>
                      <p className="text-sm text-gray-600">Category: {product.category}</p>
                      <p className="text-beauty-pink font-bold">
                        {product.price} EGP x {product.quantity} = {product.price * product.quantity} EGP
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Customer Info */}
              <div className="mb-4 pb-4 border-b">
                <h3 className="font-bold mb-2">Customer Information:</h3>
                <p><strong>Name:</strong> {order.customerName}</p>
                <p><strong>Address:</strong> {order.address}</p>
                <p><strong>Phone 1:</strong> {order.phone1}</p>
                <p><strong>Phone 2:</strong> {order.phone2}</p>
              </div>

              {/* Total */}
              <div className="mb-4">
                <p className="text-2xl font-bold text-beauty-pink">
                  Total: {order.total} EGP
                </p>
              </div>

              {/* Status and Actions */}
              <div className="flex flex-col md:flex-row gap-4">
                <select
                  value={order.status}
                  onChange={(e) => handleStatusChange(order._id, e.target.value)}
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-beauty-pink"
                >
                  <option value="Pending">Pending</option>
                  <option value="Processing">Processing</option>
                  <option value="Shipped">Shipped</option>
                  <option value="Delivered">Delivered</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
                <button
                  onClick={() => handleDelete(order._id)}
                  className="bg-red-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-red-600"
                >
                  Delete Order
                </button>
              </div>
            </div>
              ))}
            </div>

            {orders.length === 0 && (
              <div className="text-center py-16">
                <p className="text-2xl text-gray-500">No orders yet</p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Orders;
