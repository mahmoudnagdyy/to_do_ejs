import { connectDB } from "../DB/connection.js";
import authRouter from "./modules/auth/auth.router.js";
import path from "path";
import { globalErrorHandler } from "./utils/errorHandler.js";
import flash from "connect-flash";
import session from "express-session";
import mongoDBStore from "connect-mongodb-session";
import userRouter from './modules/user/user.router.js'
import taskRouter from './modules/task/task.router.js'
import { tasksAlert } from "./utils/crons.js";


const __dirname = path.resolve();

export const bootstrap = (app, express) => {
    app.use(express.json());
    app.use(express.urlencoded({ extended: true }));
    app.use("/views", express.static(path.join(__dirname, "views")));

    const MongoDBStore = mongoDBStore(session)

    var store = new MongoDBStore({
        uri: process.env.DB_LOCAL_URI,
        collection: "mySessions",
    });

    // Catch errors
    store.on("error", function (error) {
        console.log(error);
    });

    // prettier-ignore
    app.use(session({
        secret: "key",
        saveUninitialized: false,
        resave: false,
        store
    }));

    app.use(flash());

    app.use("/auth", authRouter);
    app.use('/user', userRouter)
    app.use("/task", taskRouter);

    app.use(globalErrorHandler);

    tasksAlert()

    app.use("*root", (req, res, next) => {
        return res.send("404 Page Not Found");
    });

    connectDB();
};
