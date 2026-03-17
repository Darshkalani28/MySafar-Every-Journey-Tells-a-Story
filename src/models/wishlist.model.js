import mongoose, {Schema} from "mongoose";
import { Destination } from "./destination.model.js";


const wishlistSchema = new Schema (
    {
        destinationId: {
            type: Schema.Types.ObjectId,
            ref: Destination,
            required: true,
        },
        name: {
            type: String,
            required: true,
        },
        note: {
            type: String,
        }
    }
)

export const Wishlist = mongoose.model("Wishlist", wishlistSchema);