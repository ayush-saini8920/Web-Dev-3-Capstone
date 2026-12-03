const User=require("../models/User"),Task=require("../models/Task"),asyncHandler=require("../utils/asyncHandler");
exports.overview=asyncHandler(async(req,res)=>{
 const [students,tasks,statusCounts]=await Promise.all([User.countDocuments({role:"student"}),Task.countDocuments(),Task.aggregate([{$group:{_id:"$status",count:{$sum:1}}}])]);
 res.json({success:true,overview:{students,tasks,statusCounts}});
});
