import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../../api/axiosInstance";

function Category() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await axiosInstance.get("admin/getProducts" );
        setCategories(res.data.products);
      } catch (error) {
        console.error("Error fetching categories", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  if (loading) {
    return <p className="text-center mt-10">Loading...</p>;
  }

  return (
    <div className="px-4 mt-6">
      <h2 className="text-xl font-semibold mb-4">
        Explore our new arrivals
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-4  gap-4">
        {categories.map((item) => (
          <div
            key={item._id}
            className="bg-white shadow rounded-lg p-3"
          >
            
            <div className="relative group">
              <img
                src={item.image}
                alt={item.name}
                className="rounded-md h-48 w-full object-cover"
              />

              
              <div className="absolute  inset-0 bg-black/50 flex items-end justify-center opacity-0 group-hover:opacity-100 transition">
                <button
                  onClick={() => navigate(`/productDetails/${item._id}`)}
                  className="bg-blue-900  text-white- px-25 py-2  rounded-md font-semibold hover:bg-blue-600 hover:text-white transition"
                >
                  Buy Now
                </button>
              </div>
            </div>

            <h3 className="mt-2 text-sm font-medium">
              {item.name}
            </h3>

            <p className="text-green-600 font-semibold">
              ₹{item.price}
            </p>

            <p className="text-black font-bold">
              ⭐ {item.review} (0 reviews)
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Category;
