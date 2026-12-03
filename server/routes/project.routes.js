import express from "express";
import projectCtrl from "../controllers/project.controller.js";
import authCtrl from "../controllers/auth.controller.js";

const router = express.Router();
const adminOnly = [authCtrl.requireSignin, authCtrl.isAdmin];

// Everyone can view projects; only the admin can create, update or delete.
router
  .route("/api/projects")
  .get(projectCtrl.list)
  .post(...adminOnly, projectCtrl.create)
  .delete(...adminOnly, projectCtrl.removeAll);
router
  .route("/api/projects/:id")
  .get(projectCtrl.getById)
  .put(...adminOnly, projectCtrl.update)
  .delete(...adminOnly, projectCtrl.remove);

export default router;
