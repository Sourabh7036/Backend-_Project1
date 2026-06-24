import express from "express";
import dotenv from "dotenv";
import ConnectDb from "./db/db.js";
import post from "./routes/postRoute.js";
import multer from "multer";
import imagekit from "./services/cloudServices.js";

dotenv.config();
ConnectDb();
const app = express();

const PORT = process.env.PORT || 5000;
app.use(express.json());

app.use("/post", post);
app.get("/sher", (req, res) => {
  res.send("Sher is alive");
});

app.listen(PORT, () => {
  console.log(`Server is running at ${PORT}`);
});
