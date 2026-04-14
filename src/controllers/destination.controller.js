import { Destination } from "../models/destination.model.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { ApiError } from "../utils/ApiError.js";
import { uploadOnCloudinary } from "../utils/clodinary.js";

const createDestination = asyncHandler(async (req, res) => {
  try {
    const { title, summary, location, startDate, endDate, isPublic } = req.body;
    // const userId =
    const coverImageLocalPath = req.files?.coverImage?.[0]?.path;

    const coverImage = await uploadOnCloudinary(coverImageLocalPath);

    const createdDestination = await Destination.create({
      userId: req.user?._id,
      title,
      coverImage: coverImage?.url || "",
      summary,
      location,
      startDate,
      endDate,
      isPublic: isPublic || true,
    });

    res
      .status(201)
      .json({
        message: "Destination is created Successfully",
        createdDestination,
      });
  } catch (error) {
    console.log("🚀 ~ error:", error);
    res.status(500).json("Something went wrong in Creating Destination!");
  }
});

const updateDestination = asyncHandler(async (req, res) => {
  const destinationId = req.params.destinationId;
  try {
    const { title, summary, location, startDate, endDate } = req.body;
    const updateData = {};

    if (title !== undefined) updateData.title = title;
    if (summary !== undefined) updateData.summary = summary;
    if (location !== undefined) updateData.location = location;
    if (startDate !== undefined) updateData.startDate = startDate;
    if (endDate !== undefined) updateData.endDate = endDate;

    const destination = await Destination.findByIdAndUpdate(
      destinationId,
      // let see we need this or not after testing if not needed so remove it.
      updateData,
      { new: true },
    );
    res
      .status(200)
      .json({
        message: "Destination details updated Successfully",
        destination,
      });
  } catch (error) {
    console.log("🚀 ~ error:", error);
    res.status(500).json("Something went wrong in updating Destination!");
  }
});

const getDestination = asyncHandler(async (req, res) => {
  try {
    const userId = req.user?._id;
    const fetchedDestination = await Destination.find({ userId: req.user._id });

    res
      .status(200)
      .json({
        message: "Fetch the destination Data Successfully",
        fetchedDestination,
      });
  } catch (error) {
    console.log("🚀 ~ error:", error);
    res.status(500).json("Something went wrong in Fetching Destination!");
  }
});

const deleteDestination = asyncHandler(async (req, res) => {
  const destinationId = req.params.destinationId;
  try {
    const deletedDestination =
      await Destination.findByIdAndDelete(destinationId);

    res.status(200).json({ message: "Destination Deleted Successfully!" });
  } catch (error) {
    console.log("🚀 ~ error:", error);
    res.status(500).json("Something went wrong in Deleting Destination!");
  }
});

const getPublicDestination = asyncHandler(async (req, res) => {
  const fetchedDestinations = await Destination.find({ isPublic: true })
    .populate("userId", "fullname");
  
  res
    .status(200)
    .json(fetchedDestinations);
})

export {
  createDestination,
  updateDestination,
  getDestination,
  deleteDestination,
  getPublicDestination,
};
