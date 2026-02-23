const mongoose = require("mongoose");

module.exports = mongoose.model(
  "Product",
  new mongoose.Schema(
    {
  name: { type: String, required: true },
      description: String,
      size:String,
      color:String,
  price: { type: Number, required: true, min: 0 },
    },
    { timestamps: true }
  )
);

