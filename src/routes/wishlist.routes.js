import { Router } from "express";
import {
  createWishlist,
  updateWishlist,
  deleteWishlist,
  getWishlist,
} from "../controllers/wishlist.controller.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";

const router = Router();

/**
 * @swagger
 * tags:
 *  name: Wishlist
 *  description: Wishlist management APIs for MySafar!
 */

router
  .route("/wishlist/get-wishlist/:destinationId")
  .get(verifyJWT, getWishlist);

router.route("/wishlist/create-wishlist").post(verifyJWT, createWishlist);

router
  .route("/wishlist/update-wishlist/:wishlistId")
  .put(verifyJWT, updateWishlist);

router
  .route("/wishlist/delete-wishlist/:wishlistId")
  .delete(verifyJWT, deleteWishlist);

export default router;
