require("dotenv").config();
const express = require("express");
const morgan = require("morgan");
const cors = require("cors");
const connectDB = require("./config/db");
const todosRouter = require("./routes/todos");

const app = express();
const PORT = process.env.PORT || 3000;

// Connect to MongoDB
connectDB();

// Middleware
app.use(morgan("dev")); // request logging (logs method, url, status, response time)
app.use(cors());
app.use(express.json()); // parse application/json

// Routes
app.get("/", (req, res) => res.json({ message: "Express + MongoDB CRUD API" }));
app.use("/api/todos", todosRouter);

// 404 handler
app.use((req, res) => res.status(404).json({ error: "Not Found" }));

// Global error handler (simple)
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Something went wrong" });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
