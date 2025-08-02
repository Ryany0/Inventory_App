const db = require("../models/dbqueries");

async function getInventory(req,res) {
    const data = await db.getInventory({store: req.params.store, pastry: req.params.pastry});
    let storeList = await db.getStores("");
    let pastryList = await db.getPastries("");

    const currStore = storeList.filter(store => store.id === data[0].store_id)[0];
    storeList = storeList.filter(store => store.id !== data[0].store_id);
    
    const currPastry = pastryList.filter(pastry => pastry.id === data[0].pastry_id)[0];
    pastryList = pastryList.filter(pastry => pastry.id !== data[0].pastry_id)
    res.render("info", {
                    title: "Info", 
                    data: data[0], 
                    currStore: currStore, 
                    storeList: storeList, 
                    currPastry: currPastry, 
                    pastryList: pastryList});
}

async function updateStock(req,res) {
    await db.updateStock(req.body);
    res.redirect("/");
}

async function updateStore(req,res) {
    await db.updateStore(req.body);
    res.redirect("/");
}

async function updatePastry(req,res) {
    await db.updatePastry(req.body);
    res.redirect("/");
}

async function deleteInventory(req,res) {
    await db.deleteInventory({store: req.body.storeId, pastry: req.body.pastryId});
    res.redirect("/");
}

module.exports = {
    getInventory,
    updateStock,
    updateStore,
    updatePastry,
    deleteInventory
}