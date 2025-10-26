import express from "express";
import cors from "cors";
import multer from "multer";
import fs from "fs";

const app = express();
const upload = multer({ dest: "uploads/" });

app.use(cors());
app.use(express.json());

// create uploads dir if not exists
if (!fs.existsSync("uploads")) fs.mkdirSync("uploads");

app.get("/", (req, res) => {
  res.send("✅ Backend server working! Use POST /upload to send files.");
});

app.post("/upload", upload.single("file"), (req, res) => {
  console.log("📁 File received:", req.file.originalname);
  res.json({ message: "File uploaded successfully!", filename: req.file.filename });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server ready on port ${PORT}`));
