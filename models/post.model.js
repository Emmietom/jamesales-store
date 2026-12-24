// import mongoose from "mongoose";

// const postImageSchema = new mongoose.Schema({
// url: {
//     type: String,
//     default: null,
// },
// publicId: {
//     type: String,
//     default: null,
// }
// }, {
//     _id: false,
// })


// const postSchema = new mongoose.Schema({
//     {

 
//     author: {
//         type: mongoose.Schema.Type.ObjectId,
//         ref: "Auth",
//         required: true,
//         index: true,
//     },
//     content: {
//         type: String,
//         trim: true,
//         maxlength: [5000, "post content exceed 5,000 character"],
//         default: "",

//     },
//     images: {
//         type: [postImageSchema],
//         default: [],
//         validator: function(images){
//             return images.length<=2
//         },
//         message: "A post cannot contain more than e images."
//     }
//    },
//    commentsEnabled: {
//     type: Boolean,
//     default: true
//    }
// }, {
//     timestamp: true
// });

// postSchema.pre("validate", function(){
//     const hasContent = Boolean(this.content?.trim());
//     const hasImages = this.images?.length > 0;

//     if(!hasContent && !hasImages){
//         this.invalidate(
//             "content",
//             "A post must contain text or at least one image"
//         )
//     }
// })
// postSchema.index({Author: 1, 
//     createdAt: -1});

//     postSchema.index({createdAt:
//         -1 });

//         const Post = mongoose.model("Post", postSchema);

//         export default Post;