import schedule from 'node-schedule'
import { sendEmail } from './sendEmail.js';
import taskModel from '../../DB/model/Task.model.js';




export const tasksAlert = async () => {

    const tasks = await taskModel.find({isCompleted: false}).populate([
        {
            path: 'userID',
            select: 'email -_id'
        }
    ])

    schedule.scheduleJob("0 0 */10 * * *", function () {
        for (const task of tasks) {
            sendEmail({
                to: task.userID.email,
                subject: "In-Completed Tasks",
                html: `
                    <p>Task <strong>${task.title}</strong> Is In-Completed</p>
                `,
            });
        }
    });

}
