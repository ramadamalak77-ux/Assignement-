
const express = require("express");

const collectionRoutes = require("./routes/collection.routes");

const app = express();

app.use(express.json());

app.use("/", collectionRoutes);

app.use((err, req, res, next) => {
  console.error(err.message);

  res.status(400).json({
    ok: 0,
    error: err.message
  });
});

module.exports = app;