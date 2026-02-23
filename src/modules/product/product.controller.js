const asyncHandler = require("../../utils/asyncHandler");
const service = require("./product.service");

exports.create = asyncHandler(async (req, res) => {
  const task = await service.create({
    ...req.body,
    user: req.user.id,
  });
  res.json(task);
});

exports.getAll = asyncHandler(async (req, res) => {
  res.json(await service.getAll(req.user.id));
});

exports.update = asyncHandler(async (req, res) => {
  res.json(await service.update(req.params.id, req.body));
});

exports.remove = asyncHandler(async (req, res) => {
  await service.remove(req.params.id);
  res.json({ message: "Deleted successfully" });
});