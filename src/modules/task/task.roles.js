import { allRoles } from "../../utils/systemRoles.js";


export const taskRoles = {
    tasksEjsShow: [allRoles.user],
    addTask: [allRoles.user],
    completeTask: [allRoles.user],
    deleteTask: [allRoles.user],
    editTaskEjsShow: [allRoles.user],
    editTask: [allRoles.user],
};