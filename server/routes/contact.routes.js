import express from "express";
import contactCtrl from "../controllers/contact.controller.js";
import authCtrl from "../controllers/auth.controller.js";

const router = express.Router();
const adminOnly = [authCtrl.requireSignin, authCtrl.isAdmin];

// Anyone can send a message through the Contact form.
// Messages contain personal details, so only the admin can read, edit or delete them.
router
  .route("/api/contacts")
  .get(...adminOnly, contactCtrl.list)
  .post(contactCtrl.create)
  .delete(...adminOnly, contactCtrl.removeAll);
router
  .route("/api/contacts/:id")
  .get(...adminOnly, contactCtrl.getById)
  .put(...adminOnly, contactCtrl.update)
  .delete(...adminOnly, contactCtrl.remove);

export default router;
