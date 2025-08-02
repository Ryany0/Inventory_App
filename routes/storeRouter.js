const storeRouter = require("express").Router();
const storeController = require("../controllers/storeController");

storeRouter.get("/", storeController.getStores);
storeRouter.get("/:id", storeController.showStoreData);
storeRouter.post("/update", storeController.updateStore);
storeRouter.post("/delete", storeController.deleteStore);

module.exports = storeRouter;