import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import axiosInstance from "../../api/axiosInstance";

function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [selectedImage, setSelectedImage] = useState("");
  const navigate=useNavigate()

  useEffect(() => {
    axiosInstance
      .get(`admin/getProduct/${id}`)
      .then((res) => {
        setProduct(res.data.product);
        setSelectedImage(res.data.product.image);
      })
      .catch((err) => console.log(err));
  }, [id]);

  if (!product) return <p className="text-center mt-10">Loading...</p>;

  return (
    <div className="max-w-6xl mx-auto p-6 grid md:grid-cols-2 gap-10">
      

      <div className="flex gap-4">
      
        <div className="flex flex-col gap-3">
          {[product.image, product.image].map((img, i) => (
            <img
              key={i}
              src={img}
              onClick={() => setSelectedImage(img)}
              className="w-20 h-24 object-cover border cursor-pointer hover:border-black"
            />
          ))}
        </div>

        
        <div className="relative">
          <img
            src={selectedImage}
            alt={product.name}
            className="w-full h-[450px] object-cover rounded"
          />
          <button className="absolute top-3 right-3 bg-white p-2 rounded-full shadow">
            🤍
          </button>
        </div>
      </div>

     
      <div>
        <h1 className="text-2xl font-semibold">{product.name}</h1>

      
        <p className="text-sm text-gray-600 mt-1">
          ⭐ {product.review} <span className="text-gray-400">(0 reviews)</span>
        </p>

        <div className="flex items-center gap-3 mt-4">
          <p className="text-green-600 text-2xl font-bold">₹{product.price}</p>
          <p className="line-through text-gray-400">₹1999</p>
          
        </div>

      
        <div className="mt-6">
          <p className="font-semibold mb-2">Select Options</p>
          <p className="text-sm mb-2">
            Size: <span className="font-medium">1-2 Years</span>
          </p>

          <div className="flex gap-2">
            {["1-2 Years", "2-3 Years", "3-4 Years"].map((size) => (
              <button
                key={size}
                className="border px-3 py-1 text-sm rounded hover:border-black"
              >
                {size}
              </button>
            ))}
          </div>
        </div>

       
       

     
        <button onClick={() => navigate(`/order/${product._id}`)} className="mt-8 w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded font-semibold ">
          Buy Now
        </button>

        <p className="text-xs text-gray-500 mt-2">
          Return within 7 days if unused. View return policy
        </p>
      </div>
    </div>
  );
}

export default ProductDetails;
