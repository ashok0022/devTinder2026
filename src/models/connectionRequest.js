const mongoose = require("mongoose");

const connectionRequestSchema = new mongoose.Schema(
  {
    fromUserId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "User", // ref is used to reference the User model
    },
    toUserId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "User", // ref is used to reference the User model
    },
    status: {
      type: String,
      required: true,
      enum: {
        values: ["pending", "accepted", "rejected", "ignored", "interested"],
        message: "{VALUE} is not supported",
      },
    },
  },
  { timestamps: true },
);

// compound index to speed up the search by from user id and to user id

connectionRequestSchema.index({ fromUserId: 1, toUserId: 1 });

// pre-save middleware to check if the from user id is the same as the to user id
connectionRequestSchema.pre("save", function () {
  const connectionRequest = this;

  if (connectionRequest.fromUserId.equals(connectionRequest.toUserId)) {
    throw new Error("You cannot send a connection request to yourself");
  }

  // next(); removed in mongoose 9
});

const ConnectionRequestModel = new mongoose.model(
  "ConnectionRequest",
  connectionRequestSchema,
);
module.exports = ConnectionRequestModel;
