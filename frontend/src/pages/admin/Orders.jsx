import React, { useState, useEffect } from 'react';
import { Search, Truck, Loader2, RefreshCw } from 'lucide-react';
import { useOrders } from '../../context/OrdersContext';

export default function Orders() {
  const { orders, loading, error, updateOrderStatus, refreshOrders } = useOrders();

  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [expandedOrders, setExpandedOrders] = useState({}); // track More/Less per order

  const toggleAddress = (id) => {
    setExpandedOrders((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  useEffect(() => {
    console.log("Orders data from backend:", orders);
    console.log("Orders count:", orders?.length || 0);
  }, [orders]);

  const filteredOrders = (Array.isArray(orders) ? orders : []).filter(order => {
    if (!order) return false;

    const searchLower = searchTerm.toLowerCase().trim();
    const orderIdStr = (order.orderId || order._id || '').toString().toLowerCase();
    const customerName = (order.customerName || order.customer || 'Unknown').toLowerCase();

    const matchesSearch = orderIdStr.includes(searchLower) || customerName.includes(searchLower);
    const matchesFilter = filterStatus === 'All' || order.status === filterStatus;

    return matchesSearch && matchesFilter;
  });

  const getStatusColor = (status) => {
    const colors = {
      Delivered: 'bg-green-100 text-green-800 border-green-300',
      'Out for Delivery': 'bg-blue-100 text-blue-800 border-blue-300',
      Shipped: 'bg-purple-100 text-purple-800 border-purple-300',
      Processing: 'bg-yellow-100 text-yellow-800 border-yellow-300',
      Cancelled: 'bg-red-100 text-red-800 border-red-300',
    };
    return colors[status] || 'bg-gray-100 text-gray-800 border-gray-300';
  };

  const formatCurrency = (value) => {
    if (typeof value !== 'number') return '—';
    return `₹${value.toLocaleString('en-IN')}`;
  };

  const handleTrackClick = (order) => {
    const info = order.trackingInfo || {};
    alert(
      `Order: ${order.orderId || order._id?.slice(-8)}\n` +
      `Status: ${order.status}\n` +
      `Courier: ${info.courier || 'Not assigned'}\n` +
      `Tracking ID: ${info.trackingId || 'Not available'}\n` +
      `Last updated: ${info.updatedAt ? new Date(info.updatedAt).toLocaleString() : '—'}`
    );
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] bg-gray-50 gap-4">
        <Loader2 className="w-14 h-14 animate-spin text-blue-600" />
        <p className="text-gray-700 font-medium text-lg">Loading orders...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-8 min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-white rounded-2xl shadow-xl p-10 max-w-lg w-full text-center border border-red-100">
          <div className="text-red-600 mb-6">
            <svg className="w-20 h-20 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-3">Error Loading Orders</h2>
          <p className="text-gray-600 mb-8">{error}</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={refreshOrders}
              className="px-8 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition flex items-center justify-center gap-2 shadow-md"
            >
              <RefreshCw size={18} />
              Try Again
            </button>
            <button
              onClick={() => window.location.reload()}
              className="px-8 py-3 bg-gray-200 text-gray-800 rounded-xl hover:bg-gray-300 transition"
            >
              Reload Page
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-10 gap-4">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900">Orders Management</h1>
          <button
            onClick={refreshOrders}
            className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition shadow-md"
          >
            <RefreshCw size={18} />
            Refresh
          </button>
        </div>

        {/* Search + Filter */}
        <div className="bg-white rounded-2xl shadow p-6 mb-8 border border-gray-100">
          <div className="flex flex-col md:flex-row gap-5">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search by Order ID or Customer name..."
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-5 py-3.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-400 focus:border-blue-400 outline-none transition"
              />
            </div>

            <select
              value={filterStatus}
              onChange={e => setFilterStatus(e.target.value)}
              className="px-5 py-3.5 border border-gray-200 rounded-xl bg-white min-w-[200px] focus:ring-2 focus:ring-blue-400 focus:border-blue-400 outline-none"
            >
              <option value="All">All Statuses</option>
              <option value="Processing">Processing</option>
              <option value="Shipped">Shipped</option>
              <option value="Out for Delivery">Out for Delivery</option>
              <option value="Delivered">Delivered</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>
        </div>

        {filteredOrders.length === 0 ? (
          <div className="bg-white rounded-2xl shadow p-12 text-center border border-gray-100">
            <p className="text-gray-600 text-lg mb-6">
              {searchTerm || filterStatus !== 'All'
                ? 'No matching orders found.'
                : 'No orders in the system yet.'}
            </p>
            {(searchTerm || filterStatus !== 'All') && (
              <button
                onClick={() => {
                  setSearchTerm('');
                  setFilterStatus('All');
                }}
                className="px-7 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl transition font-medium"
              >
                Clear Filters
              </button>
            )}
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow overflow-hidden border border-gray-100">
            <div className="overflow-x-auto">
              <table className="w-full min-w-max">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="text-left p-5 font-semibold text-gray-700">Order ID</th>
                    <th className="text-left p-5 font-semibold text-gray-700">Customer</th>
                    <th className="text-left p-5 font-semibold text-gray-700">Address</th>
                    <th className="text-left p-5 font-semibold text-gray-700">Items</th>
                    <th className="text-left p-5 font-semibold text-gray-700">Total</th>
                    <th className="text-left p-5 font-semibold text-gray-700">Status</th>
                    <th className="text-center p-5 font-semibold text-gray-700">Track</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {filteredOrders.map(order => (
                    <tr
                      key={order._id || order.orderId || `order-${Math.random()}`}
                      className="hover:bg-blue-50/40 transition-colors"
                    >
                      <td className="p-5 font-medium text-gray-900">
                        {order.orderId || (order._id ? order._id.slice(-8).toUpperCase() : '—')}
                      </td>
                      <td className="p-5 text-gray-700 font-medium">
                        {order.customerName || order.customer || '—'}
                      </td>

                      {/* Address Column */}
                      <td className="p-5 text-gray-700">
                        {(() => {
                          const addr = order.address;
                          let addrStr = '';
                          if (addr && typeof addr === 'object') {
                            addrStr = Object.values(addr).join(', ');
                          } else {
                            addrStr = addr || '';
                          }

                          return (
                            <>
                              {/* Basic Address / Truncated */}
                              {expandedOrders[order._id || order.orderId] 
                                ? addrStr 
                                : addrStr.length > 30 
                                  ? addrStr.slice(0, 30) + '…' 
                                  : addrStr
                              }

                              {/* Toggle More/Less */}
                              {addrStr && (
                                <button
                                  onClick={() => toggleAddress(order._id || order.orderId)}
                                  className="ml-2 text-blue-600 font-medium hover:underline"
                                >
                                  {expandedOrders[order._id || order.orderId] ? 'Less' : 'More'}
                                </button>
                              )}

                              {/* Line by line details */}
                              {expandedOrders[order._id || order.orderId] && (
                                <div className="mt-2 text-gray-500 text-sm space-y-1">
                                  {order.fullName && <div>Full Name: {order.fullName}</div>}
                                  {order.mobile && <div>Mobile: {order.mobile}</div>}
                                  {order.locality && <div>Locality: {order.locality}</div>}
                                  {order.pincode && <div>Pincode: {order.pincode}</div>}
                                </div>
                              )}
                            </>
                          );
                        })()}
                      </td>

                      <td className="p-5 text-gray-700">
                        {order.itemCount || order.items?.length || order.items || '—'}
                      </td>
                      <td className="p-5 text-xl font-bold text-gray-900">
                        {formatCurrency(order.totalAmount || order.total)}
                      </td>
                      <td className="p-5">
                        <select
                          value={order.status || 'Processing'}
                          onChange={e => {
                            const id = order._id || order.orderId || order.id;
                            if (id) {
                              updateOrderStatus(id, e.target.value);
                            }
                          }}
                          className={`px-5 py-2.5 rounded-lg font-medium border min-w-[160px] cursor-pointer transition-all focus:ring-2 focus:ring-offset-1 focus:ring-blue-400 ${getStatusColor(order.status)}`}
                        >
                          <option value="Processing">Processing</option>
                          <option value="Shipped">Shipped</option>
                          <option value="Out for Delivery">Out for Delivery</option>
                          <option value="Delivered">Delivered</option>
                          <option value="Cancelled">Cancelled</option>
                        </select>
                      </td>
                      <td className="p-5 text-center">
                        <button
                          onClick={() => handleTrackClick(order)}
                          className="p-3 hover:bg-gray-100 rounded-full transition-colors"
                          title="View tracking details"
                        >
                          <Truck className="w-6 h-6 text-blue-600" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
