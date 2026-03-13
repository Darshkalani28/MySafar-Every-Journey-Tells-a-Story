import { Router } from "express";
import {upload} from "../middlewares/multer.middleware.js"
import { 
    registerUser,
    loginUser,
    changeCurrentPassword,
    getCurrentUser,
    updateAccountDetails,
    updateAvatar,
    logoutUser
 } from "../controllers/user.controller.js";
import { refreshAccessToken } from "../controllers/auth.controller.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";


const router = Router();

/**
 * @swagger
 * tags:
 *  name: Users
 *  description: User management APIs for MySafar!
 */



router.route("/user/register").post(
    // only one file expected, use single to simplify access
    upload.single("avatar"),
    registerUser
)

router.route("/user/login").post(loginUser)
router.route("/user/logOut").post(verifyJWT, logoutUser)

router.route("/user/change-password").post(verifyJWT, changeCurrentPassword);
router.route("/user/refresh-token").post(refreshAccessToken);

router.route("/user/update-profile").put(verifyJWT, updateAccountDetails);
router.route("/user/update-avatar").put( verifyJWT, upload.single("avatar"), updateAvatar);

router.route("/user/current-user/:userId").get(verifyJWT, getCurrentUser)


export default router;