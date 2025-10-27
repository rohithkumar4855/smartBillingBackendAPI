import express from "express";
import { generateInvoice,getInvoice,getInvoicesByStore,  downloadInvoicePDF,  updateInvoicePaymentStatus,
 } from "../controllers/invoiceController.js";

const router = express.Router();

// POST /api/invoices → Create a new invoice
router.post("/", generateInvoice);
router.get("/:invoiceId", getInvoice);
router.get("/store/:storeId", getInvoicesByStore);
router.get("/:invoiceId/pdf", downloadInvoicePDF);
router.patch("/:invoiceId/status", updateInvoicePaymentStatus);

export default router;
