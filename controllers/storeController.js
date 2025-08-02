const db = require("../models/dbqueries");

async function getStores(req,res) {
    let storeName = '';

    if (Object.keys(req.query).length > 0) {
        storeName = req.query.store;
    }

    const stores = await db.getStores(storeName);

    res.render("store", {title: "Stores", stores: stores});
};

async function showStoreData(req,res) {
    const store = await db.getStoreById(req.params.id);
    res.render("updateStore", {title: "Update Store", store: store[0]});
};

async function updateStore(req,res) {
    await db.updateStoreName(req.body);
    res.redirect("/store");
};

async function deleteStore(req,res) {
    await db.deleteStoreFromInventory(req.body.storeId);
    await db.deleteStoreFromStores(req.body.storeId);
    res.redirect("/");
}


module.exports = {
    getStores,
    showStoreData,
    updateStore,
    deleteStore
};