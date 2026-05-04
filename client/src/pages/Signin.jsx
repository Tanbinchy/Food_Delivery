import { Link, useNavigate } from "react-router-dom";
import { FaEnvelope, FaLock } from "react-icons/fa";
import { useState } from "react";

const Signin = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleSubmit = async (e) => {
    try {
      e.preventDefault();
      const response = await fetch("http://localhost:3001/api/users/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await response.json();
      console.log(data);

      if (!response.ok) alert("Enter valid credentials");

      setForm({ email: "", password: "" });
      localStorage.setItem("userEmail", form.email);
      localStorage.setItem("authToken", data.payload.authToken);
      navigate("/");
    } catch (error) {
      console.error("Signin failed:", error);
      alert("Something wrong and signin failed");
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-tr from-blue-600 via-purple-600 to-indigo-600 px-6 py-20">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-10 space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-extrabold text-gray-800 tracking-wide">
            Welcome Back
          </h2>
          <p className="text-gray-500">
            Sign in to continue your shopping journey.
          </p>
        </div>
        <form className="space-y-6" onSubmit={handleSubmit}>
          <div className="flex flex-col space-y-2">
            <label className="text-sm font-semibold text-gray-700">Email</label>
            <div className="flex items-center border border-gray-300 rounded-xl px-4 py-3 focus-within:ring-2 focus-within:ring-blue-500">
              <FaEnvelope className="text-gray-400 mr-3" />
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Enter your email"
                className="w-full bg-transparent focus:outline-none"
                required
              />
            </div>
          </div>
          <div className="flex flex-col space-y-2">
            <label className="text-sm font-semibold text-gray-700">
              Password
            </label>
            <div className="flex items-center border border-gray-300 rounded-xl px-4 py-3 focus-within:ring-2 focus-within:ring-blue-500">
              <FaLock className="text-gray-400 mr-3" />
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="Enter your password"
                className="w-full bg-transparent focus:outline-none"
                required
              />
            </div>
          </div>
          <div className="flex justify-between items-center text-sm">
            <label className="flex items-center space-x-2 text-gray-600">
              <input type="checkbox" className="accent-blue-600" />
              <span>Remember me</span>
            </label>

            <Link
              to="/forgot_password"
              className="text-blue-600 font-medium hover:underline"
            >
              Forgot password?
            </Link>
          </div>
          <button
            type="submit"
            className="w-full py-3 bg-linear-to-tr from-blue-600 via-purple-600 to-indigo-600 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transition-shadow"
          >
            Sign In
          </button>

          <div className="text-center text-sm text-gray-500">
            Don’t have an account?{" "}
            <Link
              to="/signup"
              className="text-blue-600 font-semibold hover:underline"
            >
              Create one
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Signin;
