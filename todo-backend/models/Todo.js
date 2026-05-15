const mongoose = require("mongoose");

const TodoSchema = new mongoose.Schema(
  {
    task: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
    },
    important: {
      type: Boolean,
      default: false,
    },
    progressPercent: {
      type: Number,
      default: 0.0,
    },
    completed: { type: Boolean, default: false },
    dueDate: Date,
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    labels: [{ type: mongoose.Schema.Types.ObjectId, ref: "Label" }],
    subtasks: [{ type: mongoose.Schema.Types.ObjectId, ref: "Sub_Task" }],
    lists: [{ type: mongoose.Schema.Types.ObjectId, ref: "List" }],
  },
  { timestamps: true }
);
TodoSchema.index(
  { task: "text", description: "text" },
  { default_language: "english" }
);

module.exports = mongoose.model("Todo", TodoSchema);
