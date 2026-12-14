const express = require("express");
const mongoose = require("mongoose");

const app = express();
const PORT = 3001;

app.use(express.json());

app.get("/", (req, res) => {
    res.send("Welcome to DevOps ETE 2 - Updated Homepage!!");
});

app.get("/health", (req, res) => {
    res.json({ status: "OK" });
});

mongoose.connect("mongodb://mongo:27017/devopsdb")
    .then(() => console.log("MongoDB connected"))
    .catch((err) => console.log("MongoDB connection error:", err.message));

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});