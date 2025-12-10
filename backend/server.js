const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const vetsRoutes = require("./routes/vets");
const adminRoutes = require("./routes/admin");
const reviewRoutes = require("./routes/reviews");
const path = require("path");

const app = express();

app.use(cors());
app.use(bodyParser.json());

// Serve uploaded images
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Routes
app.use("/vets", vetsRoutes);
app.use("/admin", adminRoutes);
app.use("/reviews", reviewRoutes);

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});
