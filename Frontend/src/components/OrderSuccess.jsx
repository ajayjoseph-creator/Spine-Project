import { useNavigate } from "react-router-dom";
import success from '../assets/success.png'

function OrderSuccess() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white">
      
     
      <div className="bg-green-100 py-4">
        <h2 className="text-center text-green-800 font-medium">
          Order Successful
        </h2>
      </div>

      <div className="flex flex-col items-center justify-center mt-28 px-4 text-center">
        
       
        <div className="w-24 h-24 mb-6">
          <img
            src={success}
            alt="Success"
            className="w-full h-full object-contain"
          />
        </div>

        <h1 className="text-xl font-semibold mb-2">
          Thank you for shopping
        </h1>

        <p className="text-gray-500 text-sm max-w-md mb-6">
          Your order has been successfully placed and is now being processed.
        </p>

        <button
          onClick={() => navigate('/home')}
          className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-md font-medium flex items-center gap-2"
        >
          Go to home →
        </button>
      </div>
    </div>
  );
}

export default OrderSuccess;
