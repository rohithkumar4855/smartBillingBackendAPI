import pool from "../config/db.js";
import { createInvoice,getInvoiceById,getInvoicesByStoreId,getInvoiceDetailsWithItems,updateInvoiceStatus,} from "../models/invoiceModel.js";
import { generateInvoicePDF } from "../utils/generateInvoicePDF.js";



export const generateInvoice = async (req, res) => {
  try {
    const { storeId, customerName, phone, items, total, paymentMethod,status } = req.body;
    if(phone.length<10 ||phone.length>10){
      return res.status(400).json({message:"Phone number must be 10 digits long"});
    }

    // Basic validation
    if (!storeId || !customerName || !items || !total || !paymentMethod || !status) {
      return res.status(400).json({ message: "All required fields must be provided" });
    }

    const invoice = await createInvoice({
      storeId,
      customerName,
      phone,
      items,
      total,
      paymentMethod,
      status
    });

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


// ✅ Get invoice by ID
export const getInvoice = async (req, res) => {
  try {
    const { invoiceId } = req.params;

    if (!invoiceId) {
      return res.status(400).json({ message: "Invoice ID is required" });
    }

    const invoice = await getInvoiceById(invoiceId);

    if (!invoice) {
      return res.status(404).json({ message: "Invoice not found" });
    }

    res.status(200).json(invoice);
  } catch (error) {
    console.error("Error fetching invoice:", error);
    res.status(500).json({ message: "Server error while fetching invoice" });
  }
};



// ✅ Get all invoices for a store
export const getInvoicesByStore = async (req, res) => {
  try {
    const { storeId } = req.params;

    if (!storeId) {
      return res.status(400).json({ message: "Store ID is required" });
    }

    const invoices = await getInvoicesByStoreId(storeId);

    if (invoices.length === 0) {
      return res.status(404).json({ message: "No invoices found for this store" });
    }

    res.status(200).json(invoices);
  } catch (error) {
    console.error("Error fetching invoices:", error);
    res.status(500).json({ message: "Server error while fetching invoices" });
  }
};



// ✅ Generate and Download Invoice PDF
export const downloadInvoicePDF = async (req, res) => {
  try {
    const { invoiceId } = req.params;
    
    const data = await getInvoiceDetailsWithItems(invoiceId);
    if (!data) {
      return res.status(404).json({ message: "Invoice not found" });
    }

    const { invoice, items } = data;

    // Generate and stream the PDF
    generateInvoicePDF(invoice, items, res);
  } catch (error) {
    console.error("Error generating PDF:", error);
    res.status(500).json({ message: "Server error while generating invoice PDF" });
  }
};



// ✅ Update invoice payment status (paid/unpaid)
export const updateInvoicePaymentStatus = async (req, res) => {
  try {
    const { invoiceId } = req.params;
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({ message: "Status is required (e.g. 'paid' or 'unpaid')" });
    }

    const updated = await updateInvoiceStatus(invoiceId, status);

    if (!updated) {
      return res.status(404).json({ message: "Invoice not found" });
    }

    res.status(200).json({ status: "updated" });
  } catch (error) {
    console.error("Error updating invoice status:", error);
    res.status(500).json({ message: "Server error while updating payment status" });
  }
};
