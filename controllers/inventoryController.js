const db = require("../models/dbqueries");

async function getAllInventory(req,res) {
    const inventory = await db.getAllInventory();
    let data = {}
    if (inventory.length > 0) {
        data = {
            title: "Bread Factory Inventory",
            inventory: inventory,
            keys: Object.keys(inventory[0]),
            length: inventory.length
        }
        res.render("inventory", data);
    } else{
        res.send("Data not found");
    }
}

async function searchInventory(req,res) {
    const filteredInventory = await db.searchInventory(req.query);
    let data ={}
    if (filteredInventory.length > 0) {
        data = {
            title: "Filtered Inventory",
            inventory: filteredInventory,
            keys: Object.keys(filteredInventory[0]),
            length: filteredInventory.length
        }
        res.render("inventory", data);
    } else {
        res.send("Data not found");
    }
};



module.exports = {
    getAllInventory,
    searchInventory,
}