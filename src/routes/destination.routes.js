import { Router } from "express";
import { upload } from "../middlewares/multer.middleware.js";
import {
  createDestination,
  getDestination,
  updateDestination,
  deleteDestination,
  getPublicDestination,
} from "../controllers/destination.controller.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Destinations
 *   description: Destination management APIs for MySafar
 */

router.route("/destination/get-destination").get(verifyJWT, getDestination);
router.route("/destination/public-destinations").get(getPublicDestination);

router.route("/destination/create-destination").post(
  verifyJWT,
  upload.fields([
    {
      name: "coverImage",
      maxCount: 1,
    },
  ]),
  createDestination,
);

router
  .route("/destination/update-destination/:destinationId")
  .put(verifyJWT, updateDestination);
  
  router
  .route("/destination/delete-destination/:destinationId")
  .delete(verifyJWT, deleteDestination);
  
export default router;
