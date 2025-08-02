const { Pool } = require("pg");

module.exports = new Pool({
    host: "localhost",
    user: process.env.POSTGRES_USER,
    database: process.env.POSTGRES_DB,
    password: process.env.POSTGRES_PASSWORD,
    port: 5432
});