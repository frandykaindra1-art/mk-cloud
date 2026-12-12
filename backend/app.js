const express = require("express");
const app = express();
app.use(express.json());
const PORT = process.env.PORT || 3000;

const taskRoutes = require("./routes/taskRoutes");

const cors = require("cors");
app.use(cors());

app.use("/tasks", taskRoutes);

app.get("/", (req, res) => {
  res.send("Task Management API");
});

app.listen(PORT, () => {
  console.log(`Server berjalan pada port ${PORT}`);
});
