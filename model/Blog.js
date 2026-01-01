import mongoose from "mongoose";

const blogSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    content: {
      type: String,
      required: true,
    },

    coverImage: {
      type: String, 
      default: "",
    },

    author: {
      type: String,
      default: "Shaadiwali Team",
    },

    createdAt: {
      type: Date,
      default: Date.now,
    },
    // Blog schema (Blog.js)
createdBy: {
  type: mongoose.Schema.Types.ObjectId,
  ref: "User"
}

  },
  { timestamps: true }
);

const Blog = mongoose.model("Blog", blogSchema);
export default Blog;
