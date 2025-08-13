const express = require("express");
require("dotenv").config();
const cors = require("cors");
const aiRoutes = require("./src/routes/ai.routes"); // ✅ Correct path

const app = express();
const PORT = 3002;

app.use(cors()); // ✅ Allow all origins for now
app.use(express.json()); // ✅ Middleware to parse JSON

app.use('/ai', aiRoutes); // ✅ Use the router

app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});
