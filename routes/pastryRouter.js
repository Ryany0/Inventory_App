const pastryRouter = require("express").Router();
const pastryController = require("../controllers/pastryController");



pastryRouter.get("/", pastryController.getPastry);
pastryRouter.get("/:id",pastryController.showPastryData);
pastryRouter.post("/update", pastryController.updatePastry);
pastryRouter.post("/delete", pastryController.deletePastry);

module.exports = pastryRouter;