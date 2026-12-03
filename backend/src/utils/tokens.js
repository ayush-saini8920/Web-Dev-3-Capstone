const jwt = require("jsonwebtoken");
const crypto = require("crypto");
exports.access = user => jwt.sign({sub:user._id.toString(),type:"access"},process.env.JWT_ACCESS_SECRET,{expiresIn:process.env.JWT_ACCESS_EXPIRES||"15m"});
exports.refresh = user => jwt.sign({sub:user._id.toString(),type:"refresh"},process.env.JWT_REFRESH_SECRET,{expiresIn:process.env.JWT_REFRESH_EXPIRES||"7d"});
exports.hash = token => crypto.createHash("sha256").update(token).digest("hex");
