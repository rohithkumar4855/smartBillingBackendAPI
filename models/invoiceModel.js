import pool from "../config/db.js";

export const createInvoice = async ({ storeId, customerName, phone, items, total, paymentMethod }) => {
  try {
    await pool.query("BEGIN"); // Start transaction

    // Insert invoice record
    const invoiceResult = await pool.query(
      `INSERT INTO invoices (store_id, customer_name, phone, total, payment_method,status)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING id`,
      [storeId, customerName, phone, total, paymentMethod, "unpaid"]
    );

    const invoiceId = invoiceResult.rows[0].id;

    // Insert items
    const itemInsertQuery = `INSERT INTO invoice_items (invoice_id, product_id, qty, price)
                             VALUES ($1, $2, $3, $4)`;

    for (const item of items) {
      await pool.query(itemInsertQuery, [invoiceId, item.productId, item.qty, item.price]);
    }

    await pool.query("COMMIT");

    return { invoiceId, total };
  } catch (error) {
    await pool.query("ROLLBACK");
    console.error("Error creating invoice:", error);
    throw error;
  }
};


export const getInvoiceById = async (invoiceId) => {
  const invoiceQuery = `
    SELECT id AS "invoiceId",
           store_id AS "storeId",
           total,
           created_at AS "createdAt"
    FROM invoices
    WHERE id = $1
  `;
  const invoiceResult = await pool.query(invoiceQuery, [invoiceId]);

  if (invoiceResult.rows.length === 0) {
    return null;
  }

  // Fetch items for this invoice
  const itemsQuery = `
    SELECT product_id AS "productId",
           qty,
           price
    FROM invoice_items
    WHERE invoice_id = $1
  `;
  const itemsResult = await pool.query(itemsQuery, [invoiceId]);

  return {
    ...invoiceResult.rows[0],
    items: itemsResult.rows,
  };
};

// Get all invoices for a specific store
export const getInvoicesByStoreId = async (storeId) => {
  const query = `
    SELECT 
      id AS "invoiceId",
      total,
      created_at AS "date",
      customer_name AS "customerName"
    FROM invoices
    WHERE store_id = $1
    ORDER BY created_at DESC
  `;
  const { rows } = await pool.query(query, [storeId]);
  return rows;
};


// Get invoice and items by invoice ID
export const getInvoiceDetailsWithItems = async (invoiceId) => {
  const invoiceQuery = `SELECT * FROM invoices WHERE id = $1`;
  const itemsQuery = `SELECT * FROM invoice_items WHERE invoice_id = $1`;

  const invoiceResult = await pool.query(invoiceQuery, [invoiceId]);
  const itemsResult = await pool.query(itemsQuery, [invoiceId]);

  if (invoiceResult.rows.length === 0) return null;

  return {
    invoice: invoiceResult.rows[0],
    items: itemsResult.rows,
  };
};



// ✅ Update invoice payment status
export const updateInvoiceStatus = async (invoiceId, status) => {
  const query = `
    UPDATE invoices
    SET status = $1
    WHERE id = $2
    RETURNING id;
  `;
  const { rows } = await pool.query(query, [status, invoiceId]);
  return rows[0];
};

