import { Router } from "express";
import { fooBarControllers } from "../controllers/index.js";

const router = Router();

router.route("/foo").get(fooBarControllers.foo);
router.route("/bar").get(fooBarControllers.bar);

export default router
