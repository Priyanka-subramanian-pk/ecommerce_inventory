const Inventory = require('./inventory.model'); // Adjust path as necessary
const asyncHandler = require("../../utils/asyncHandler");
const service = require("./inventory.service");

exports.create = asyncHandler(async (req, res) => {
  const inventoryItem = await service.create(req.body);
  res.status(201).json({
    success: true,
    data: inventoryItem
  });
});
exports.update = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const updatedInventoryItem = await service.update(id, req.body);
  if (!updatedInventoryItem) {
    return res.status(404).json({ message: "Inventory item not found" });
  }
  res.status(200).json(updatedInventoryItem);
});

exports.remove = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const deleted = await service.remove(id); 
  if (!deleted) {
    return res.status(404).json({ message: "Inventory item not found or cannot be deleted" });
  }
  res.status(204).send();
});


exports.reserveStock = asyncHandler(async (req, res, next) => {
  const { productId, warehouseId, quantity } = req.body;

 
  const result = await service.reserveStock(productId, warehouseId, quantity);

  if (result.success) {
    res.status(200).json({
      success: true,
      message: "Inventory reserved successfully",
      data: result.data
    });
  } else {
    res.status(400).json({
      success: false,
      message: result.message
    });
  }
});
