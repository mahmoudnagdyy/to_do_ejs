import userModel from "../../DB/model/User.model.js";



export const authentication = async (req, res, next) => {
    if (!req?.session?.user?.id) {
        req.flash("authError", "Session Expired, Please Login Again");
        return res.redirect("/auth/loginEjsShow");
    }

    // prettier-ignore
    const checkUser = await userModel.findById({_id: req?.session?.user.id});
    if (!checkUser) {
        req.flash('registerError', 'User Not Found, Please Signup')
        return res.redirect('/auth/signupEjsShow')
    }

    req.user = checkUser
    next()
};


export const authorization = (apiRoles) => {
    return (req, res, next) => {
        if(!apiRoles.includes(req?.user?.role)){
            req.flash("roleError", "Please Register Again, You Can Not Access This Api");
            return res.redirect('/auth/signupEjsShow')
        }
        next()
    }
}