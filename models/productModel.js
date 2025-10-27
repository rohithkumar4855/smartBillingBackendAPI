import pool from "../config/db.js";

export const addProduct = async (storeId, name, sku, price, quantity, category, unit) => {
  const result = await pool.query(
    `INSERT INTO products (store_id, name, sku, price, quantity, category, unit)
     VALUES ($1, $2, $3, $4, $5, $6, $7)
     RETURNING id`,
    [storeId, name, sku, price, quantity, category, unit]
  );
  return result.rows[0];
};


// Existing addProduct function stays above...

export const getProductsByStore = async (storeId) => {
  const result = await pool.query(
    `SELECT id AS "productId", name, price, quantity, category
     FROM products
     WHERE store_id = $1
     ORDER BY id DESC`,
    [storeId]
  );
  return result.rows;
};


export const getProductById = async (productId) => {
  const query = `
    SELECT
      id AS "productId",
      name,
      sku,
      price,
      quantity,
      category
    FROM products
    WHERE id = $1
    LIMIT 1
  `;
  const { rows } = await pool.query(query, [productId]);
  return rows[0] || null;
};


export const updateProductById = async (productId, { name, price, quantity, category }) => {
  const query = `
    UPDATE products
    SET
      name = $1,
      price = $2,
      quantity = $3,
      category = $4
    WHERE id = $5
    RETURNING id
  `;
  const { rows } = await pool.query(query, [name, price, quantity, category, productId]);
  return rows[0];
};

// Delete product by ID
export const deleteProductById = async (productId) => {
  const query = `
    DELETE FROM products
    WHERE id = $1
    RETURNING id
  `;
  const { rows } = await pool.query(query, [productId]);
  return rows[0]; // will be undefined if not found
};


export const updateProductStock = async (productId, quantityChange) => {
  // Increment or decrement quantity
  const query = `
    UPDATE products
    SET quantity = quantity + $1
    WHERE id = $2
    RETURNING id AS "productId", quantity AS "newQuantity"
  `;
  const { rows } = await pool.query(query, [quantityChange, productId]);
  return rows[0]; // undefined if product not found
};



// Create new invoice
