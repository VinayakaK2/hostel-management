const express = require("express");
const morgan = require("morgan");
const routes = require("./routes");
const { errorHandler, securityMiddleware } = require("./middlewares");

const app = express();
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: false }));
app.use(morgan("dev"));
app.use(securityMiddleware);
app.use("/api/v1", routes);
app.use(errorHandler);

module.exports = app;
