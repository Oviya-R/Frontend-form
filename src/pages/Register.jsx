import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleRegister = () => {
    if (!username || !password) {
      alert("Please fill in all fields ❌");
      return;
    }

    axios
      .post("http://localhost:5000/register", { username, password })
      .then((res) => {
        if (res.data.success) {
          alert("Registered Successfully ✅");
          navigate("/");
        } else {
          alert(res.data.message);
        }
      })
      .catch((err) => {
        console.error(err);
        alert("Registration failed ❌");
      });
  };

  return (
    <div
      className="relative flex items-center justify-center min-h-screen bg-[url('https://images.unsplash.com/photo-1505761671935-60b3a7427bad')] bg-cover bg-center"
    >
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>

      <div className="relative bg-white/10 backdrop-blur-md p-6 rounded-2xl shadow-lg w-80 text-center text-white">
        <h2 className="text-2xl font-bold mb-4">Register</h2>
        <input
          type="text"
          placeholder="Enter Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full border border-white/50 bg-transparent text-white placeholder-white/70 p-2 mb-3 rounded focus:outline-none"
        />
        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full border border-white/50 bg-transparent text-white placeholder-white/70 p-2 mb-3 rounded focus:outline-none"
        />
        <button
          onClick={handleRegister}
          className="w-full bg-green-500/80 hover:bg-green-600 text-white font-semibold p-2 rounded transition"
        >
          Register
        </button>
      </div>
    </div>
  );
};

export default Register;
