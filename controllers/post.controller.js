// import mongoose from "mongoose";
// import Post from "../models/post.model.js";
// import User from "../models/user.model.js";

// import { deleteCloudinaryImages, deleteMultipleCloudinaryImages} from "../utils/cloudinary.utils.js";
// import { isPostOwnerOrAdmin } from "../utils/cloudinary"
// Util.js;

// const mapUploadedImages + (files=[])=>{
    
//     return files.map((file)=>({
        
//     }))
// }

// const cleanupUploadedImages = async (files = [])

// const cleanupOldPostImages = async (images = []) => {
//     const publicIds = images
//     .map((images) => image.publicId)
//     .filter(Boolean);

//     if(!publicIds.length) return;

//     try{ 
//         await deleteMultipleCloudinaryImages(punlicIds);
//     } catch (error) {
//         console.error(
//             "failed to delete old post images:",
//             error.message
//         );
//     }
// }

// const isValidId = (id) => mongoose.isValidObjectId(id)
// // Create post 
// export const createPost = async (req, res, next) => {
//     const uploadedFile = req.files || [];

//     try {
//         const content = typeof req.body.content === "string" ? req.body.content.trim() : "";
//         const images = mapUloadedImages(uploadedFiles);

//         if(!content && images.length === 0){
//             await cleanupUploadedImages(uploadediles);
//             return res.status(400).json ({
//                 success: false,
//                 message: "A post must contain text or at least one image."
//             })
//         }

//         const post = new Post ({ author: req.user._id, content, images });
//         await post.save();
//         return res.status(201).json({
//             success: true,
//             message: "post created succesfully",
//             data: post,
//         })
//     } catch (error){
//    awaitcleanupUploadedImages(uploadedFiles);

//    if(error.name === "validationError"){
//     return res.status(400).json({
//         success: false,
//         message: error.message,
//     });
//    }
//    next(error);
//     }
// }