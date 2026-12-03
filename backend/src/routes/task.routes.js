const r=require("express").Router(),c=require("../controllers/task.controller"),{protect}=require("../middleware/auth.middleware");
r.use(protect);r.get("/summary",c.summary);r.get("/",c.list);r.get("/:id",c.get);r.post("/",c.create);r.patch("/:id",c.update);r.delete("/:id",c.remove);module.exports=r;
