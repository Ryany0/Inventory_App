const { Client } = require("pg");
require("dotenv").config();

const createTables = `
    CREATE TABLE IF NOT EXISTS stores (
    id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    name VARCHAR(40)
    );

    CREATE TABLE IF NOT EXISTS pastry (
    id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    name VARCHAR(40),
    price DECIMAL(6,2)
    );

    CREATE TABLE IF NOT EXISTS inventory (
    store_id INTEGER,
    pastry_id INTEGER,
    stock INTEGER,
    FOREIGN KEY (store_id) REFERENCES stores(id),
    FOREIGN KEY (pastry_id) REFERENCES pastry(id)
    );
`;

const createData = `
    INSERT INTO stores (name)
    VALUES
        ('Good Bakery'),
        ('My Bakery'),
        ('Bakeria'),
        ('Tasty Bread');

    
    INSERT INTO pastry (name, price)
    VALUES
        ('French Bread', 1.50),
        ('Chocolate Cake', 4.50),
        ('Doughnuts', 1.00),
        ('Cinnamon Buns', 3.50),
        ('Pie', 5.00),
        ('Chocolate Chip Cookies', 2.00);

    INSERT INTO inventory (store_id, pastry_id, stock)
    SELECT s.id, p.id, stock
    FROM (
        VALUES
            ('Good Bakery', 'French Bread', 10),
            ('Good Bakery', 'Cinnamon Buns', 20),
            ('Good Bakery', 'Chocolate Chip Cookies', 30),
            ('My Bakery', 'French Bread', 15),
            ('My Bakery', 'Chocolate Cake', 10),
            ('My Bakery', 'Doughnuts', 30),
            ('Bakeria', 'Pie', 10),
            ('Bakeria', 'Chocolate Cake', 10),
            ('Bakeria', 'Chocolate Chip Cookies', 20),
            ('Bakeria', 'French Bread', 20),
            ('Tasty Bread', 'French Bread', 20),
            ('Tasty Bread', 'Pie', 15),
            ('Tasty Bread', 'Chocolate Cake', 10),
            ('Tasty Bread', 'Cinnamon Buns', 20) 
    ) temp(store, pastry, stock)
    JOIN stores s ON s.name = store
    JOIN pastry p ON p.name = pastry;
`;


async function main() {
    console.log("Creating db.", `postgresql://${process.env.POSTGRES_USER}:${process.env.POSTGRES_PASSOWRD}@localhost:5432/${process.env.POSTGRES_DB}`);
    const client = new Client({
        connectionString: `postgresql://${process.env.POSTGRES_USER}:${process.env.POSTGRES_PASSWORD}@localhost:5432/${process.env.POSTGRES_DB}`,
    });
    await client.connect();
    await client.query(createTables);
    //await client.query(createData);
    await client.end();
    console.log("done.");
};


main();