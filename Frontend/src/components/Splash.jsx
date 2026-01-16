import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Logo from '../assets/logo.png'

const Splash = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/home");
    }, 2000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="h-screen w-full flex flex-col items-center justify-center">
      
      <img src={Logo} alt="Logo" className="w-100 h-100 " />

    </div>
  );
};

export default Splash;
