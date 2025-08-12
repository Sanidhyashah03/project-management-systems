const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema(
  {
    task: { type: String, required: true },
    description: { type: String, required: true }, 
    status: { type: String, enum: ["Pending", "InProgress", "Completed"], default: "Pending" },
    date: { type: Date, required: true },
    project_id: { type: mongoose.Schema.Types.ObjectId, ref: "Project", required: true } 
  },
  { timestamps: true }
);

const Task = mongoose.model("Task", taskSchema);
module.exports = Task;