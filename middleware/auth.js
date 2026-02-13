// const jwt = require("jsonwebtoken");

import jwt from "jsonwebtoken";


export default function (req, res, next) {
  
  const token = req.headers.authorization || (req.query.token ? `Bearer ${req.query.token}` : null);

  if (!token) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  try {
    const secret = process.env.JWT_SECRET || "default-secret-key";
    const decoded = jwt.verify(token.replace("Bearer ", ""), secret);
    req.user = decoded;
    next();   // added

  } catch (error) {
    return res.status(401).json({ error: "Invalid token" });
  }
};
