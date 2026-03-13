import { User } from '../models/user.model.js';
import { asyncHandler } from '../utils/asyncHandler.js'
import { ApiResponse } from '../utils/ApiResponse.js'
import { ApiError } from '../utils/ApiError.js'
import { uploadOnCloudinary } from "../utils/clodinary.js";
import { generateAccessAndRefreshTokens } from './auth.controller.js';

const registerUser = asyncHandler( async ( req, res) => {

    try {
        const {fullname, email, contact, password} = req.body;
        
        const existedUser = await User.findOne({
            $or: [{ fullname }, { email }]
        });
        if (existedUser) {
            res.status(200).json("User already exist");
        }
        const avaterLocalPath = req.file?.path;

        const avatar = await uploadOnCloudinary(avaterLocalPath);

        const user = await User.create({
            fullname,
            avatar: avatar?.url || "",
            email,
            password,
            contact,
        })

        const createdUser = await User.findById(user._id).select(
            "-password"
        )

        res.status(201).json(
            new ApiResponse(200, createdUser, "User Registered Successfully")
        )
    } catch (error) {
        console.log("🚀 ~ error:", error)
        res.status(500)
            .json( "Something went wrong in Register!")
    }
})

const loginUser = asyncHandler( async( req, res) => {

    try{    
        const {email, password} = req.body;

        const user = await User.findOne({email});

        const isPasswordValid = await user.isPasswordCorrect(password);
        
        if(!isPasswordValid){
            return res.status(500).json("Password is wrong!!")
        }

        const loggedInUser = await User.findById(user._id).select("-password");

        const { accessToken, refreshToken} = await generateAccessAndRefreshTokens(user._id)

        const options = {
            httpOnly: true,
            secure: true
        }

        res
            .status(200)
            .cookie("accessToken", accessToken, options)
            .cookie("refreshToken", refreshToken, options)
            .json(
            new ApiResponse(
                200,
                {
                    user: loggedInUser, accessToken, refreshToken
                },
                "User Logged In Successfully"
            )
        )
    }catch (error) {
        console.log("🚀 ~ error:", error)
        res
            .status(500)
            .json( "Something went wrong in Login!")
    }
})

// After adding jwt tokens we can add this logout functions!!

const logoutUser = asyncHandler( async (req, res) => {
    await User.findByIdAndUpdate(
        req.user_id,
        {
            $set: {
                refreshToken: undefined
            }
        },
        {
            new: true
        }
    )
    const options = {
        httpOnly: true,
        secure: true
    }
    res
        .status(200)
        .clearCookie("accessToken",options)
        .clearCookie("refreshToken",options)
        .json(new ApiResponse(200, {}, "User logged Out"))
})

const changeCurrentPassword = asyncHandler( async (req, res) => {
    
    try {
        const {oldPassword, newPassword} = req.body;
    
        const user = await User.findById(req.user?._id);
        const isPasswordCorrect = await user.isPasswordCorrect(oldPassword);
        
        if (!isPasswordCorrect) {
            throw new ApiError(400, "Invalid old Password");
        }

        user.password = newPassword;
        await user.save()
    
        res
            .status(200)
            .json( new ApiResponse(200, {}, "Password changed successfully"))

    } catch (error) {
        console.log("🚀 ~ error:", error)
        res
            .status(500)
            .json( "Something went wrong in change the password!")
    }
})

const getCurrentUser = asyncHandler( async(req, res) => {
    try {
        res
        .status(200)
        .json( 
            new ApiResponse(
                200, 
                req.user, 
                "Current user fetched successfully"
            )
        )
    } catch (error) {
        console.log("🚀 ~ error:", error)
        res
            .status(500)
            .json( "Something went wrong!")
    }
})

const updateAccountDetails = asyncHandler( async (req, res) => {
    
    try {
        const {fullname, email, contact} = req.body;
    
        const user = await User.findByIdAndUpdate(
            req.user?._id,
            {
                $set: {
                    fullname,
                    email,
                    contact
                }
            },
            {new: true}
        ).select("-password")
    
        res.status(200).json( new ApiResponse (200, user, "Account details update successfully"))
    } catch (error) {
        console.log("🚀 ~ error:", error)
        res
            .status(500)
            .json( "Something went wrong!")
    }
})

const updateAvatar = asyncHandler( async(req, res) => { 
    
    try {
        const avaterLocalPath = req.file?.path;
        const avatar = await uploadOnCloudinary(avaterLocalPath);
    
        const userAvatar = await User.findByIdAndUpdate(
            req.user?._id,
            {
                $set: {
                    avatar: avatar.url
                }
            },
            {new: true}
        ).select("-password");
    
        res.status(200).json(new ApiResponse(200, userAvatar, "Avatar update successfully"))
        
    } catch (error) {
        console.log("🚀 ~ error:", error)
        res
            .status(500)
            .json( "Something went wrong!")
    }
})

export {
    registerUser,
    loginUser,
    changeCurrentPassword,
    getCurrentUser,
    updateAccountDetails,
    updateAvatar,
    logoutUser
}