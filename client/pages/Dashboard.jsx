import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Dashboard = () => {
  const [courses, setCourses] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [editId, setEditId] = useState(null);
  const [user, setUser] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    if (!token) {
      navigate("/login");
      alert("You need to login first");
    }
    fetchUser();
    fetchCourses();
    console.log(token);
  }, []);

  const token = localStorage.getItem("token");

  const fetchUser = async () => {
    const res = await axios.post(
      "http://localhost:5000/api/users/me",
      {},
      {
        headers: { Authorization: token },
      }
    );
    setUser(res.data);
    console.log(res.data);
    console.log(token);
  };

  // get courses
  const fetchCourses = async () => {
    const res = await axios.get("http://localhost:5000/api/courses/", {
      headers: { Authorization: token },
    });
    setCourses(res.data);
  };
  // handle submit - add or edit courses
  const handleSubmit = async () => {
    if (!title.trim()) return;
    if (editId) {
      // EDIT COURSE
      await axios.put(
        `http://localhost:5000/api/courses/${editId}`,
        { title, description },
        { headers: { Authorization: token } }
      );
    } else {
      // ADD
      await axios.post(
        "http://localhost:5000/api/courses/",
        { title, description },
        { headers: { Authorization: token } }
      );
    }
    setTitle("");
    setDescription("");
    setEditId(null);
    fetchCourses();
  };
  // get course id needed to edit courses
  const handleEdit = (course) => {
    setTitle(course.title);
    setDescription(course.description);
    setEditId(course._id);
  };
  // cancelled edit
  const handleCancelEdit = () => {
    setTitle("");
    setDescription("");
    setEditId(null);
  };

  // deletecourse
  const deleteCourse = async (id) => {
    await axios.delete(`https://localhost:5000/api/courses/${id}`, {
      headers: { Authorization: token },
    });
    fetchCourses();
  };

  return (
    <div className="bg-gray-50 min-h-screen p-8">
      <div className=" flex flex-col md:flex-row items-center mx-auto justify-between  ">
        {/* left side */}
        <div className=" pb-10 ">
          <h1 className="font-bold px-16 text-4xl">Dashboard</h1>
          <p className="text-sm px-16 text-gray-400 pt-2">
            Logged in as: <span className="font-semibold">{user?.name}</span> (
            {user?.email})
          </p>
        </div>
        {/* right side  */}
        <div className="px-24">
          <button
            onClick={() => {
              localStorage.removeItem("token");
              navigate("/");
            }}
            className="rounded bg-red-600 hover:bg-red-700 transition text-white py-4 px-10"
          >
            Logout
          </button>
        </div>
      </div>
      <div className="bg-white shadow px-20 rounded">
        <h1 className=" font-bold  px-4 text-2xl mt-10 pt-4">Add New Course</h1>
        <div className="flex justify-between gap-4  p-4 rounded">
          <input
            type="text"
            placeholder="Course Title"
            className="w-1/2 border border-gray-200 rounded px-4 py-2"
          />
          <input
            type="text"
            placeholder="Description"
            className="w-1/2 border border-gray-200 rounded px-4 py-2"
          />
        </div>
        <div className=" pt-4 px-4 rounded">
          <button className="rounded mb-8 bg-blue-600 hover:bg-blue-700 transition text-white py-4 px-8">
            Add Course
          </button>
        </div>
      </div>

      <div className="bg-white shadow rounded mt-8">
        <h1 className=" text-2xl px-22 pt-4 font-bold">Your Courses</h1>
        <p className="text-gray-300 text-sm px-22 mt-3 pb-6">
          No courses added yet.
        </p>
      </div>
      {/* add or edit course form  */}
      <div className="p-6 rounded shadow mb-8"></div>
      <h1 className="text-2xl font-semibold">
        {editId ? "Edit course" : "Add New Course"}
      </h1>
      <form className="grid grid-cols-1 md:grid-cols-2 gap-4" action="">
        <input
          placeholder="Course title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="border p-3 rounded w-full"
          type="text"
        />
        <input
          placeholder="Course Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="border p-3 rounded w-full"
          type="text"
        />
      </form>

      {/* Add edit and cancel button  */}
      <div className="flex items-center space-x-4">
        <button
          onClick={handleSubmit}
          className="px-6 py-2 mt-3 rounded text-white bg-indigo-500 hover:bg-indigo-400"
        >
          {editId ? "Save Changes" : "Add Course"}
        </button>
        {editId && (
          <button
            onClick={handleCancelEdit}
            className="px-6 py-2 mt-3 rounded text-white bg-red-500 hover:bg-red-400"
          >
            cancel
          </button>
        )}
      </div>
      {/* View courses in the database  */}
      <div className="p-6 rounded shadow mb-8 mt-3 ">
        <h1 className="text-2xl font-semibold mb-4">Your Courses</h1>
        <div className="bg-white p-6 rounded shadow">
          <h2 className="text-2xl font-semibold mb-4">Your Courses</h2>
          {courses.length === 0 ? (
            <p className="text-gray-500">No courses added yet.</p>
          ) : (
            <ul className="space-y-4">
              {courses.map((course) => (
                <li
                  key={course._id}
                  className="flex flex-col md:flex-row md:justify-between md:items-center border p-4 rounded"
                >
                  <div className="mb-4 md:mb-0">
                    <h3 className="text-xl font-bold">{course.title}</h3>
                    <p className="text-gray-600">{course.description}</p>
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleEdit(course)}
                      className="bg-yellow-500 text-white px-4 py-1 rounded hover:bg-yellow-600"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => deleteCourse(course._id)}
                      className="bg-red-500 text-white px-4 py-1 rounded hover:bg-red-600"
                    >
                      Delete
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
