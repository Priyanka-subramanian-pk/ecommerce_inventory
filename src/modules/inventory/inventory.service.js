const Inventory = require("./inventory.model");

exports.create = (data) => Inventory.create(data);
exports.getAll = (userId) => Inventory.find({ user: userId });
exports.update = (id, data) =>
  Task.findByIdAndUpdate(id, data, { new: true });
exports.remove = (id) => Product.findByIdAndDelete(id);