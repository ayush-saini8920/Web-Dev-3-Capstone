const Task=require("../models/Task"),asyncHandler=require("../utils/asyncHandler"),events=require("../events/appEvents");
exports.list=asyncHandler(async(req,res)=>{
 const page=Math.max(parseInt(req.query.page)||1,1),limit=Math.min(Math.max(parseInt(req.query.limit)||8,1),50),filter={owner:req.user._id};
 if(req.query.subject)filter.subject=req.query.subject;
 if(req.query.status)filter.status=req.query.status;
 if(req.query.priority)filter.priority=req.query.priority;
 if(req.query.search)filter.$text={$search:req.query.search};
 const sorts=["dueDate","-dueDate","createdAt","-createdAt","title","-title","priority","-priority"];
 const sort=sorts.includes(req.query.sort)?req.query.sort:"dueDate";
 const [tasks,total]=await Promise.all([Task.find(filter).sort(sort).skip((page-1)*limit).limit(limit),Task.countDocuments(filter)]);
 res.json({success:true,pagination:{page,limit,total,pages:Math.max(1,Math.ceil(total/limit))},tasks});
});
exports.get=asyncHandler(async(req,res)=>{
 const task=await Task.findOne({_id:req.params.id,owner:req.user._id});
 if(!task)return res.status(404).json({success:false,message:"Task not found"});
 res.json({success:true,task});
});
exports.create=asyncHandler(async(req,res)=>{
 const {title,subject,dueDate}=req.body;
 if(!title||!subject||!dueDate)return res.status(400).json({success:false,message:"Title, subject and due date are required"});
 const task=await Task.create({...req.body,owner:req.user._id});
 events.emit("task:created",{title:task.title});res.status(201).json({success:true,task});
});
exports.update=asyncHandler(async(req,res)=>{
 const allowed=["title","subject","description","dueDate","priority","status","estimatedMinutes"],updates={};
 allowed.forEach(k=>{if(req.body[k]!==undefined)updates[k]=req.body[k]});
 const task=await Task.findOneAndUpdate({_id:req.params.id,owner:req.user._id},updates,{new:true,runValidators:true});
 if(!task)return res.status(404).json({success:false,message:"Task not found"});
 res.json({success:true,task});
});
exports.remove=asyncHandler(async(req,res)=>{
 const task=await Task.findOneAndDelete({_id:req.params.id,owner:req.user._id});
 if(!task)return res.status(404).json({success:false,message:"Task not found"});
 res.json({success:true,message:"Task deleted"});
});
exports.summary=asyncHandler(async(req,res)=>{
 const [statusCounts,subjectCounts,total]=await Promise.all([
  Task.aggregate([{$match:{owner:req.user._id}},{$group:{_id:"$status",count:{$sum:1}}}]),
  Task.aggregate([{$match:{owner:req.user._id}},{$group:{_id:"$subject",count:{$sum:1},completed:{$sum:{$cond:[{$eq:["$status","Completed"]},1,0]}}}},{$sort:{count:-1}}]),
  Task.countDocuments({owner:req.user._id})
 ]);
 const completed=statusCounts.find(x=>x._id==="Completed")?.count||0;
 res.json({success:true,total,completed,pending:total-completed,statusCounts,subjectCounts});
});
