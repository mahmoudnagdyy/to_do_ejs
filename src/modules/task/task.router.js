import { Router } from "express";
import * as taskController from "./controller/task.controller.js";
import { authentication, authorization } from "../../middleware/auth.js";
import { taskRoles } from "./task.roles.js";
import { validation } from "../../middleware/validation.js";
import * as taskValidators from "./task.validation.js";

const router = Router();

router.get(
    "/tasksEjsShow",
    authentication,
    authorization(taskRoles.tasksEjsShow),
    taskController.tasksEjsShow
);

router.post(
    "/addTask",
    authentication,
    authorization(taskRoles.addTask),
    validation(taskValidators.addTaskSchema, "/task/tasksEjsShow"),
    taskController.addTask
);

router.get(
    "/completeTask/:taskID",
    authentication,
    authorization(taskRoles.completeTask),
    taskController.completeTask
);

router.get(
    "/deleteTask/:taskID",
    authentication,
    authorization(taskRoles.deleteTask),
    taskController.deleteTask
);

router.get(
    "/editTaskEjsShow",
    authentication,
    authorization(taskRoles.editTaskEjsShow),
    taskController.editTaskEjsShow
);

router.post(
    "/editTask",
    authentication,
    authorization(taskRoles.editTask),
    validation(taskValidators.editTaskSchema, "/task/editTaskEjsShow"),
    taskController.editTask
);

export default router;
