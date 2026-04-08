import {Router} from "express";
import * as userController from '../users/userController.js';
import {validateCreateUser, validateObjectId} from "./userValidate.js";
import {authenticate} from "../middleware/authMiddleware.js";
import asyncHandler from "../middleware/asyncHandler.js";

const router = Router();

router.post('/', validateCreateUser, asyncHandler(userController.createUser));
router.put('/:userId', validateObjectId, asyncHandler(userController.updateUser));

export default router;