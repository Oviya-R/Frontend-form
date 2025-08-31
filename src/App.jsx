import { useState } from "react";
import "./App.css";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function App() {
  const [user, setuser] = useState("");
  const [pass, setpass] = useState("");
  const navigate = useNavigate();

  function handleuser(evt) {
    setuser(evt.target.value);
  }

  function handlepass(evt) {
    setpass(evt.target.value);
  }

  function Check() {
    axios
      .post("https://backend-form-4hav.onrender.com/", { username: user, password: pass })
      .then((res) => {
        if (res.data.success) {
          alert("Login Successful ✅");
        } else {
          alert("Login Failed ❌");
        }
      })
      .catch((err) => {
        console.error(err);
        alert("Something went wrong ❌");
      });
  }

  return (
    <div
      className="relative flex items-center justify-center h-screen bg-[url('https://images.unsplash.com/photo-1506744038136-46273834b3fb')]


 bg-cover bg-center"
    >
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>
      <div className="relative p-6 rounded-2xl w-80 text-center text-white">
        <h1 className="text-2xl font-bold mb-4">Welcome !!!</h1>

        <input
          onChange={handleuser}
          value={user}
          name="username"
          className="w-full border border-white/50 bg-transparent text-white placeholder-white/70 p-2 mb-3 rounded focus:outline-none"
          type="text"
          placeholder="Username"/>
        <input
          onChange={handlepass}
          value={pass}
          name="password"
          className="w-full border border-white/50 bg-transparent text-white placeholder-white/70 p-2 mb-3 rounded focus:outline-none"
          type="password"
          placeholder="Password"/>
        <button
          onClick={Check}
          className="w-full bg-white/20 text-white font-semibold p-2 rounded hover:bg-white/30 transition">
          Login
        </button>

        <p className="mt-3 text-sm">
          Don’t have an account?{" "}
          <Link to="/register" className="text-blue-300 font-semibold">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}

export default App;
