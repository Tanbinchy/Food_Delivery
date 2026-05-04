import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CardGrid from "../components/CardGrid";
import { useState, useEffect } from "react";
import { FaSearch } from "react-icons/fa";

const Home = () => {
  const [foodItem, setFoodItem] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchFoods = async () => {
      try {
        const response = await fetch("http://localhost:3001/api/foods");
        if (!response.ok) throw new Error("Failed to fetch foods");
        const data = await response.json();
        setFoodItem(data.payload.foods);
      } catch (error) {
        console.error(error);
      }
    };
    fetchFoods();
  }, []);

  const filteredFoods = foodItem.filter((food) =>
    food.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      {/* Search Bar */}
      <div className="relative z-10 flex justify-center mt-24 md:mt-28 px-4">
        <form className="flex items-center w-full max-w-md bg-linear-to-tr from-blue-600 via-purple-600 to-indigo-600 rounded-full shadow-md px-6 py-4 text-white">
          <FaSearch className="text-white mr-2 text-lg" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search your favorite food..."
            className="w-full bg-transparent focus:outline-none text-white placeholder-white/70"
          />
        </form>
      </div>

      {/* Food Cards */}
      <div className="flex-1 mt-1 px-4 md:px-8">
        <CardGrid foods={filteredFoods} />
      </div>
      <Footer />
    </div>
  );
};

export default Home;
