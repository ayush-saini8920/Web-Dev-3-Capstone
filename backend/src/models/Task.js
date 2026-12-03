const mongoose = require("mongoose");
const schema = new mongoose.Schema({
 title:{type:String,required:true,trim:true,maxlength:120},
 subject:{type:String,required:true,trim:true,maxlength:60},
 description:{type:String,default:"",maxlength:1000},
 dueDate:{type:Date,required:true},
 priority:{type:String,enum:["Low","Medium","High"],default:"Medium"},
 status:{type:String,enum:["Pending","In Progress","Completed"],default:"Pending"},
 estimatedMinutes:{type:Number,default:30,min:5,max:1440},
 owner:{type:mongoose.Schema.Types.ObjectId,ref:"User",required:true,index:true}
},{timestamps:true});
schema.index({title:"text",description:"text",subject:"text"});
schema.index({owner:1,dueDate:1});
module.exports=mongoose.model("Task",schema);
