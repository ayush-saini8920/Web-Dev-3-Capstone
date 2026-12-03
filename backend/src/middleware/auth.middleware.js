const jwt=require("jsonwebtoken");
const User=require("../models/User");
const asyncHandler=require("../utils/asyncHandler");
exports.protect=asyncHandler(async(req,res,next)=>{
 const [scheme,token]=(req.headers.authorization||"").split(" ");
 if(scheme!=="Bearer"||!token)return res.status(401).json({success:false,message:"Please sign in first"});
 let payload;try{payload=jwt.verify(token,process.env.JWT_ACCESS_SECRET)}catch{return res.status(401).json({success:false,message:"Invalid or expired session"})}
 if(payload.type!=="access")return res.status(401).json({success:false,message:"Access token required"});
 const user=await User.findById(payload.sub);if(!user)return res.status(401).json({success:false,message:"Account not found"});
 req.user=user;next();
});
exports.authorize=(...roles)=>(req,res,next)=>{if(!req.user||!roles.includes(req.user.role))return res.status(403).json({success:false,message:"Permission denied"});next()};
