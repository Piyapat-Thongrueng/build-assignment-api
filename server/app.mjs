import express from "express";
import connectionPool from "./utils/db.mjs";
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 4001;
app.use(express.json());
app.use(
  cors({
    origin: [
      "http://localhost:4001",
      "http://localhost:5173",
      "http://localhost:3000",
      "https://mistu-blog-platform.vercel.app/",
    ],
  }),
);

app.get("/test", (req, res) => {
  return res.json("Server API is working 🚀");
});

app.get("/health", (req, res) => {
  res.status(200).json({ message: "OK" });
});

app.post("/assignments", async (req, res) => {
  //validate body ก่อน try
  const { title, content, category } = req.body;

  if (!title || !content || !category) {
    return res.status(400).json({
      message:
        "Server could not create assignment because there are missing data from client",
    });
  }
  try {
    const newPost = {
      ...req.body,
      created_at: new Date(),
      updated_at: new Date(),
      published_at: new Date(),
    };

    await connectionPool.query(
      `INSERT INTO assignments (title, content, category, created_at, updated_at, published_at)
      VALUES($1, $2, $3, $4, $5, $6)`,
      [
        newPost.title,
        newPost.content,
        newPost.category,
        newPost.created_at,
        newPost.updated_at,
        newPost.published_at,
      ],
    );
    return res.status(201).json({ message: "Created assignment successfully" });
  } catch (error) {
    return res.status(500).json({
      message: "Server could not create assignment because database connection",
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running at ${PORT}`);
});
