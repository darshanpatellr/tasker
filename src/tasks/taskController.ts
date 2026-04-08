import {Request, Response} from "express";
import {CreateTaskBody, TaskStatus, UpdateTaskBody, TaskPriority} from "./taskTypes.js";
import {creatTask, deleteTask, getTaskListByUserId, updateTask} from "./taskModel.js";

export async function createTask(request: Request, response: Response): Promise<void> {
    const {title, description, status, priority, userId} = request.body as CreateTaskBody;

    const taskId = await creatTask({title, description, status, priority, userId});

    if (!taskId) {
        response.status(400).json({
            statusCode: 400,
            message: 'Task creation failed!',
        });
        return;
    }

    response.status(201).json({
        statusCode: 200,
        message: 'Task created!',
        data: {
            taskId
        }
    });
}

export async function getTaskList(request: Request, response: Response): Promise<void> {
    const taskList = await getTaskListByUserId(request.params.userId.toString());

    if (!taskList || !taskList.length) {
        response.status(400).json({
            statusCode: 400,
            message: 'Task list not found!',
        });
        return;
    }

    response.status(200).json({
        statusCode: 200,
        message: 'Task list fetched successfully',
        data: {
            taskList
        }
    });
}

export async function updateTaskDetails(request: Request, response: Response): Promise<void> {
    const taskId = await updateTask(request.params.taskId.toString(),  request.body  as UpdateTaskBody);

    if (!taskId) {
        response.status(400).json({
            statusCode: 400,
            message: 'Task update failed!',
        });
        return;
    }

    if(taskId===0){
        response.status(400).json({
            statusCode: 400,
            message: 'Task not found!',
        })
    }

    response.status(200).json({
        statusCode: 200,
        message: 'Task updated successfully',
    });
}

export async function deleteTaskDetails(request: Request, response: Response): Promise<void> {
    const deletedCount = await deleteTask(request.params.taskId.toString());

    if (!deletedCount || deletedCount === 0) {
        response.status(400).json({
            statusCode: 400,
            message: 'Task deleted failed!',
        });
        return;
    }


    response.status(200).json({
        statusCode: 200,
        message: 'Task deleted successfully',
    });
}