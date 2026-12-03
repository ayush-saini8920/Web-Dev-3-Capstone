const asyncHandler=require("../utils/asyncHandler");
exports.me=asyncHandler(async(req,res)=>res.json({success:true,user:{id:req.user._id,name:req.user.name,email:req.user.email,role:req.user.role,createdAt:req.user.createdAt}}));
