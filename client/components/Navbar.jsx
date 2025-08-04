import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div className=" px-14">
      <div className=" flex justify-between items-center  py-6 px-4 md:px-4">
        <Link to={"/"}>
          <h1 className=" font-bold text-3xl hover:scale-105">Logo</h1>
        </Link>

        {/* Nvavab link */}
        <div className="hidden md:flex space-x-8 text-sm">
          <Link to={"/"}>
            <p className="hover:text-gray-400 transition">Home</p>
          </Link>
          <Link to={"/Courses"}>
            <p className="hover:text-gray-400 transition">Courses</p>
          </Link>
          <Link to={"/Dashboard"}>
            <p className="hover:text-gray-400 transition">Dashboard</p>
          </Link>
        </div>
        <div>
          <Link to={"/Login"}>
            <button className=" font-bold py-4 px-10 border border-yellow-300 rounded-lg  duration-300 hover:scale-105">
              Login
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
