import express from "express";
import jwt from "jsonwebtoken";
import Course from "../models/Course.js";

const router = express.Router();

// confirm user id token token before letting the users add or edit courses
const verifyToken = (req, res, next) => {
  const token = req.headers["authorization"];
  if (!token) return res.sendStatus(401);
  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if (err) return res.sendStatus(401);
    next();
  });
};

// add a course
router.post("/", verifyToken, async (req, res) => {
  const { title, description } = req.body;
  try {
    const course = await Course.create({
      title,
      description,
      userId: req.userId,
    });
    res.json(course);
  } catch (error) {
    console.log(err);
    res.status(500).json({ message: "Failed to add course" });
  }
});

// get all my courses
router.get("/", verifyToken, async (req, res) => {
  const courses = await Course.find({ userId: req.userId });
  res.json(courses);
});

// update a course
router.put("/:id", verifyToken, async (req, res) => {
  const { title, description } = req.body;
  const course = await Course.findByIdAndUpdate(
    { _id: req.params.id },
    { userId: req.userId },
    { title, description },
    { new: true }
  );
  res.json(course);
});

// delete a course
router.delete("/:id", verifyToken, async (req, res) => {
  await Course.findOneAndDelete({ _id: req.params.id, userId: req.userId });
  res.status(200).json({
    message: "Course was deleted",
  });
});

// get all courses (puplic)
router.get("/all", async (req, res) => {
  const courses = await Course.find().populate("userId", ["name", "email"]);
  res.json(courses);
});

export default router;
