import { asyncHandler } from "../../../utils/errorHandler.js";
import userModel from "../../../../DB/model/User.model.js";
import { sendEmail } from "../../../utils/sendEmail.js";
import jwt from 'jsonwebtoken'
import bcrypt from "bcryptjs";


export const signupEjsShow = (req, res, next) => {
    return res.render("signup.ejs", {
        pageTitle: "Signup",
        emailExistError: req.flash("emailExistError")[0],
        oldData: req.flash("oldData")[0],
        validationErrors: req.flash("validationErrors"),
        tokenError: req.flash("tokenError")[0],
        notExistError: req.flash("notExistError")[0],
        registerError: req.flash("registerError")[0],
        roleError: req.flash('roleError')[0],
        sst: req.session.destroy(),
    });
};

// prettier-ignore
export const signup = asyncHandler(
    async (req, res, next) => {
        const {firstname, lastname, email, password, confirmPassword, gender} = req.body

        const checkUser = await userModel.findOne({email})
        if(checkUser){
            req.flash('emailExistError', 'Email Already Exists')
            req.flash('oldData', req.body)
            return res.redirect("/auth/signupEjsShow");
        }

        const userData = {
            firstname,
            lastname,
            email,
            password,
            gender
        }

        const user = new userModel(userData);
        const saveUser = await user.save()

        if(!saveUser){
            req.flash('saveUserError', 'Something Went Wrong, Please Try Again')
            return res.redirect('/auth/signupEjsShow')
        }

        const token = jwt.sign({
            id: saveUser._id
        }, process.env.CONFIRM_TOKEN_SIGNATURE, {expiresIn: '1d'})

        const html = `
            <p>Click On the link to confirm your email</p>
            <a href="${req.protocol}://${req.headers.host}/auth/confirmEmail/${token}">Confirm Your Email</a>
        `;

        sendEmail({
            to: email,
            subject: 'Confirm Your Email',
            html
        })

        return res.redirect('/auth/confirmEjsShow')
    }
);


export const confirmEjsShow = (req, res, next) => {
    return res.render('confirm.ejs', {
        pageTitle: 'Confirmation'
    })
}

// prettier-ignore
export const confirmEmail = asyncHandler(
    async (req, res, next) => {

        const {token} = req.params

        let flag = false
        let decoded

        jwt.verify(token, process.env.CONFIRM_TOKEN_SIGNATURE, (err, data) => {
            if(err){
                flag = true
                return
            }
            decoded = data
        })
        
        if (flag) {
            req.flash("tokenError", "Token Expired, Please Signup Again");
            return res.redirect("/auth/signupEjsShow");
        }

        const checkUser = await userModel.findById({_id: decoded.id})
        if(!checkUser){
            req.flash('notExistError', 'User Not Found, Please Signup Again')
            return res.redirect('/auth/signupEjsShow')
        }

        if(checkUser.isConfirmed){
            return res.redirect('/auth/loginEjsShow')
        }

        await userModel.updateOne({_id: checkUser._id}, {isConfirmed: true})

        sendEmail({
            to: checkUser.email,
            subject: 'Email Confirmation',
            html: `
                <p>Congratulations, Your Email Is Confirmed</p>
            `
        })

        return res.redirect('/auth/loginEjsShow')
    }
)

export const loginEjsShow = (req, res, next) => {
    return res.render("login.ejs", {
        pageTitle: "Login",
        notExistError: req.flash("notExistError")[0],
        confirmationError: req.flash("confirmationError")[0],
        passwordError: req.flash("passwordError")[0],
        oldEmail: req.flash("oldEmail")[0],
        authError: req.flash("authError")[0],
        sst: req.session.destroy(),
    });
}


// prettier-ignore
export const login = asyncHandler(
    async (req, res, next) => {
        const {email, password} = req.body

        const checkUser = await userModel.findOne({email})
        if(!checkUser){
            req.flash('notExistError', 'Email Not Exist')
            req.flash("oldEmail", req.body);
            return res.redirect('/auth/loginEjsShow')
        }

        if(!checkUser.isConfirmed){
            req.flash('confirmationError', 'Please Confirm Your Email First')
            req.flash("oldEmail", req.body);
            return res.redirect('/auth/loginEjsShow')
        }

        const checkPassword = bcrypt.compareSync(password, checkUser.password)
        if(!checkPassword){
            req.flash('passwordError', 'Wrong Email Or Password')
            req.flash("oldEmail", req.body);
            return res.redirect('/auth/loginEjsShow')
        }

        req.session.user = {
            id: checkUser._id
        }
        return res.redirect('/task/tasksEjsShow')
    }
)

export const logout = asyncHandler(
    async (req, res, next) => {
        req.session.destroy()
        return res.redirect('/auth/loginEjsShow')
    }
)