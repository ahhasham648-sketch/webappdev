import express from "express";
import userCtrl from "../controllers/user.controller.js";
import authCtrl from "../controllers/auth.controller.js";

const router = express.Router();

router
  .route("/api/users")
  .get(authCtrl.requireSignin, authCtrl.isAdmin, userCtrl.list)
  .post(userCtrl.create) // Sign up
  .delete(authCtrl.requireSignin, authCtrl.isAdmin, userCtrl.removeAll);
router
  .route("/api/users/:userId")
  .get(authCtrl.requireSignin, userCtrl.userByID, authCtrl.hasAuthorization, userCtrl.read)
  .put(authCtrl.requireSignin, userCtrl.userByID, authCtrl.hasAuthorization, userCtrl.update)
  .delete(authCtrl.requireSignin, userCtrl.userByID, authCtrl.hasAuthorization, userCtrl.remove);

export default router;
