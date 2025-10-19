import axios from "axios";
import { useEffect, useState } from "react";
import { Base_Url } from "../constants";

const MyOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await axios.get(`${Base_Url}/orders`, {
          withCredentials: true,
        });
        setOrders(res.data.orders || []);
      } catch (err) {
        console.error("Error fetching orders", err);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  if (loading) return <div className="p-4 text-center">Loading orders...</div>;

  return (
    <div className="max-w-4xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4 text-purple-500">My Orders</h1>
      {orders.length === 0 ? (
        <div className="text-gray-600">No orders found.</div>
      ) : (
        orders.map((order) => (
          <div
            key={order._id}
            className="bg-purple-200 shadow-md rounded-lg p-4 mb-4"
          >
            <div className="flex justify-between mb-2">
              <span className="font-semibold">Order ID: {order.orderId}</span>
              <span className="text-sm text-gray-500">
                {new Date(order.createdAt).toLocaleDateString()}
              </span>
            </div>
            <div className="mb-2 text-sm text-gray-700">
              Status: {order.status}
            </div>
            <div className="mb-4 text-sm">
              Amount: ₹{(order.amount / 100).toFixed(2)}
            </div>
            <div className="border-t pt-2">
              <h2 className="font-semibold mb-2">Products:</h2>
              {order.notes.products.map((product) => (
                <div
                  key={product._id}
                  className="flex justify-between items-center mb-2"
                >
                  <div>
                    <div className="font-medium">{product.name}</div>
                    <div className="text-sm text-gray-600">
                      Size: {product.size} | Qty: {product.quantity}
                    </div>
                  </div>
                  <div className="font-semibold">₹{product.price}</div>
                </div>
              ))}
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default MyOrders;
