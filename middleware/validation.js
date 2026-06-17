const validateItem = (req, res, next) => {
  const { name, category, quantity } = req.body;

  if (!name || !category || quantity === undefined) {
    return res.status(400).json({
      success: false,
      message: "name, category, quantity are required",
    });
  }

  if (typeof quantity !== "number" || quantity < 0) {
    return res.status(400).json({
      success: false,
      message: "quantity must be a valid number",
    });
  }

  next();
};

module.exports = { validateItem };
