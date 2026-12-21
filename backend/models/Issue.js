import mongoose from "mongoose";
import commentSchema from "./Comment.js";
const issueSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },
    description: {
      type: String,
      required: true,
      trim: true,
      maxlength: 2000,
    },
    project: {
      type: String,
      required: true,
      trim: true,
    },
    category: {
      type: String,
      required: true,
      enum: ["Bug", "Feature", "Improvement", "Task"],
      default: "Bug",
    },
    priority: {
      type: String,
      required: true,
      enum: ["Low", "Medium", "High", "Critical"],
      default: "Medium",
    },
    status: {
      type: String,
      required: true,
      enum: ["Open", "In Progress", "Resolved"],
      default: "Open",
    },
    assignedTo: {
      type: String,
      default: "Unassigned",
    },
    assignedToUid: {
    type: String,
    trim: true,
    default: null
},
    dueDate: {
      type: Date,
      default: null,
    },
    comments: {
    type: [commentSchema],
    default: [],
    select: false
  }
  },
  { timestamps: true }
);

const Issue = mongoose.model("Issue", issueSchema);

export default Issue;
