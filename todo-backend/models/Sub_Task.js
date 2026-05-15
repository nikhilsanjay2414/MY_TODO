const mongoose = require("mongoose");

const SubTasksSchema = new mongoose.Schema(
  {
    task: {
      type: String,
      required: true,
    },
    completed: { type: Boolean, default: false },
    todo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Todo",
      required: true,
    },
    user: { 
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Sub_Task", SubTasksSchema);
