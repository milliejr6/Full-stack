import dotenv from "dotenv";
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import userRoutes from "./routes/Userroutes.js";
import courseRoutes from "./routes/courseRoutes.js";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("API IS WORKING");
});

// api endpoint
app.use("/api/users", userRoutes);
app.use("/api/courses", courseRoutes);

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("Mongobd has connected");
    app.listen(5000, () => console.log("Server is running on local host 5000"));
  })
  .catch((err) => console.log(err));
