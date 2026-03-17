import { Bucketlist } from "../models/bucketlist.model.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";


const createBucketlist = asyncHandler( async (req, res) => {
    try {
        const {itemName, qty, destinationId} = req.body;

        const createdBucketlist = await Bucketlist.create({
            destinationId: destinationId,
            itemName,
            qty
        })

        res.status(201).json({message: "Bucketlist is created Successfully", createdBucketlist})

    } catch (error) {
        console.log("🚀 ~ error:", error)
        res.status(500).json( "Something went wrong in Creating Bucketlist!")
    }
})

const updateBucketlist = asyncHandler ( async (req, res) => {
    const bucketlistId = req.params.bucketlistId;
    try {
        const {itemName, qty} = req.body;
        console.log("🚀 ~ qty:", qty)
        console.log("🚀 ~ itemName:", itemName)

        const bucketlist = await Bucketlist.findByIdAndUpdate(
            bucketlistId,
            {
                $set:{
                    itemName: itemName,
                    qty: qty,
                }
            },
            {new: true}
        )
        console.log("🚀 ~ bucketlist:", bucketlist)

        res.status(200).json({message: "Bucketlist details updated Successfully", bucketlist})

    } catch (error) {
          console.log("🚀 ~ error:", error)
        res.status(500).json( "Something went wrong in updating Bucketlist!");  
    }
})

const getBucketlist = asyncHandler ( async (req, res) => {
    const { destinationId } = req.params;
    try {
        const fetchedBucketlist = await Bucketlist.find( { destinationId: destinationId } )

        res.status(200).json({message: "Fetch the Bucketlist Data Successfully", fetchedBucketlist})

    } catch (error) {
        console.log("🚀 ~ error:", error)
        res.status(500).json("Something went wrong in Fetching Bucketlist")
    }
})

const deleteBucketlist = asyncHandler( async (req, res) => {
    const bucketlistId = req.params.bucketlistId;
    try {
        const deletedBucketlist =await Bucketlist.findByIdAndDelete(bucketlistId)

        res.status(200).json({message: "Bucketlist deleted Successfully!"})
            
    } catch (error) {
        console.log("🚀 ~ error:", error)
        res.status(500).json( "Something went wrong in Deleting Bucketlist items!")
    }
})

export {
    createBucketlist,
    updateBucketlist,
    getBucketlist,
    deleteBucketlist
}