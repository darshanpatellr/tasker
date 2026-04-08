import {Router} from "express";
import {login, getProfile} from "./authController.js";
import {authenticate} from "../middleware/authMiddleware.js";
import asyncHandler from "../middleware/asyncHandler.js";


const router = Router();

router.post('/login', asyncHandler(login));
router.post('/profile', authenticate, asyncHandler(getProfile));

export default router;