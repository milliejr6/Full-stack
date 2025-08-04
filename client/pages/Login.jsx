import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/users/login", {
        email,
        password,
      });
      localStorage.setItem("token", res.data.token);
      navigate("/Dashboard");
    } catch (error) {
      alert(`login failed ${error.message}`);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50">
      <div className="max-w-md shadow shadow-gray-300 w-full p-10 rounded">
        <h1 className="text-3xl mb-4 font-bold">Login to your account</h1>
        <p className="text-sm mb-4 text-gray-300">Good to have you back.</p>
        <form onSubmit={handleLogin} className="space-y-4">
          <input
            type="email"
            placeholder="Email"
            className="w-full border border-gray-400 hover:border-gray-600 rounded px-4 py-2 "
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full border border-gray-400  hover:border-gray-600 rounded px-4 py-2"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button
            type="submit"
            className="bg-indigo-400 w-full text-white rounded hover:bg-indigo-500 px-4 py-2"
          >
            Login
          </button>
        </form>
        <p className="mt-4 text-center text-sm text-gray-400">
          Don't have an account?
          <Link to="/SignUP" className="text-indigo-500 pl-2">
            SignUp
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
