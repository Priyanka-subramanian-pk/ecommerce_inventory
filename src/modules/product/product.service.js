const Product = require("./product.model");

exports.create = (data) => Product.create(data);
exports.getAll = (userId) => Product.find({ user: userId });
exports.update = (id, data) =>
  Task.findByIdAndUpdate(id, data, { new: true });
exports.remove = (id) => Product.findByIdAndDelete(id);