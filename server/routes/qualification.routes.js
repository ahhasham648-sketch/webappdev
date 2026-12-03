import express from "express";
import qualificationCtrl from "../controllers/qualification.controller.js";
import authCtrl from "../controllers/auth.controller.js";

const router = express.Router();
const adminOnly = [authCtrl.requireSignin, authCtrl.isAdmin];

// Everyone can view education; only the admin can create, update or delete.
router
  .route("/api/qualifications")
  .get(qualificationCtrl.list)
  .post(...adminOnly, qualificationCtrl.create)
  .delete(...adminOnly, qualificationCtrl.removeAll);
router
  .route("/api/qualifications/:id")
  .get(qualificationCtrl.getById)
  .put(...adminOnly, qualificationCtrl.update)
  .delete(...adminOnly, qualificationCtrl.remove);

export default router;
