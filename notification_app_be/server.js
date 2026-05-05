require("dotenv").config();
const express = require("express");
const Log = require("../logging_middleware/logger");

const app = express();
app.use(express.json());


app.get("/", async (req, res) => {
  await Log("backend", "info", "route", "root endpoint hit");
  res.send("OK");
});

app.get("/error", async (req, res) => {
  app.get("/error", (req, res) => {
  Log("backend", "error", "handler", "test error");

  res.send("Log sent successfully");
});
}); 

app.get("/db", async (req, res) => {
  await Log("backend", "fatal", "db", "database connection failed");
  res.send("DB error logged");
});
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

console.log("ENV CHECK:", {
  CLIENT_ID: process.env.CLIENT_ID,
  CLIENT_SECRET: process.env.CLIENT_SECRET,
});