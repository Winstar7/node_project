const express = require("express");
const cors = require("cors");

const creditsRoutes = require("./routes/credits.routes");

const app = express();

// Middlewares
app.use(cors());
app.use(express.json()); 

// Routes
app.use("/", creditsRoutes);

// Health check route (IMPORTANT for Render)
app.get("/", (req, res) => {
  res.send("User Credits API is running 🚀");
});

// Server start
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});