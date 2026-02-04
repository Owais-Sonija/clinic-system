// importing dependencies
const express = require("express");
const cors = require("cors");
// importing config
require("dotenv").config();

// creating express app
const app = express();

// enabling cors
app.use(cors());

// enabling json parser
app.use(express.json());

// starting server
app.listen(process.env.PORT || 5000, () => {
  console.log(`Server is running on port ${process.env.PORT || 5000}`);
  // return a response on the page
}); 

app.get("/", (req, res) => {
  res.send({ "message": "Clinic API is running" });
});