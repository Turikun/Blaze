import {asyncHandler} from "../utils/asyncHandler.js";
import { ApiError } from "../utils/apiError.js";
import { User } from "../models/user.model.js";
import { uploadOnCloudinary } from "../utils/cloudinary.js";
import { ApiResponse } from "../utils/apiResponse.js";

const registerUser = asyncHandler(async(req, res)=>{
  const {email, fullName, username, password} = req.body
  console.log("email: ", email);

  if([fullName, username, email, password].some((field) =>
    field?.trim() ===""
  )){
    throw new ApiError(400, "All fields are required")
  }

  const  existedUser = await User.findOne({
    $or: [{email}, {username}]
  })

  if(existedUser){
    throw new ApiError(409, "User already exists")
  }

  const avatarPath = req.files?.avatar[0]?.path;
  // const coverImagePath = req.files?.coverImage[0]?.path;

  let coverImagePath;

  if(req.files && Array.isArray(req.files.coverImage) && req.files.coverImage.length > 0){
    coverImagePath = req.files.coverImage[0].path;
  }

  if(!avatarPath){
    throw new ApiError(400, "Avatar is required")
  }

  const avatar = await uploadOnCloudinary(avatarPath);
  const coverImage = await uploadOnCloudinary(coverImagePath);

  if(!avatar){
    throw new ApiError(400, "Avatar is required")
  }

  const user = await User.create({
    fullName,
    avatar: avatar.url,
    coverImage: coverImage?.url || "",
    email,
    password,
    username: username.toLowerCase()
  })

  const createdUser = await User.findById(user._id).select(
    "-password -refreshToken"
  )

  if(!createdUser){
    throw new ApiError(500, "User not created")
  }

  res.status(201).json(
    new ApiResponse(200, createdUser, "User created successfully")
  )

})


export {registerUser}
