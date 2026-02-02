import express from "express";
import connectionPool from "./utils/db.mjs";

const app = express();
const PORT = process.env.PORT || 4000;

app.use(express.json());

app.get("/test", (req, res) => {
  return res.json("Server API is working 🚀");
});

// Create a new assignment
app.post("/assignments", async (req, res) => {
  try {
    const { title, content, category, length, status, published_at } = req.body;
    const created_at = new Date();
    const updated_at = new Date();

    const result = await connectionPool.query(
      "INSERT INTO assignments (title, content, category, length, status, created_at, updated_at, published_at) VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *",
      [
        title,
        content,
        category,
        length,
        status,
        created_at,
        updated_at,
        published_at,
      ],
    );
    return res.status(201).json({
      message: "Assignment has been created successfully",
      data: result.rows[0],
    });
  } catch (error) {
    console.error("Error creating assignment:", error);
    return res.status(500).json({
      message: "Failed to create assignment",
    });
  }
});

// Get all assignments
app.get("/assignments", async (req, res) => {
  try {
    const results = await connectionPool.query("SELECT * FROM assignments");
    return res.status(200).json({ data: results.rows });
  } catch (error) {
    console.error("Error fetching assignments:", error);
    return res.status(500).json({
      message:
        "Server could not read assignment because database connection failed",
    });
  }
});

// Get assignment by ID
app.get("/assignments/:assignmentId", async (req, res) => {
  try {
    const { assignmentId } = req.params;
    const result = await connectionPool.query(
      "SELECT * FROM assignments WHERE assignment_id = $1",
      [assignmentId],
    );
    if (result.rows.length === 0) {
      return res
        .status(404)
        .json({ message: "Server could not find a requested assignment" });
    }
    return res.status(200).json({ data: result.rows[0] });
  } catch (error) {
    console.error("Error fetching assignment:", error);
    return res.status(500).json({
      message:
        "Server could not read assignment because database connection failed",
    });
  }
});

// Update assignment by ID
app.put("/assignments/:assignmentId", async (req, res) => {
  try {
    const { assignmentId } = req.params;
    const { title, content, category, length, status, published_at } = req.body;
    const updated_at = new Date();
    const result = await connectionPool.query(
      "UPDATE assignments SET title=$1, content=$2, category=$3, length=$4, status=$5, updated_at=$6, published_at=$7 WHERE assignment_id=$8 RETURNING *",
      [
        title,
        content,
        category,
        length,
        status,
        updated_at,
        published_at,
        assignmentId,
      ],
    );
    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Server could not find a requested assignment to update",
      });
    }
    return res.status(200).json({
      message: "Updated assignment successfully",
      data: result.rows[0],
    });
  } catch (error) {
    console.error("Error updating assignment:", error);
    return res.status(500).json({
      message:
        "Server could not update assignment because database connection failed",
    });
  }
});

// Delete assignment by ID
app.delete("/assignments/:assignmentId", async (req, res) => {
  try {
    const { assignmentId } = req.params;
    const result = await connectionPool.query(
      "DELETE FROM assignments WHERE assignment_id=$1 RETURNING *",
      [assignmentId],
    );
    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Server could not find a requested assignment to delete",
      });
    }
    return res.status(200).json({
      message: "Deleted assignment successfully",
      data: result.rows[0],
    });
  } catch (error) {
    console.error("Error deleting assignment:", error);
    return res.status(500).json({
      message:
        "Server could not delete assignment because database connection failed",
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running at ${PORT}`);
});
