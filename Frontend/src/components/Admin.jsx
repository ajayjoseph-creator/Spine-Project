import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../../api/axiosInstance";
import { toast } from "react-toastify";

function Admin() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await axiosInstance.get("admin/getProducts");
        setCategories(res.data.products);
      } catch (error) {
        console.error("Error fetching categories", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  const handleDelete = async (id) => {
    try {
      await axiosInstance.delete(`admin/deleteProduct/${id}`);
      setCategories(categories.filter((item) => item._id !== id));
      toast.success('Product deleted')
    } catch (error) {
      console.error("Failed to delete product", error);
    }
  };

  if (loading) {
    return <p className="text-center mt-10">Loading...</p>;
  }

  return (
    <div className="px-4 mt-6">
      <h2 className="text-5xl font-semibold mb-4">Products</h2>
      <button
        className="bg-green-800 text-white px-4 py-2 rounded-2xl mb-4"
        onClick={() => navigate("/addProduct")}
      >
        Add Products
      </button>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {categories.map((item) => (
          <div key={item._id} className="bg-white shadow rounded-lg p-3">
            <div className="relative group">
              <img
                src={item.image}
                alt={item.name}
                className="rounded-md h-48 w-full object-cover"
              />
            </div>

            <h3 className="mt-2 text-sm font-medium">{item.name}</h3>
            <p className="text-green-600 font-semibold">₹{item.price}</p>
            <p className="text-black font-bold">⭐ {item.review} (0 reviews)</p>

            
            <button
              onClick={() => handleDelete(item._id)}
              className="mt-2 bg-red-600 text-white px-3 py-1 rounded-md hover:bg-red-800 transition"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Admin;
