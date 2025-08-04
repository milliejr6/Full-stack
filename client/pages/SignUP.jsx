import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const SignUP = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/users/register", {
        name,
        email,
        password,
      });
      alert("Sigup was successfull");
      navigate("/Login");
    } catch (error) {
      alert(`sign failed ${error.message}`);
    }
  };
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50">
      <div className="max-w-md shadow shadow-gray-300 w-full p-10 rounded">
        <h1 className="text-3xl mb-4 font-bold">Create an account</h1>
        <p className="text-sm mb-4 text-gray-300">It's quick and easy.</p>
        <form onSubmit={handleSignup} className="space-y-4">
          <input
            type="text"
            placeholder=" Full Name"
            className="w-full border border-gray-400  hover:border-gray-600 rounded px-4 py-2"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <input
            type="email"
            placeholder="Email"
            className="w-full border border-gray-400  hover:border-gray-600 rounded px-4 py-2 "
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
            Create Account
          </button>
        </form>
        <p className="mt-4 text-center  text-sm text-gray-400">
          Already have an account?
          <Link to="/login" className="text-indigo-500 pl-2">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default SignUP;
