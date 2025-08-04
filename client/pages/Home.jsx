import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="flex min-h-screen flex-col md:flex-row items-center mx-auto justify-between bg-gray-50 ">
      {/* left side */}
      <div className="">
        <h1 className=" text-6xl font-bold  px-24">
          Explore the <br /> Latest Courses
        </h1>
        <p className=" text-gray-500 px-24 pt-6">
          Unlock Advanced English Skills through Interactive and Engaging Course{" "}
          <br />
          Materials Always Available.
        </p>
        <div className="pt-5 px-14">
          <Link to={"/Dashboard"}>
            <button className="ml-10 rounded bg-indigo-600 hover:bg-indigo-700 transition text-white py-4 px-20">
              Get Started
            </button>
          </Link>
        </div>
      </div>
      {/* right side  */}
      <div className="flex items-center justify-end  pr-28">
        <img src="./ima.jpg" alt="image" className="   w-99" />
      </div>
    </div>
  );
};

export default Home;
