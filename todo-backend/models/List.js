const mongoose = require("mongoose");

const ListSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    todos:[{type:mongoose.Schema.Types.ObjectId,ref:"Todo"}],
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("List", ListSchema);
