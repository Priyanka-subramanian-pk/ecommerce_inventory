
const express = require("express");
const cors = require("cors");

const productRoutes=require('./modules/product/product.routes.js')
const inventoryRoutes=require('./modules/inventory/inventory.routes.js')

const errorMiddleware = require("./utils/asyncHandler.js");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/products", productRoutes);
app.use("/api/inventory", inventoryRoutes);


app.use(errorMiddleware);

module.exports = app;


