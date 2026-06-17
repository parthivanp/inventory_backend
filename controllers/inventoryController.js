const inventory = require("../model/inventoryData");

const getAllItems = (req, res) => {
  const { category, minQuantity, name } = req.query;
  let result = [...inventory];

  if (category) {
    result = result.filter(
      (item) => item.category.toLowerCase() === category.toLowerCase(),
    );
  }

  if (minQuantity) {
    result = result.filter((item) => item.quantity >= Number(minQuantity));
  }

  if (name) {
    result = result.filter((item) =>
      item.name.toLowerCase().includes(name.toLowerCase()),
    );
  }

  res.json({
    success: true,
    data: result,
  });
};

const getItemById = (req, res) => {
  const itemId = Number(req.params.id);
  const item = inventory.find((i) => i.id === itemId);

  if (!item) {
    return res.status(404).json({
      success: false,
      message: "Item not found",
    });
  }

  res.json({
    success: true,
    data: item,
  });
};

const addItem = (req, res) => {
  const { name, category, quantity } = req.body;

  const newItem = {
    id: inventory.length ? inventory[inventory.length - 1].id + 1 : 101,
    name,
    category,
    quantity,
  };

  inventory.push(newItem);

  res.status(201).json({
    success: true,
    message: "Item added successfully",
    data: newItem,
  });
};

const updateItem = (req, res) => {
  const itemId = Number(req.params.id);
  const index = inventory.findIndex((i) => i.id === itemId);

  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: "Item not found",
    });
  }

  inventory[index] = { ...inventory[index], ...req.body };

  res.json({
    success: true,
    message: "Item updated successfully",
    data: inventory[index],
  });
};

const deleteItem = (req, res) => {
  const itemId = Number(req.params.id);
  const index = inventory.findIndex((i) => i.id === itemId);

  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: "Item not found",
    });
  }

  const deletedItem = inventory.splice(index, 1);

  res.json({
    success: true,
    message: "Item deleted successfully",
    data: deletedItem[0],
  });
};

module.exports = {
  getAllItems,
  getItemById,
  addItem,
  updateItem,
  deleteItem,
};
