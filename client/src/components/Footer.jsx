import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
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
        console.log(data);
        if (data.success) setOrders(data.orders);
        else setOrders([]);
      } catch (error) {
        console.error("Failed to fetch orders:", error);
        setOrders([]);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, [userEmail]);
  if (loading)
    return (
      <div className="p-8 text-center text-gray-500">Loading orders...</div>
    );
  if (!orders || orders.length === 0)
    return (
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
    );
  return (
    <div className="max-w-5xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">My Orders</h2>
      {orders.map((item, index) =>
        item.ordered_date ? (
          <h3 key={index} className="text-lg font-semibold mt-6">
            Ordered on: {item.ordered_date}
          </h3>
        ) : (
          <div
            key={index}
            className="flex items-center gap-4 border p-4 rounded-lg mt-2 shadow-sm"
          >
            <img
              src={item.image}
              alt={item.name}
              className="w-16 h-16 object-cover rounded"
            />
            <div>
              <p className="font-semibold">{item.name}</p>
              <p>Size: {item.size}</p> <p>Quantity: {item.quantity}</p>
              <p className="text-orange-600 font-semibold">${item.price}</p>
            </div>
          </div>
        ),
      )}
    </div>
  );
};
export default MyOrders;
