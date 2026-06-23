const mongoose = require("mongoose");

const opportunitySchema =
  new mongoose.Schema(
    {
      owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
      },
      customerName: {
        type: String,
        required: true
      },
      requirement: {
        type: String,
        required: true
      },
      estimatedValue: {
        type: Number,
        default: 0
      },
      stage: {
        type: String,
        default: "New"
      },
      priority: {
        type: String,
        default: "Medium"
      },
      notes: String
    },
    {
      timestamps: true
    }
  );

module.exports =
  mongoose.model(
    "Opportunity",
    opportunitySchema
  );