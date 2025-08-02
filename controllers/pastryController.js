const db = require("../models/dbqueries");

async function getPastry(req,res) {
    let pastryName = '';

    if (Object.keys(req.query).length > 0) {
        pastryName = req.query.pastry;
    }

    const pastries = await db.getPastries(pastryName);
    console.log(pastryName)
    res.render("pastry", {title: "Pastries", pastries: pastries});
}

async function showPastryData(req, res) {
    const pastry = await db.getPastryById(req.params.id);
    res.render("updatePastry", {title: "Update Pastry", pastry: pastry[0]});
}

async function updatePastry(req,res) {
    await db.updatePastryData({id: req.body.pastryId, newPastryName: req.body.newPastryName, newPrice: req.body.newPrice});
    res.redirect("/pastry");
}

async function deletePastry(req,res) {
    await db.deletePastryFromInventory(req.body.pastryId);
    await db.deletePastryFromPastry(req.body.pastryId);
    res.redirect("/");
}

module.exports = {
    getPastry,
    showPastryData,
    updatePastry,
    deletePastry
}