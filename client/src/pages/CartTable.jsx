import { useNavigate } from "react-router-dom";
import { useCartDispatch, useCartState } from "../context/contextReducer";
import Navbar from "../components/Navbar";

const CartTable = () => {
  const cartData = useCartState();
  const updateCartData = useCartDispatch();
  const navigate = useNavigate();

  const handleRemove = (index) => {
    updateCartData({ type: "REMOVE", index });
  };

  const handleCheckout = async () => {
    try {
      const userEmail = localStorage.getItem("userEmail");
      const response = await fetch("http://localhost:3001/api/foods/order", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: userEmail,
          ordered_food: cartData,
          ordered_date: new Date().toDateString(),
        }),
      });
      if (response.status === 200) {
        updateCartData({ type: "CLEAR" });
        navigate("/");
      }
    } catch (error) {
      console.error("Checkout failed:", error);
      alert("Something wrong and Checkout failed");
    }
  };

  const totalPrice = cartData.reduce((sum, item) => sum + item.price, 0);

  if (!cartData || cartData.length === 0) {
    return (
      <>
        <Navbar />
        <div className="text-center text-gray-500 pt-24 max-w-5xl mx-auto p-6">
          Your cart is empty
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
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold">Your Cart</h2>
          <button
            onClick={() => navigate("/")}
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg"
          >
            Back to Home
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full bg-white border rounded-lg shadow">
            <thead>
              <tr className="bg-gray-100 text-left">
                <th className="px-4 py-2">#</th>
                <th className="px-4 py-2">Image</th>
                <th className="px-4 py-2">Name</th>
                <th className="px-4 py-2">Size</th>
                <th className="px-4 py-2">Quantity</th>
                <th className="px-4 py-2">Price</th>
                <th className="px-4 py-2">Action</th>
              </tr>
            </thead>

            <tbody>
              {cartData.map((item, index) => (
                <tr key={index} className="border-t">
                  <td className="px-4 py-2">{index + 1}</td>
                  <td className="px-4 py-2">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-12 h-12 object-cover rounded"
                    />
                  </td>
                  <td className="px-4 py-2">{item.name}</td>
                  <td className="px-4 py-2">{item.size}</td>
                  <td className="px-4 py-2">{item.quantity}</td>
                  <td className="px-4 py-2 text-orange-600 font-semibold">
                    ${item.price}
                  </td>
                  <td className="px-4 py-2">
                    <button
                      onClick={() => handleRemove(index)}
                      className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm"
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>

            <tfoot>
              <tr className="border-t font-bold text-lg">
                <td colSpan="5" className="px-4 py-2 text-right">
                  Total
                </td>
                <td colSpan="2" className="px-4 py-2 text-orange-600">
                  ${totalPrice}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
        <div className="flex justify-end mt-6 gap-4">
          <button
            onClick={handleCheckout}
            disabled={!localStorage.getItem("authToken")}
            className={`bg-green-500 text-white font-medium px-6 py-2 rounded-lg transition
      ${!localStorage.getItem("authToken") ? "opacity-50 cursor-not-allowed" : "hover:bg-green-600"}`}
          >
            Checkout
          </button>
        </div>
      </div>
    </>
  );
};

export default CartTable;
