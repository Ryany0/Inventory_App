const inventoryRouter = require("express").Router();
const storeRouter = require("./storeRouter");
const pastryRouter = require("./pastryRouter");
const infoRouter = require("./infoRouter");
const addInventoryRouter = require("./addInventoryRouter");

const inventoryController = require("../controllers/inventoryController");

inventoryRouter.get("/", inventoryController.getAllInventory);
inventoryRouter.get("/search", inventoryController.searchInventory);

inventoryRouter.use("/store", storeRouter);
inventoryRouter.use("/pastry", pastryRouter);
inventoryRouter.use("/info", infoRouter);
inventoryRouter.use("/add", addInventoryRouter);

module.exports = inventoryRouter;