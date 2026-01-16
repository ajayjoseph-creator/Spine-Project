import { useState } from "react";
import axios from "axios";
import axiosInstance from "../../api/axiosInstance";
import { toast } from "react-toastify";

function AddProduct() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [review, setReview] = useState("");
  const [imageUrl, setImageUrl] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !price || !imageUrl) {
      toast.warning("Name, price, and image URL required!");
      return;
    }

    const productData = { name, price, review, image: imageUrl };

    try {
      await axiosInstance.post("admin/addProduct", productData);
      toast.success("Product added!");
      setName(""); setPrice(""); setReview(""); setImageUrl("");
    } catch (err) {
      toast.error("Error: " + err.message);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-12 p-6 border border-gray-300 rounded-lg shadow-md">
      <h2 className="text-2xl font-semibold text-center mb-6">Add Product</h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="px-3 py-2 border border-gray-300 rounded "
        />
        <input
          type="text"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className="px-3 py-2 border border-gray-300 rounded "
        />
        <textarea
          placeholder="Review"
          value={review}
          onChange={(e) => setReview(e.target.value)}
          className="px-3 py-2 border border-gray-300 rounded "
        />
        <input
          type="text"
          placeholder="Image URL"
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
          className="px-3 py-2 border border-gray-300 rounded "
        />

        <button
          type="submit"
          className="px-4 py-2 bg-orange-500 text-white rounded hover:bg-green-600 transition"
        >
          Submit
        </button>
      </form>
    </div>
  );
}

export default AddProduct;
