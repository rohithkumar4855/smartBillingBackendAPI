import { addProduct,getProductsByStore,getProductById,updateProductById} from "../models/productModel.js";

export const createProduct = async (req, res) => {
  try {
    const { storeId, name, sku, price, quantity, category, unit } = req.body;

    // Basic validation
    if (!storeId || !name || !sku || !price || !quantity || !category || !unit) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const newProduct = await addProduct(storeId, name, sku, price, quantity, category, unit);

    res.status(201).json({
      productId: newProduct.id,
      message: "Product added successfully",
    });
  } catch (error) {
    console.error("Error adding product:", error);
    res.status(500).json({ message: "Server error while adding product" });
  }
};


// Existing createProduct controller stays above...

export const getProducts = async (req, res) => {
  try {
    const { storeId } = req.params;

    if (!storeId) {
      return res.status(400).json({ message: "Store ID is required" });
    }

    const products = await getProductsByStore(storeId);

    res.status(200).json(products);
  } catch (error) {
    console.error("Error fetching products:", error);
    res.status(500).json({ message: "Server error while fetching products" });
  }
};


export const getProductDetails = async (req, res) => {
  try {
    const { productId } = req.params;

    if (!productId) {
      return res.status(400).json({ message: "Product ID is required" });
    }

    const product = await getProductById(productId);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    // Respond with exactly the fields requested
    return res.status(200).json({
      productId: product.productId,
      name: product.name,
      sku: product.sku,
      price: product.price,
      quantity: product.quantity,
      category: product.category,
    });
  } catch (error) {
    console.error("Error fetching product details:", error);
    return res.status(500).json({ message: "Server error while fetching product details" });
  }
};


export const updateProduct = async (req, res) => {
  try {
    const { productId } = req.params;
    const { name, price, quantity, category } = req.body;

    if (!productId) {
      return res.status(400).json({ message: "Product ID is required" });
    }

    // Basic validation
    if (!name || !price || !quantity || !category) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const updated = await updateProductById(productId, { name, price, quantity, category });

    if (!updated) {
      return res.status(404).json({ message: "Product not found" });
    }

    return res.status(200).json({ status: "updated" });
  } catch (error) {
    console.error("Error updating product:", error);
    return res.status(500).json({ message: "Server error while updating product" });
  }
};




import { deleteProductById } from "../models/productModel.js";

// Delete product controller
export const deleteProduct = async (req, res) => {
  try {
    const { productId } = req.params;

    if (!productId) {
      return res.status(400).json({ message: "Product ID is required" });
    }

    const deleted = await deleteProductById(productId);

    if (!deleted) {
      return res.status(404).json({ message: "Product not found" });
    }

    return res.status(200).json({ status: "deleted" });
  } catch (error) {
    console.error("Error deleting product:", error);
    return res.status(500).json({ message: "Server error while deleting product" });
  }
};


import { updateProductStock } from "../models/productModel.js";

// Update stock controller
export const updateStock = async (req, res) => {
  try {
    const { productId } = req.params;
    const { quantityChange } = req.body;

    if (!productId) {
      return res.status(400).json({ message: "Product ID is required" });
    }

    if (quantityChange === undefined) {
      return res.status(400).json({ message: "quantityChange is required" });
    }

    const updated = await updateProductStock(productId, quantityChange);

    if (!updated) {
      return res.status(404).json({ message: "Product not found" });
    }

    return res.status(200).json({
      productId: updated.productId,
      newQuantity: updated.newQuantity,
    });
  } catch (error) {
    console.error("Error updating stock:", error);
    return res.status(500).json({ message: "Server error while updating stock" });
  }
};


import { createInvoice } from "../models/invoiceModel.js";

export const generateInvoice = async (req, res) => {
  try {
    const { storeId, customerName, phone, items, total, paymentMethod } = req.body;

    // Basic validation
    if (!storeId || !customerName || !items || !total || !paymentMethod) {
      return res.status(400).json({ message: "All required fields must be provided" });
    }

    const invoice = await createInvoice({ storeId, customerName, phone, items, total, paymentMethod });

    res.status(201).json({
      invoiceId: invoice.invoiceId,
      total: invoice.total,
      status: "created",
    });
  } catch (error) {
    console.error("Error generating invoice:", error);
    res.status(500).json({ message: "Server error while generating invoice" });
  }
};
