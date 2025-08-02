const infoRouter = require("express").Router();
const infoController = require("../controllers/infoController");

infoRouter.get("/:store/:pastry", infoController.getInventory);
infoRouter.post("/update/stock", infoController.updateStock);
infoRouter.post("/update/store", infoController.updateStore);
infoRouter.post("/update/pastry", infoController.updatePastry);
infoRouter.post("/delete", infoController.deleteInventory);

module.exports = infoRouter;