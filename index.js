const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const inventoryRoutes = require("./routes/inventoryRoutes");
const { errorHandler } = require("./middleware/errorHandler");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use("/api/items", inventoryRoutes);

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
