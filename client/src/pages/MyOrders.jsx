import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

const MyOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const userEmail = localStorage.getItem("userEmail");

  useEffect(() => {
    if (!userEmail) {
      setLoading(false);
      return;
    }

    const fetchOrders = async () => {
      try {
        const response = await fetch(
          "http://localhost:3001/api/foods/myorders",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email: userEmail }),
          },
        );

        const data = await response.json();

        if (data.success) {
          setOrders(data.orders);
        } else {
          setOrders([]);
        }
      } catch (error) {
        console.error("Failed to fetch orders:", error);
        setOrders([]);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [userEmail]);

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="p-8 text-center text-gray-500">Loading orders...</div>
      </>
    );
  }

  if (!orders || orders.length === 0) {
    return (
      <>
        <Navbar />
        <div className="p-8 text-center text-gray-500">
          No orders found
          <div className="mt-4">
            <button
              onClick={() => navigate("/")}
              className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg"
            >
              Go Back Home
            </button>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <div className="max-w-5xl mx-auto p-6">
        <h2 className="text-2xl font-bold mb-6">My Orders</h2>

        {orders.map((order, index) => (
          <div key={index} className="mb-8">
            <h3 className="text-lg font-semibold mb-3">
              Ordered on: {order.ordered_date}
            </h3>

            {order.items.map((item, i) => (
              <div
                key={i}
                className="flex items-center gap-4 border p-4 rounded-lg mb-2 shadow-sm"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-16 h-16 object-cover rounded"
                />

                <div>
                  <p className="font-semibold">{item.name}</p>
                  <p>Size: {item.size}</p>
                  <p>Quantity: {item.quantity}</p>
                  <p className="text-orange-600 font-semibold">${item.price}</p>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </>
  );
};

export default MyOrders;
