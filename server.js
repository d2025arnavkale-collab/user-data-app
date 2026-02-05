const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");

const User = require("./model");

const app = express();

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(cors());
app.use(express.static("public"));

// ✅ MongoDB Atlas Connection (FIXED)
mongoose.connect(
  "mongodb+srv://d2025arnavkale:Arnavmanojkale401@cluster0.wy3jtku.mongodb.net/userdb"
)
.then(() => {
  console.log("MongoDB Connected");
})
.catch((err) => {
  console.log("MongoDB Connection Error:", err);
});

// Route to store user data
app.post("/register", async (req, res) => {
  try {
    const user = new User({
      name: req.body.name,
      email: req.body.email,
      age: req.body.age
    });

    await user.save();
    res.send("User Data Saved Successfully!");
  } catch (error) {
    res.status(500).send("Error saving data");
  }
});

// Start server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Server running on port", PORT);
});
