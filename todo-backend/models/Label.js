const mongoose = require("mongoose");
const COLORS = require('./colors')


const LabelSchema = new mongoose.Schema(
  {
    value: {
      type: String,
      required: true,
    },
    color: {
      type: String,
      enum:COLORS,
      required: true,
    },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  }
);

module.exports = mongoose.model("Label", LabelSchema);
