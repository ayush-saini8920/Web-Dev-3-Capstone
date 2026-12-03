const r=require("express").Router(),c=require("../controllers/auth.controller"),{protect}=require("../middleware/auth.middleware");
r.post("/register",c.register);r.post("/login",c.login);r.post("/refresh",c.refresh);r.post("/logout",protect,c.logout);module.exports=r;
