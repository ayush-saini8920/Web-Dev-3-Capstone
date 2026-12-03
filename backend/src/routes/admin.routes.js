const r=require("express").Router(),{protect,authorize}=require("../middleware/auth.middleware"),{overview}=require("../controllers/admin.controller");
r.get("/overview",protect,authorize("admin"),overview);module.exports=r;
