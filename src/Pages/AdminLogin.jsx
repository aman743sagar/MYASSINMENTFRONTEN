import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthContext } from "../context/AuthContext";

export default function AdminLogin() {
  const { login } = useAuthContext();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await login(email, password);
    if (res.success) {
      navigate("/admin");
    } else {
      setError(res.message);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-blue-100 to-purple-200 px-4">
      <form 
        onSubmit={handleSubmit} 
        className="bg-white backdrop-blur-md bg-opacity-70 shadow-xl rounded-2xl w-full max-w-sm sm:max-w-md md:max-w-lg p-6 sm:p-8 md:p-10"
      >
        <h2 className="text-2xl sm:text-3xl font-extrabold mb-6 text-center text-gray-800">Admin Login</h2>
        
        {error && <p className="text-red-500 mb-4 text-center">{error}</p>}
        
        <input 
          type="email" 
          placeholder="Email" 
          value={email} 
          onChange={(e) => setEmail(e.target.value)} 
          className="w-full p-3 mb-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400 placeholder-gray-400 transition-all duration-300" 
          required 
        />
        
        <input 
          type="password" 
          placeholder="Password" 
          value={password} 
          onChange={(e) => setPassword(e.target.value)} 
          className="w-full p-3 mb-6 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400 placeholder-gray-400 transition-all duration-300" 
          required 
        />
        
        <button 
          type="submit" 
          className="w-full py-3 bg-gradient-to-r from-purple-500 to-indigo-500 text-white font-semibold rounded-xl shadow-lg hover:from-indigo-500 hover:to-purple-500 transform hover:-translate-y-1 transition-all duration-300"
        >
          Login
        </button>

        <p className="text-sm text-gray-500 mt-4 text-center">Forgot your password? <a href="#" className="text-purple-500 hover:underline">Reset here</a></p>
      </form>
    </div>
  );
}
