import { Router } from "express";
import * as userController from "./controller/user.controller.js";
import { authentication, authorization } from "../../middleware/auth.js";
import { userRoles } from "./user.roles.js";
import { allFilesExtensions, multerCloud } from "../../utils/multerCloud.js";
import { validation } from "../../middleware/validation.js";
import * as userValidators from './user.validation.js'

const router = Router();

router.get(
    "/profileEjsShow",
    authentication,
    authorization(userRoles.profileEjsShow),
    userController.profileEjsShow
);

router.post(
    "/profilePicture",
    authentication,
    authorization(userRoles.profilePicture),
    multerCloud(allFilesExtensions.image).single("image"),
    userController.profilePicture
);

router.get(
    "/editProfileEjsShow",
    authentication,
    authorization(userRoles.editProfileEjsShow),
    userController.editProfileEjsShow
);

router.post(
    "/editProfile",
    authentication,
    authorization(userRoles.editProfile),
    validation(userValidators.editProfileSchema, "/user/editProfileEjsShow"),
    userController.editProfile
);

export default router;
