const db = require("../models/dbqueries");
const  { body, validationResult } = require("express-validator");

const validateStore = [
    body("newStore").trim()
    .notEmpty().withMessage("Store name can not be empty")
];

const validatePastry = [
    body("newPastry").trim()
    .notEmpty().withMessage("Pastry name can not be empty"),
    
    body("newPrice").trim()
    .notEmpty().withMessage("Pastry must have a price")
    .isFloat({min: 0})

];

const validateStock = [
    body("storeSelect").trim()
    .notEmpty().withMessage("Please select a store."),

    body("pastrySelect").trim()
    .notEmpty().withMessage("Please select a pastry."),

    body("stock").trim()
    .notEmpty().withMessage("Stock value can not be empty")
    .isInt({min: 0})
]

async function getAddInventoryPage(req,res) {
    const pastries = await db.getPastries("");
    const stores = await db.getStores("");
    res.render("addInventory", {title: "Add new inventory", pastries: pastries, stores: stores});
}

function getAddStorePage(req,res) {
    res.render("addStore");
}

function getAddPastryPage(req,res) {
    res.render("addPastry");
}

createNewStore = [
    validateStore,
    async (req,res)  => {

        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).render("addStore", {
                title: "Add Store",
                errors: errors.array(),
            });
        };

        await db.insertStore(req.body);
        res.redirect("/store");
    }
];
createNewPastry = [
    validatePastry,
    async (req,res) => {

        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).render("addPastry", {
                title: "Add Pastry",
                errors: errors.array(),
            });
        };

        await db.insertPastry(req.body);
        res.redirect("/pastry");
    }
];

createNewStock = [
    validateStock,
    async (req,res) => {
        
        const errors = validationResult(req);
        if(!errors.isEmpty()) {
            return res.status(400).render("addInventory", {
                title: "Add Inventory",
                errors: errors.array(),
                stores: await db.getStores(""),
                pastries: await db.getPastries("")
            });
        };

        await db.insertInventory(req.body);
        res.redirect("/");

    }
];


module.exports = {
    getAddInventoryPage,
    getAddStorePage,
    getAddPastryPage,
    createNewStore,
    createNewPastry,
    createNewStock
}