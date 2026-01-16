import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import axiosInstance from "../../api/axiosInstance";

function Order() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [selectedImage, setSelectedImage] = useState("");
  const navigate=useNavigate()

  const DELIVERY_CHARGE = 50;

  useEffect(() => {
    axiosInstance.get(`admin/getProduct/${id}`)
      .then((res) => {
        setProduct(res.data.product);
        setSelectedImage(res.data.product.image);
      })
      .catch((err) => console.log(err));
  }, [id]);

  if (!product)
    return <p className="text-center mt-10 text-gray-500">Loading...</p>;

  const total = product.price + DELIVERY_CHARGE;

  return (
    <div className="max-w-6xl mx-auto p-6 grid md:grid-cols-3 gap-10">
      
      
      <div className="md:col-span-2 bg-white rounded-xl p-6 shadow-sm">
        <p className="text-sm text-gray-500 mb-4">Book Store Visit</p>

        <div className="flex gap-6">
         

        
          <div className="relative">
            <img
              src={selectedImage}
              alt={product.name}
              className="w-[320px] h-[420px] object-cover rounded-lg"
            />
            <button className="absolute top-3 left-3 bg-white p-2 rounded-full shadow">
              🤍
            </button>
          </div>

          
          
        </div>
        <div className="flex-1">
            <h1 className="text-xl font-semibold">{product.name}</h1>

            <p className="text-sm text-gray-600 mt-1">
              ⭐ 4.5 <span className="text-gray-400">(0 reviews)</span>
            </p>

            <div className="flex items-center gap-3 mt-3">
              <p className="text-green-600 text-xl font-bold">
                ₹{product.price}
              </p>
              <p className="line-through text-gray-400">₹1999</p>
              
            </div>

            {/* Size */}
            <div className="mt-5">
              <p className="text-sm font-medium mb-2">Select Options</p>
              <p className="text-sm mb-2">
                Size: <span className="font-semibold">1-2 Years</span>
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

            
          </div>
      </div>

     
      <div className="bg-white rounded-xl p-6 shadow-sm h-fit">
        <h2 className="text-lg font-semibold mb-4">Summary</h2>

        <div className="space-y-3 text-sm">
          <div className="flex justify-between">
            <span>Price</span>
            <span>₹{product.price}</span>
          </div>

          <div className="flex justify-between">
            <span>Delivery Charge</span>
            <span>₹{DELIVERY_CHARGE}</span>
          </div>

          <hr />

          <div className="flex justify-between font-semibold">
            <span>Total Amount</span>
            <span>₹{total}</span>
          </div>
        </div>

        <button  onClick={() => navigate("/paymentSuccess")} className="mt-6 w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded font-semibold">
          Confirm & Pay ₹{total}
        </button>
      </div>
    </div>
  );
}

export default Order;
