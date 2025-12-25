const mongoose = require("mongoose");

const todoSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  status: {
    type: String,
    enum: ["Done", "Pending"],
    default: "Pending"
  }
});

module.exports = mongoose.model("Todo", todoSchema);
