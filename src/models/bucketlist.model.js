import mongoose, {Schema} from "mongoose";
import { Destination } from "./destination.model.js";

const bucketListSchema = new Schema (
    {
        destinationId: {
            type: Schema.Types.ObjectId,
            ref: Destination,
            required: true,
        },
        itemName: {
            type: String,
        },
        qty: {
            type: Number,
        }
    }
)

export const Bucketlist = mongoose.model("Bucketlist", bucketListSchema)