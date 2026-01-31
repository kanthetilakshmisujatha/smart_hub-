// src/context/OrdersContext.jsx
import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

const OrdersContext = createContext();

export function OrdersProvider({ children }) {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Token ని ఎక్కడి నుండైనా తీసుకునే function (multiple keys support)
  const getToken = useCallback(() => {
    return (
      localStorage.getItem('token') ||
      localStorage.getItem('adminToken') ||
      localStorage.getItem('authToken') ||
      ''
    );
  }, []);

  // Fetch all orders from backend
  const fetchOrders = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const token = getToken();

      const headers = {
        'Content-Type': 'application/json',
      };

      // TEMPORARY: Development లో auth bypass చేయడానికి comment చేశాం
      // Production లో లేదా admin login తర్వాత తిరిగి uncomment చేయాలి
      // if (token) {
      //   headers.Authorization = `Bearer ${token}`;
      // }

      const res = await fetch('http://localhost:5000/api/orders', { headers });

      if (!res.ok) {
        let errorMessage = `HTTP error! Status: ${res.status}`;
        try {
          const errData = await res.json();
          errorMessage = errData.message || errorMessage;
        } catch {
          // json parse fail అయినా continue
        }
        throw new Error(errorMessage);
      }

      const data = await res.json();

      // Data normalization - frontend crash అవ్వకుండా safe గా handle
      const normalizedOrders = data.map(order => ({
        ...order,
        id: order._id || order.id || order.orderId,
        orderId: order.orderId || order._id,
        _id: order._id,
        status: order.status || 'Processing',
        customerName: order.customerName || order.customer || 'Unknown',
        items: order.items?.length || order.itemCount || order.items || 0,
        total: order.totalAmount || order.total || 0,
      }));

      setOrders(normalizedOrders);
    } catch (err) {
      console.error('Failed to fetch orders:', err);
      setError(err.message || 'Orders లోడ్ చేయడంలో సమస్య ఏర్పడింది. మళ్లీ ప్రయత్నించండి.');
    } finally {
      setLoading(false);
    }
  }, [getToken]);

  // Update order status (with optimistic UI update)
  const updateOrderStatus = async (orderId, newStatus) => {
    if (!orderId) {
      console.warn('Invalid order ID');
      return false;
    }

    // Previous state save for rollback
    const previousOrders = [...orders];

    // Optimistic update
    setOrders(prev =>
      prev.map(order =>
        (order._id === orderId || order.orderId === orderId || order.id === orderId)
          ? { ...order, status: newStatus }
          : order
      )
    );

    try {
      const token = getToken();
      const headers = {
        'Content-Type': 'application/json',
      };

      // TEMP: auth bypass కోసం comment
      // if (token) {
      //   headers.Authorization = `Bearer ${token}`;
      // }

      const res = await fetch(`http://localhost:5000/api/orders/${orderId}/status`, {
        method: 'PATCH',
        headers,
        body: JSON.stringify({ status: newStatus }),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.message || `Status update failed (${res.status})`);
      }

      const updatedOrder = await res.json();

      // Server నుండి వచ్చిన latest data తో update
      setOrders(prev =>
        prev.map(order =>
          (order._id === orderId || order.orderId === orderId || order.id === orderId)
            ? { ...order, status: updatedOrder.status || newStatus }
            : order
        )
      );

      return true;
    } catch (err) {
      console.error('Status update error:', err);
      // Rollback on failure
      setOrders(previousOrders);
      setError(`Status మార్చడం సాధ్యం కాలేదు: ${err.message}`);
      return false;
    }
  };

  // Initial load + periodic refresh (optional)
  useEffect(() => {
    fetchOrders();

    // Optional: every 3 minutes refresh (comment if not needed)
    // const interval = setInterval(fetchOrders, 180000);
    // return () => clearInterval(interval);
  }, [fetchOrders]);

  const value = {
    orders,
    loading,
    error,
    updateOrderStatus,
    refreshOrders: fetchOrders,
  };

  return (
    <OrdersContext.Provider value={value}>
      {children}
    </OrdersContext.Provider>
  );
}

export const useOrders = () => {
  const context = useContext(OrdersContext);
  if (!context) {
    throw new Error('useOrders must be used inside OrdersProvider');
  }
  return context;
};