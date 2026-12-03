const jwt=require("jsonwebtoken"),User=require("../models/User"),tokens=require("../utils/tokens"),events=require("../events/appEvents"),asyncHandler=require("../utils/asyncHandler");
const safe=user=>({id:user._id,name:user.name,email:user.email,role:user.role});
exports.register=asyncHandler(async(req,res)=>{
 const {name,email,password}=req.body;
 if(!name||!email||!password)return res.status(400).json({success:false,message:"Name, email and password are required"});
 if(String(password).length<8)return res.status(400).json({success:false,message:"Password must be at least 8 characters"});
 const user=await User.create({name,email,password}),accessToken=tokens.access(user),refreshToken=tokens.refresh(user);
 user.refreshTokenHash=tokens.hash(refreshToken);await user.save();events.emit("student:registered",{email:user.email});
 res.status(201).json({success:true,user:safe(user),accessToken,refreshToken});
});
exports.login=asyncHandler(async(req,res)=>{
 const {email,password}=req.body;if(!email||!password)return res.status(400).json({success:false,message:"Email and password are required"});
 const user=await User.findOne({email:email.toLowerCase()}).select("+password +refreshTokenHash");
 if(!user||!(await user.comparePassword(password)))return res.status(401).json({success:false,message:"Incorrect email or password"});
 const accessToken=tokens.access(user),refreshToken=tokens.refresh(user);user.refreshTokenHash=tokens.hash(refreshToken);await user.save();
 res.json({success:true,user:safe(user),accessToken,refreshToken});
});
exports.refresh=asyncHandler(async(req,res)=>{
 const {refreshToken}=req.body;if(!refreshToken)return res.status(400).json({success:false,message:"Refresh token required"});
 let payload;try{payload=jwt.verify(refreshToken,process.env.JWT_REFRESH_SECRET)}catch{return res.status(401).json({success:false,message:"Invalid refresh token"})}
 if(payload.type!=="refresh")return res.status(401).json({success:false,message:"Refresh token required"});
 const user=await User.findById(payload.sub).select("+refreshTokenHash");
 if(!user||user.refreshTokenHash!==tokens.hash(refreshToken))return res.status(401).json({success:false,message:"Refresh token revoked"});
 const accessToken=tokens.access(user),nextRefresh=tokens.refresh(user);user.refreshTokenHash=tokens.hash(nextRefresh);await user.save();
 res.json({success:true,user:safe(user),accessToken,refreshToken:nextRefresh});
});
exports.logout=asyncHandler(async(req,res)=>{
 const user=await User.findById(req.user._id).select("+refreshTokenHash");user.refreshTokenHash=null;await user.save();
 res.json({success:true,message:"Logged out"});
});
