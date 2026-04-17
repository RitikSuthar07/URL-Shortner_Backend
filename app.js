const express = require("express");
const cors = require("cors");

const urlRoutes = require("./routes/url");
const authRoutes = require("./routes/auth");
const app = express();

app.use(
  cors({
    origin: ["http://localhost:5173", "https://your-frontend-url.vercel.app"],
    credentials: true,
  }),
);
app.use(express.json());

// app.get('/', (req, res) => {
//   res.send('API is running...');
// });

app.use("/api/url", urlRoutes);
app.use("/api/auth", authRoutes);

module.exports = app;
