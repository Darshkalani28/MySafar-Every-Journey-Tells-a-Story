// destination_id, user_id, coverImage, Title, Summary, state/mainlocation, start_date, End_date

import mongoose, {Schema} from "mongoose";
import { User } from "./user.model.js";

const destinationSchema = new Schema({
    userId: {
        type: Schema.Types.ObjectId,
        ref: User,
        required: true,
    },
    title: {
        type: String,
        required: true,
    },
    coverImage: {
        type: String,
    },
    summary: {
        type: String,
    },
    location: {
        type: String,
        required: true,
        index: true,
        lowercase: true,
    },
    startDate: {
        type: Date,
        required: true,
    },
    endDate: {
        type: Date,
        required: true,
    },

})


export const Destination = mongoose.model("Destination: ", destinationSchema);