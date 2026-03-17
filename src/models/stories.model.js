// destination_id, user_id, story_id, coverImage, Title, description, Photos, sub_location, days, likes 
import mongoose, {Schema} from "mongoose";
import { Destination } from "./destination.model.js";

const storiesSchema = new Schema({
    // userId: {
    //     type: Schema.Types.ObjectId,
    //     ref: User,
    // },
    destinationId: {
        type: Schema.Types.ObjectId,
        ref: Destination,
        required: true,
    },
    title: {
        type: String,
        required: true,
    },
    coverImage: {
        type: String,
    },
    description: {
        type: String,
    },
    photos: [{
        type: String,
    }],
    location: {
        type: String,
        required: true,
        index: true,
        lowercase: true,
    },
    days: {
        type: Number,
    },
    likes: {
        type: Number,
    },
})

export const Stories = mongoose.model("Stories", storiesSchema)
