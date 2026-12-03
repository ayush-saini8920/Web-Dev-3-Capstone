const r=require("express").Router(),{me}=require("../controllers/user.controller"),{protect}=require("../middleware/auth.middleware");
r.get("/me",protect,me);module.exports=r;
