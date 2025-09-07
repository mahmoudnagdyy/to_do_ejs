import { Router } from "express";
import * as authController from './controller/auth.controller.js'
import { validation } from "../../middleware/validation.js";
import * as authValidators from './auth.validation.js'
import { authentication } from "../../middleware/auth.js";

const router = Router()

router.get("/signupEjsShow", authController.signupEjsShow);
router.post('/signup', validation(authValidators.signupSchema, '/auth/signupEjsShow'), authController.signup)

router.get('/confirmEjsShow', authController.confirmEjsShow)
router.get('/confirmEmail/:token', authController.confirmEmail)

router.get("/loginEjsShow", authController.loginEjsShow);
router.post('/login', authController.login)

router.get('/logout', authentication, authController.logout)


export default router