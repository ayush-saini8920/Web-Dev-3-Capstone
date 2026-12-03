const EventEmitter = require("events");
const events = new EventEmitter();
events.on("student:registered",({email})=>console.log(`[event] Registered: ${email}`));
events.on("task:created",({title})=>console.log(`[event] Task created: ${title}`));
module.exports=events;
