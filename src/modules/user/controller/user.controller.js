import userModel from "../../../../DB/model/User.model.js";
import { asyncHandler } from "../../../utils/errorHandler.js";
import { cloudinary } from "../../../utils/multerCloud.js";
import bcrypt from "bcryptjs";

export const profileEjsShow = async (req, res, next) => {
    return res.render("profile.ejs", {
        pageTitle: "Profile",
        user: req.user,
        imageExtensionError: req.flash("imageExtensionError")[0],
        imageRequiredError: req.flash("imageRequiredError")[0],
        uploadError: req.flash("uploadError")[0],
        profileEdited: req.flash("profileEdited")[0],
    });
};

export const profilePicture = asyncHandler(async (req, res, next) => {
    if (!req.file) {
        req.flash("imageRequiredError", "Image Is Required");
        return res.redirect("/user/profileEjsShow");
    }

    if (req.user?.profilePicture?.public_id) {
        await cloudinary.uploader.destroy(req.user.profilePicture.public_id);
    }

    const { public_id, secure_url } = await cloudinary.uploader.upload(
        req.file.path,
        {
            folder: `To_Do/Users/${req.user._id}`,
        }
    );

    const updateResult = await userModel.updateOne(
        { _id: req.user._id },
        { profilePicture: { public_id, secure_url } }
    );

    if (!updateResult.modifiedCount) {
        req.flash("uploadError", "Image Was not Uploaded, Try Again");
        return res.redirect("/user/profileEjsShow");
    }
    return res.redirect("/user/profileEjsShow");
});

export const editProfileEjsShow = async (req, res, next) => {
    return res.render("edit_profile.ejs", {
        pageTitle: "Edit Profile",
        user: req.user,
        validationErrors: req.flash("validationErrors"),
        oldData: req.flash("oldData")[0],
        sameDataError: req.flash("sameDataError")[0],
        confirmPasswordError: req.flash("confirmPasswordError")[0],
        samePasswordError: req.flash("samePasswordError")[0],
    });
};

export const editProfile = asyncHandler(async (req, res, next) => {
    const { firstname, lastname, password, gender, confirmPassword } = req.body;

    if (
        req.user.firstname == firstname &&
        req.user.lastname == lastname &&
        req.user.gender == gender &&
        !password
    ) {
        req.flash('sameDataError', 'You Entered The Same Data')
        return res.redirect('/user/editProfileEjsShow')
    }

    if (!password) {
        await userModel.updateOne(
            { _id: req.user._id },
            { firstname, lastname, gender }
        );
        req.flash('profileEdited', 'Profile Updated Successfully')
        return res.redirect('/user/profileEjsShow')
    }

    if (password && !confirmPassword) {
        req.flash('confirmPasswordError', 'confirmPassword Must Be Same As Password')
        return res.redirect('/user/editProfileEjsShow')
    }

    const checkPassword = bcrypt.compareSync(password, req.user.password)
    if(checkPassword){
        req.flash(
            "samePasswordError",
            "Old And New Password Are Same"
        );
        return res.redirect("/user/editProfileEjsShow");
    }

    const user = req.user
    user.firstname = firstname
    user.lastname = lastname;
    user.gender = gender;
    user.password = password;
    await user.save()
    req.flash("profileEdited", "Profile Updated Successfully");
    return res.redirect("/user/profileEjsShow");
});
