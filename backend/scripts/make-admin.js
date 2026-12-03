require("dotenv").config();
const mongoose=require("mongoose"),User=require("../src/models/User");
(async()=>{try{
 if(!process.env.MONGODB_URI)throw new Error("Set MONGODB_URI in .env");
 await mongoose.connect(process.env.MONGODB_URI);const email=process.argv[2];
 if(!email)throw new Error("Usage: npm run make-admin -- email@example.com");
 const user=await User.findOneAndUpdate({email:email.toLowerCase()},{role:"admin"},{new:true});
 if(!user)throw new Error("No account found for that email");console.log(`${user.email} is now admin`);
}catch(e){console.error(e.message);process.exitCode=1}finally{await mongoose.disconnect()}})();
