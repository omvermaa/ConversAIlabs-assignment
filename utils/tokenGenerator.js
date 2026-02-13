// const crypto = require("crypto");

import crypto from "crypto";
// const { getSecretFromDB } = require("./mockDb");

import { getSecretFromDB } from "./mockDb.js";


const generateToken = async (email) => {
  try {
    const secret = await getSecretFromDB();

    return crypto
      .createHmac("sha256", secret)
      .update(email)
      .digest("base64");
  } catch (error) {
    // THE BUG: Empty catch block
    console.error("Token generation failed:", error);
  }
};

// module.exports = { generateToken };

export default { generateToken };
