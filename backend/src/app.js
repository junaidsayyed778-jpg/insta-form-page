const express = require("express");
const cors = require('cors');
const authRoutes = require("./routes/authRoutes")

const app = express();
app.use(cors(
{origin:[
 "http://localhost:3000",  // Create React App
    "http://localhost:5173",  // Vite (your current frontend)
    "http://127.0.0.1:5173"   
  ],  credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS", "PATCH"],
    allowedHeaders: ["Content-Type", "Authorization", "X-Requested-With", "Accept"]
}))
app.use(express.json())

app.use("/api/auth", authRoutes)

module.exports = app