import { Router } from "express";
import { userControllers } from "../controllers/index.js";
import { foo, bar } from "../middleware/index.js";

const router = Router();

router.route("/").get(foo, bar, userControllers.getAllUsers);
router.route("/current")
    .get(foo, userControllers.getSingleUser)
    .delete(foo, userControllers.deleteUser)
    .patch(foo, userControllers.updateUser);

export default router
