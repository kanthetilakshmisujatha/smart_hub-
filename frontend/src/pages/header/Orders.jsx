// src/pages/header/Orders.jsx
import React, { useState } from "react";
import { Package, Truck, CheckCircle, X, Clock } from "lucide-react";
import { useOrders } from "../../context/OrdersContext";

export default function Orders() {
  const { orders } = useOrders(); // Live data from context
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [viewType, setViewType] = useState("");

  const getStatusIcon = (status) => {
    switch (status) {
      case "Delivered": return <CheckCircle className="w-6 h-6 text-green-600" />;
      case "Out for Delivery": return <Truck className="w-6 h-6 text-blue-600" />;
      case "Shipped": return <Package className="w-6 h-6 text-purple-600" />;
      default: return <Clock className="w-6 h-6 text-gray-600" />;
    }
  };

  const openTracking = (order) => { setSelectedOrder(order); setViewType("track"); };
  const openDetails = (order) => { setSelectedOrder(order); setViewType("details"); };
  const closeModal = () => { setSelectedOrder(null); setViewType(""); };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-10">My Orders</h1>

        {orders.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl shadow">
            <Package className="w-24 h-24 text-gray-300 mx-auto mb-6" />
            <p className="text-2xl text-gray-600 mb-4">No orders yet</p>
            <a href="/" className="text-blue-600 font-bold text-xl hover:underline">Start Shopping →</a>
          </div>
        ) : (
          <div className="space-y-8">
            {orders.map((order) => (
              <div key={order.id} className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition">
                <div className="p-8">
                  <div className="flex flex-col md:flex-row justify-between items-start mb-6">
                    <div>
                      <p className="text-sm text-gray-500">Order ID</p>
                      <p className="text-xl font-bold">{order.id}</p>
                    </div>
                    <div className="text-right mt-4 md:mt-0">
                      <p className="text-sm text-gray-500">Placed on</p>
                      <p className="font-semibold">{order.date}</p>
                    </div>
                  </div>

                  <div className="flex flex-col md:flex-row items-center justify-between">
                    <div className="flex items-center gap-5 mb-6 md:mb-0">
                      {getStatusIcon(order.status)}
                      <div>
                        <p className="text-2xl font-bold">{order.status}</p>
                        {order.deliveredOn && (
                          <p className="text-sm text-gray-600">Delivered on {order.deliveredOn}</p>
                        )}
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-4xl font-extrabold text-gray-900">{order.total}</p>
                      <p className="text-gray-600">{order.items} items</p>
                    </div>
                  </div>

                  <div className="mt-10 flex gap-6">
                    <button onClick={() => openDetails(order)} className="flex-1 py-4 border-2 border-blue-600 text-blue-600 font-bold rounded-xl hover:bg-blue-50 transition">
                      View Details
                    </button>
                    <button onClick={() => openTracking(order)} className="flex-1 py-4 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition">
                      Track Order
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modal - Same as before */}
      {selectedOrder && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="sticky top-0 bg-white border-b px-8 py-6 flex justify-between items-center">
              <h2 className="text-3xl font-bold">
                {viewType === "track" ? "Track Order" : "Order Details"}
              </h2>
              <button onClick={closeModal} className="p-3 hover:bg-gray-100 rounded-full">
                <X className="w-8 h-8" />
              </button>
            </div>

            {viewType === "track" && (
              <div className="p-8">
                <div className="text-center mb-10">
                  <p className="text-4xl font-bold">{selectedOrder.status}</p>
                  {selectedOrder.status === "Out for Delivery" && (
                    <p className="text-xl text-blue-600 mt-3">Expected today!</p>
                  )}
                </div>
                <div className="space-y-8">
                  {selectedOrder.tracking.map((step, idx) => (
                    <div key={idx} className="flex gap-6">
                      <div className="flex flex-col items-center">
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center ${step.completed ? 'bg-green-600' : 'bg-gray-200'}`}>
                          {step.completed ? <CheckCircle className="w-8 h-8 text-white" /> : <div className="w-4 h-4 bg-gray-400 rounded-full" />}
                        </div>
                        {idx < selectedOrder.tracking.length - 1 && <div className="w-0.5 h-20 bg-gray-300" />}
                      </div>
                      <div>
                        <p className={`text-xl font-semibold ${step.completed ? 'text-gray-900' : 'text-gray-400'}`}>
                          {step.status}
                        </p>
                        <p className="text-gray-600">{step.date}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {viewType === "details" && (
              <div className="p-8">
                <div className="grid grid-cols-2 gap-8 mb-10">
                  <div><p className="text-gray-500">Order ID</p><p className="text-2xl font-bold">{selectedOrder.id}</p></div>
                  <div className="text-right"><p className="text-gray-500">Total</p><p className="text-3xl font-bold">{selectedOrder.total}</p></div>
                </div>
                <h3 className="text-2xl font-bold mb-6">Items ({selectedOrder.items})</h3>
                <div className="space-y-6">
                  {selectedOrder.products.map((p, i) => (
                    <div key={i} className="flex gap-6 bg-gray-50 p-6 rounded-xl">
                      <img src={p.image} alt={p.name} className="w-24 h-24 object-contain rounded-lg" />
                      <div className="flex-1">
                        <p className="text-xl font-medium">{p.name}</p>
                        <p className="text-2xl font-bold mt-3">{p.price}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}