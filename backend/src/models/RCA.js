import mongoose from "mongoose";

const rcaSchema = new mongoose.Schema(
  {
    task: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Task",
      required: true,
    },

    rootCause: {
      type: String,
      required: true,
      trim: true,
    },

    impact: {
      type: String,
      required: true,
      trim: true,
    },

    resolution: {
      type: String,
      required: true,
      trim: true,
    },

    preventiveAction: {
      type: String,
      required: true,
      trim: true,
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    status: {
  type: String,
  enum: [
    "Pending Review",
    "Approved",
    "Rejected",
  ],
  default: "Pending Review",
},

reviewedBy: {
  type: mongoose.Schema.Types.ObjectId,
  ref: "User",
},

reviewComment: {
  type: String,
  default: "",
},

reviewedAt: {
  type: Date,
},

  },
  {
    timestamps: true,
  }
);

const RCA = mongoose.model(
  "RCA",
  rcaSchema
);

export default RCA;