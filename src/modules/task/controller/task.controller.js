import { asyncHandler } from "../../../utils/errorHandler.js";
import taskModel from '../../../../DB/model/Task.model.js'




export const tasksEjsShow = async (req, res, next) => {
    const {id} = req.session.user
    const tasks = await taskModel.find({userID: id})

    return res.render("tasks.ejs", {
        pageTitle: "Tasks",
        taskExistError: req.flash("taskExistError")[0],
        userTasks: tasks,
        validationErrors: req.flash("validationErrors"),
        oldData: req.flash("oldData")[0],
        taskCreated: req.flash("taskCreated")[0],
        taskCompleted: req.flash("taskCompleted")[0],
        taskDeleted: req.flash("taskDeleted")[0],
    });
};


export const addTask = asyncHandler(
    async (req, res, next) => {
        const {title} = req.body

        const checkTask = await taskModel.findOne({title})
        if(checkTask){
            req.flash('taskExistError', 'Task Already Exist')
            req.flash('oldData', req.body)
            return res.redirect("/task/tasksEjsShow");
        }

        const task = await taskModel.create({title, userID: req.session.user.id})

        req.flash('taskCreated', 'Task Created Successfully')
        return res.redirect("/task/tasksEjsShow");
    }
)


export const completeTask = asyncHandler(
    async (req, res, next) => {
        const {taskID} = req.params
        
        const checkTask = await taskModel.findById(taskID)
        if(!checkTask){
            req.flash('taskNotFoundError', 'Task Not Found')
            return res.redirect('/task/tasksEjsShow')
        }

        await taskModel.updateOne({_id: taskID}, {isCompleted: true})
        req.flash("taskCompleted", "taskCompleted");
        return res.redirect('/task/tasksEjsShow')
    }
)

export const deleteTask = asyncHandler(
    async (req, res, next) => {
        const {taskID} = req.params
        await taskModel.deleteOne({_id: taskID})
        req.flash("taskDeleted", "taskDeleted");
        return res.redirect('/task/tasksEjsShow')
    }
)


export const editTaskEjsShow = async (req, res, next) => {

    const {taskID} = req.query
    // if(!req.flash('taskID')[0]){
    //     taskID = req.query.taskID;
    //     req.flash("taskID", taskID);
    // }
    // else{
    //     taskID = req.flash('taskID')
    // }
    const task = await taskModel.findById(taskID)
    return res.render("edit_task.ejs", {
        pageTitle: "Edit Task",
        task,
        validationErrors: req.flash("validationErrors"),
        oldData: req.flash("oldData")[0],
        taskExistError: req.flash("taskExistError")[0],
        titleExistError: req.flash("titleExistError")[0],
        titleSameError: req.flash("titleSameError"),
    });
}


export const editTask = asyncHandler(
    async (req, res, next) => {
        const {taskID} = req.query
        const{title} = req.body

        const checkTask = await taskModel.findById(taskID)
        if(!checkTask){
            req.flash('taskExistError', 'Task Not Found')
            return res.redirect(`/task/editTaskEjsShow?taskID=${taskID}`);
        }

        if(checkTask.title == title){
            req.flash('titleSameError', 'Old And New Title Are Same')
            return res.redirect(`/task/editTaskEjsShow?taskID=${taskID}`);
        }

        const checkTitle = await taskModel.findOne({title})
        if(checkTitle){
            req.flash('titleExistError', 'Task Already Exist')
            return res.redirect(`/task/editTaskEjsShow?taskID=${taskID}`);
        }
        
        await taskModel.updateOne({_id: taskID}, {title})
        return res.redirect('/task/tasksEjsShow')
    }
)