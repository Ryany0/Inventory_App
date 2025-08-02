const pool = require("./pool");

async function getAllInventory() {
    const { rows } = await pool.query(`
        SELECT s.name AS store, p.name AS pastry, p.price, stock
        FROM inventory
        JOIN stores s ON s.id = store_id
        JOIN pastry p ON p.id = pastry_id
        `);
    return rows
};

async function searchInventory(params) {
    const { rows } = await pool.query(
        `
        SELECT s.name AS store, p.name AS pastry, price, stock
        FROM inventory
        JOIN stores s ON s.id = store_id
        JOIN pastry p ON p.id = pastry_id
        WHERE
            ( $1 = '' OR s.name LIKE $1 ) AND
            ( $2 = '' OR p.name LIKE $2 ) AND
            ( $3 = '' OR p.price >= $3::numeric ) AND
            ( $4 = '' OR p.price <= $4::numeric )AND
            ($5 = 2 OR
            $5 = 0 AND stock = 0 OR
            $5 = 1 AND stock > 0)
        `,
        [params.store, params.pastry, params.minPrice, params.maxPrice, params.stock]
    );
    return rows;
};

async function getStores(storeName) {
    const { rows } = await pool.query(
        `
            SELECT id, name
            FROM stores
            WHERE $1 = '' OR name LIKE $1
        `,
        [storeName]
    );
    return rows
};

async function getStore(params) {
    const { rows } = await pool.query(
        `
        SELECT id, name
        FROM stores
        WHERE 
            $1 = id AND
            $2 = name
        `,
        [params.id, params.name]
    );
    return rows
};

async function getStoreById(id) {
    const { rows } = await pool.query(
        `
        SELECT *
        FROM stores
        WHERE $1 = id
        `,
        [id]
    );
    return rows;
};

async function updateStoreName(params) {
  await pool.query(
    `
    UPDATE stores
    SET name = $3
    WHERE
        $1 = id AND
        $2 = name
    `,
    [params.storeId, params.storeName, params.newStoreName]
  );
};

async function getPastries(pastryName) {
    const { rows } = await pool.query(
        `
        SELECT *
        FROM pastry
        WHERE $1 = '' OR name LIKE $1
        `,
        [pastryName]
    );
    return rows;
};

async function getPastryById(id) {
    const { rows } = await pool.query(
        `
        SELECT *
        FROM pastry
        WHERE $1 = id
        `,
        [id]
    );
    return rows
};

async function updatePastryData(params) {
    await pool.query(
        `
        UPDATE pastry
        SET name = $2, price = $3
        WHERE $1 = id
        `,
        [params.id, params.newPastryName, params.newPrice]
    );
};

async function getInventory(params) {
    const { rows } = await pool.query(
        `
        SELECT store_id, pastry_id, s.name AS store, p.name AS pastry, stock
        FROM inventory
        JOIN stores s ON s.id = store_id
        JOIN pastry p ON p.id = pastry_id
        WHERE $1 = s.name AND p.name = $2
        `,
        [params.store, params.pastry]
    );
    return rows
};

async function updateStock(params) {
    await pool.query(
        `
        UPDATE inventory
        SET stock = $3
        WHERE $1 = store_id AND $2 = pastry_id
        `,
        [params.storeId, params.pastryId, params.newStock]
    );
};

async function updateStore(params) {
    await pool.query(
        `
        UPDATE inventory
        SET store_id = $3
        WHERE $1 = store_id AND $2 = pastry_id
        `,
        [params.storeId, params.pastryId, params.newStore]
    );
};

async function updatePastry(params) {
    await pool.query(
        `
        UPDATE inventory
        SET pastry_id = $3
        WHERE $1 = store_id AND $2 = pastry_id
        `,
        [params.storeId, params.pastryId, params.newPastry]
    );
};


async function insertPastry(params) {
    await pool.query(
      `
      INSERT INTO pastry (name, price)
      VALUES ($1, $2)
      `,
      [params.newPastry, params.newPrice]
    );
};

async function insertStore(params) {
    await pool.query(
        `
        INSERT INTO stores (name)
        VALUES ($1)
        `,
        [params.newStore]
    );
};

async function insertInventory(params) {
    await pool.query(
        `
        INSERT INTO inventory (store_id, pastry_id, stock)
        VALUES ($1, $2, $3)
        `,
        [params.storeSelect, params.pastrySelect, params.stock]
    );
};

async function deleteInventory(params) {
    await pool.query(
        `
        DELETE FROM inventory
        WHERE store_id = $1 AND pastry_id = $2
        `,
        [params.store, params.pastry]
    );
};

async function deleteStoreFromInventory(storeId) {
    await pool.query(
        `
        DELETE FROM inventory
        WHERE store_id = $1
        `,
        [storeId]
    );
};

async function deleteStoreFromStores(storeId) {
    await pool.query(
        `
        DELETE FROM stores
        WHERE id = $1
        `,
        [storeId]
    );
};

async function deletePastryFromInventory(pastryId) {
    await pool.query(
        `
        DELETE FROM inventory
        WHERE pastry_id = $1
        `,
        [pastryId]
    );
};

async function deletePastryFromPastry(pastryId) {
    await pool.query(
        `
        DELETE FROM pastry
        WHERE id = $1
        `,
        [pastryId]
    );
};

module.exports = {
    getAllInventory,
    searchInventory,
    getStores,
    getStore,
    updateStoreName,
    getPastries,
    updatePastryData,
    getInventory,
    updateStock,
    getStoreById,
    getPastryById,
    insertPastry,
    insertStore,
    insertInventory,
    updatePastry,
    updateStore,
    deleteInventory,
    deleteStoreFromInventory,
    deleteStoreFromStores,
    deletePastryFromInventory,
    deletePastryFromPastry
}