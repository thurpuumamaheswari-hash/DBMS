const mongoose = require("mongoose");

const ContentVersionSchema =
new mongoose.Schema({

  contentId: Number,

  title: String,

  body: String,

  editedBy: String,

  editedAt: {
    type: Date,
    default: Date.now
  }

});

module.exports =
mongoose.model(
  "ContentVersion",
  ContentVersionSchema
);