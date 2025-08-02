const addInventoryRouter = require("express").Router();
const addInventoryController = require("../controllers/addInventoryController");

addInventoryRouter.get("/", addInventoryController.getAddInventoryPage);
addInventoryRouter.post("/", addInventoryController.createNewStock);
addInventoryRouter.get("/store", addInventoryController.getAddStorePage);
addInventoryRouter.post("/store", addInventoryController.createNewStore);

addInventoryRouter.get("/pastry", addInventoryController.getAddPastryPage);
addInventoryRouter.post("/pastry", addInventoryController.createNewPastry);


module.exports = addInventoryRouter;