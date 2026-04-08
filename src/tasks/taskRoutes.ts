import {Router} from "express";
import {validateCreateTask, validateTaskObjectId, validateUserObjectId} from "./taskValidate.js";
import * as taskController from "../tasks/taskController.js";
import asyncHandler from "../middleware/asyncHandler.js";

const router = Router();

router.post('/', validateCreateTask, asyncHandler(taskController.createTask));
router.get('/:userId', validateUserObjectId, asyncHandler(taskController.getTaskList));
router.put('/:taskId', validateTaskObjectId, asyncHandler(taskController.updateTaskDetails));
router.delete('/:taskId', validateTaskObjectId, asyncHandler(taskController.deleteTaskDetails));

export default router;