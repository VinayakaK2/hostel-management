const helmet = require("helmet");
const cors = require("cors");
const rateLimit = require("express-rate-limit");
const mongoSanitize = require("express-mongo-sanitize");
const xssClean = require("xss-clean");
const mongoose = require("mongoose");
const { StatusCodes } = require("http-status-codes");
const AppError = require("../errors/AppError");
const env = require("../config/env");
const { verifyAccessToken } = require("../utils/tokens");

const securityMiddleware = [
  helmet(),
  cors({ origin: env.FRONTEND_ORIGIN, credentials: true }),
  rateLimit({ windowMs: 15 * 60 * 1000, limit: 300 }),
  mongoSanitize(),
  xssClean(),
];

function auth(req, res, next) {
  const header = req.headers.authorization;
  if (!header?.startsWith("Bearer ")) {
    return next(new AppError("Authentication required", StatusCodes.UNAUTHORIZED));
  }
  try {
    req.user = verifyAccessToken(header.split(" ")[1]);
    return next();
  } catch {
    return next(new AppError("Invalid or expired token", StatusCodes.UNAUTHORIZED));
  }
}

function authorize(...roles) {
  return (req, _res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return next(new AppError("Forbidden", StatusCodes.FORBIDDEN));
    }
    return next();
  };
}

function objectIdGuard(paramName) {
  return (req, _res, next) => {
    const value = req.params[paramName];
    if (value && !mongoose.isValidObjectId(value)) {
      return next(new AppError(`Invalid ${paramName}`, StatusCodes.BAD_REQUEST));
    }
    return next();
  };
}

function validate(schema) {
  return (req, _res, next) => {
    const result = schema.safeParse({
      body: req.body,
      query: req.query,
      params: req.params,
    });
    if (!result.success) {
      return next(new AppError("Validation failed", StatusCodes.BAD_REQUEST, result.error.flatten()));
    }
    req.validated = result.data;
    return next();
  };
}

function errorHandler(err, _req, res, _next) {
  const statusCode = err.statusCode || StatusCodes.INTERNAL_SERVER_ERROR;
  return res.status(statusCode).json({
    success: false,
    message: err.message || "Internal server error",
    details: err.details || null,
  });
}

module.exports = { securityMiddleware, auth, authorize, objectIdGuard, validate, errorHandler };
