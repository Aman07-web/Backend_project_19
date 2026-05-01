const express = require("express");
const studentRoutes = require("./routes/studentRoutes");

const app = express();
const PORT = 3000;

// middleware
app.use(express.json());

// routes
app.use("/students", studentRoutes);

// wrong route handling
app.use((req, res) => {
  res.status(404).json({
    message: "Route not found"
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});