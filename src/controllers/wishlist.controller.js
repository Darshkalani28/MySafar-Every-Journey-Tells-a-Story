import { Wishlist } from "../models/wishlist.model.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";


const createWishlist = asyncHandler( async (req, res) => {
    try {
        const {name, note, destinationId} = req.body;

        const createdWishlist = await Wishlist.create({
            destinationId: destinationId,
            name,
            note
        })

        res.status(201).json({message: "Wishlist is created Successfully", createdWishlist})

    } catch (error) {

        console.log("🚀 ~ error:", error)
        res.status(500).json("Something went wrong in creating Wishlist");
    }
})

const updateWishlist = asyncHandler( async (req, res) => {
    const wishlistId = req.params.wishlistId;
    try {
        const {name, note} = req.body;

        const wishlist = await Wishlist.findByIdAndUpdate(
            wishlistId,
            {
                $set:{
                    name: name,
                    note: note,
                }
            },
            {new: true}
        )
        
        res.status(200).json({message: "Wishlist details updated successfully", wishlist})

    } catch (error) {

        console.log("🚀 ~ error:", error)
        res.status(500).json("Something went wrong in updating details of Wishlist")
    }
})

const getWishlist = asyncHandler (async (req, res) => {
    const { destinationId } = req.params;
    try {
        const fetchedWishlist = await Wishlist.find( { destinationId: destinationId } );
    
        res.status(200).json({message: "Fetch the Wishlist Data Successfully", fetchedWishlist})

    } catch (error) {

        console.log("🚀 ~ error:", error)
        res.status(500).json("Something went wrong in fetching data from Wishlist")
    }
})

const deleteWishlist = asyncHandler( async (req, res) => {
    const wishlistId = req.params.wishlistId;
    try {
        const deletedWishlist = await Wishlist.findByIdAndDelete(wishlistId)

        res.status(200).json({message: "Wishlist Data is Deleted successfully"})
            
    } catch (error) {
        console.log("🚀 ~ error:", error)
        res.status(500).json("Something went wrong in Deleting Wishlist data")
    }
})

export {
    createWishlist,
    updateWishlist,
    getWishlist,
    deleteWishlist
}