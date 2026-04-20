import { asyncHandler } from "../utils/asyncHandler.js";
import { uploadOnCloudinary } from "../utils/clodinary.js";
import { Stories } from "../models/stories.model.js";
import { ApiResponse } from "../utils/ApiResponse.js";

const createStories = asyncHandler(async (req, res) => {
  try {
    // const {title, description, location, days, likes} = req.body;
    const { title, description, location, days, destinationId } = req.body;

    const coverImageLocalPath = req.files?.coverImage?.[0]?.path;
    const coverImage = await uploadOnCloudinary(coverImageLocalPath);

    const photosLocalPaths = req.files?.photos?.map((file) => file.path) || [];
    const uploadedPhotos = [];
    for (const path of photosLocalPaths) {
      const uploaded = await uploadOnCloudinary(path);
      if (uploaded?.url) {
        uploadedPhotos.push(uploaded.url);
      }
    }

    const createdStories = await Stories.create({
      destinationId: destinationId,
      title,
      description,
      location,
      days,
      coverImage: coverImage?.url || "",
      photos: uploadedPhotos,
    });

    res
      .status(201)
      .json({ message: "Stories is created Successfully", createdStories });
  } catch (error) {
    console.log("🚀 ~ error:", error);
    res.status(500).json("Something went wrong in Creating Stories!");
  }
});

const updateStories = asyncHandler(async (req, res) => {
  const storiesId = req.params.storiesId;
  try {
    const { title, description, location, days } = req.body;

    const stories = await Stories.findByIdAndUpdate(
      storiesId,
      // let see we need this or not after testing if not needed so remove it.
      {
        $set: {
          title,
          description,
          location,
          days,
        },
      },
      { new: true },
    );
    res
      .status(200)
      .json({ message: "Stories details updated Successfully", stories });
  } catch (error) {
    console.log("🚀 ~ error:", error);
    res.status(500).json("Something went wrong in Updating Stories!");
  }
});

const getStories = asyncHandler(async (req, res) => {
  const { destinationId } = req.params;
  try {
    const fetchedStories = await Stories.find({ destinationId: destinationId });

    res
      .status(200)
      .json({ message: "Fetch the Stories Data Successfully", fetchedStories });
  } catch (error) {
    console.log("🚀 ~ error:", error);
    res.status(500).json("Something went wrong in Fetching Stories!");
  }
});

const getAllStories = asyncHandler(async (req, res) => {
  try {
    const fetchedAllStories = await Stories.find();

    res
      .status(200)
      .json({ message: "Fetch the Stories Data Successfully", fetchedAllStories });
  } catch (error) {
    console.log("🚀 ~ error:", error);
    res.status(500).json("Something went wrong in Fetching Stories!");
  }
});

const deleteStories = asyncHandler(async (req, res) => {
  const storiesId = req.params.storiesId;
  try {
    const deletedStories = await Stories.findByIdAndDelete(storiesId);

    res.status(200).json({ message: "Stories Deleted Successfully!" });
  } catch (error) {
    console.log("🚀 ~ error:", error);
    res.status(500).json("Something went wrong in Deleting Stories!");
  }
});


export { createStories, updateStories, getStories, getAllStories, deleteStories };
