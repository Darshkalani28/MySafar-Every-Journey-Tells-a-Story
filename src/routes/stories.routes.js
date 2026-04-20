import { Router } from "express";
import { upload } from "../middlewares/multer.middleware.js";
import {
  createStories,
  updateStories,
  deleteStories,
  getStories,
  getAllStories
} from "../controllers/stories.controller.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";

const router = Router();

/**
 * @swagger
 * tags:
 *  name: Stories
 *  description: Stories management APIs for MySafar!
 */

router.route("/stories/get-stories/:destinationId").get(verifyJWT, getStories);
router.route("/stories/get-all-stories").get(verifyJWT, getAllStories);

router.route("/stories/create-stories").post(
  verifyJWT,
  upload.fields([
    {
      name: "coverImage",
      maxCount: 1,
    },
    {
      name: "photos",
      maxCount: 10,
    },
  ]),
  createStories,
);

router
  .route("/stories/update-stories/:storiesId")
  .put(verifyJWT, updateStories);

router
  .route("/stories/delete-stories/:storiesId")
  .delete(verifyJWT, deleteStories);

export default router;
