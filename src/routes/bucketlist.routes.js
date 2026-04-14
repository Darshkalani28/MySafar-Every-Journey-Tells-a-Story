import { Router } from "express";
import {
  getBucketlist,
  createBucketlist,
  updateBucketlist,
  deleteBucketlist,
} from "../controllers/bucketlist.controller.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";

const router = Router();

/**
 * @swagger
 * tags:
 *  name: Bucketlist
 *  description: Bucketlist management APIs for MySafar!
 */

router
  .route("/bucketlist/get-bucketlist/:destinationId")
  .get(verifyJWT, getBucketlist);

router.route("/bucketlist/create-bucketlist").post(verifyJWT, createBucketlist);

router
  .route("/bucketlist/update-bucketlist/:bucketlistId")
  .put(verifyJWT, updateBucketlist);

router
  .route("/bucketlist/delete-bucketlist/:bucketlistId")
  .delete(verifyJWT, deleteBucketlist);

export default router;
