const express = require("express");
const app = express();
require('dotenv').config();

const inventoryRouter = require("./routes/inventoryRouter");

app.set("view engine", "ejs");
app.use(express.urlencoded({extended: true}));

app.use("/", inventoryRouter);
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`LISTENING ON PORT ${PORT}`);
});