export interface Vendor {
  id: string;
  companyId: string;
  legalName: string;
  displayName: string;
  taxId: string;
  paymentTermsDays: number;
  status: string;
  riskScore: number | null;
  createdAt: string;
  updatedAt: string;
}

export interface VendorDocument {
  id: string;
  vendorId: string;
  documentType: string;
  documentRef: string;
  verified: boolean;
  createdAt: string;
}

export interface Requisition {
  id: string;
  companyId: string;
  requesterId: string;
  costCenterId: string;
  status: string;
  currency: string;
  totalAmount: string;
  neededByDate: string;
  justification: string;
  createdAt: string;
  updatedAt: string;
  lines?: RequisitionLine[];
}

export interface RequisitionLine {
  id: string;
  requisitionId: string;
  lineNumber: number;
  categoryId: string;
  description: string;
  quantity: number;
  unitPrice: string;
  totalPrice: string;
  vendorId: string | null;
}

export interface PurchaseOrder {
  id: string;
  companyId: string;
  vendorId: string;
  requisitionId: string | null;
  status: string;
  currency: string;
  totalAmount: string;
  expectedDeliveryDate: string;
  createdAt: string;
  updatedAt: string;
  lines?: POLine[];
}

export interface POLine {
  id: string;
  poId: string;
  lineNumber: number;
  categoryId: string;
  description: string;
  quantityOrdered: number;
  unitPrice: string;
  totalPrice: string;
}

export interface Receipt {
  id: string;
  companyId: string;
  poId: string;
  receivedById: string;
  receiptType: string;
  status: string;
  receiptDate: string;
  createdAt: string;
  lines?: ReceiptLine[];
}

export interface ReceiptLine {
  id: string;
  receiptId: string;
  poLineId: string;
  quantityReceived: number;
  acceptedQty: number;
  rejectedQty: number;
}

export interface Invoice {
  id: string;
  companyId: string;
  vendorId: string;
  poId: string | null;
  invoiceNumber: string;
  invoiceDate: string;
  dueDate: string;
  currency: string;
  subtotalAmount: string;
  taxAmount: string;
  totalAmount: string;
  status: string;
  createdAt: string;
  updatedAt: string;
  lines?: InvoiceLine[];
}

export interface InvoiceLine {
  id: string;
  invoiceId: string;
  lineNumber: number;
  description: string;
  quantity: number;
  unitPrice: string;
  totalPrice: string;
  poLineId: string | null;
}

export interface PaymentBatch {
  id: string;
  companyId: string;
  status: string;
  paymentMethod: string;
  currency: string;
  totalAmount: string;
  approvedById: string | null;
  executedAt: string | null;
  createdAt: string;
}

export interface ApprovalTask {
  id: string;
  companyId: string;
  entityType: string;
  entityId: string;
  requiredRole: string;
  status: string;
  decidedById: string | null;
  decision: string | null;
  reason: string | null;
  slaDueAt: string;
  createdAt: string;
}

export interface BudgetAvailability {
  budgetLineId: string;
  allocated: number;
  committed: number;
  consumed: number;
  available: number;
  requestedAmount: number;
  canProceed: boolean;
}

export interface RuleResult {
  outcome: string;
  reason: string;
  details?: Record<string, unknown>;
}

export interface ApiError {
  error: string;
  details?: string;
}
