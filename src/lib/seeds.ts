// Actual seeded IDs from the database — must match backend seed data

export const COMPANY_ID = "85eb24de-6232-4ba2-b215-e6754db0d2ae";

export const USERS = [
  { id: "439e69fb-d1ff-4731-bc48-e0e60bd53248", name: "Alice", role: "REQUESTER" },
  { id: "b5d66085-0b0b-447f-8fe7-c7edf32f643d", name: "Bob", role: "FINANCE_CONTROLLER" },
  { id: "ced6e87c-12f4-49b0-b139-0c956e2860b8", name: "Carol", role: "PROCUREMENT_HEAD" },
  { id: "b1d54428-7308-4ea3-b110-fd97d53d0a4c", name: "Dave", role: "COST_CENTER_MANAGER" },
  { id: "b0d16389-26f8-4b6b-9810-6882884ff9a2", name: "Eve", role: "AP_MANAGER" },
];

export const COST_CENTER_ID = "313c976e-d18d-4c00-a537-e12dba284ae6"; // IT-001

export const CATEGORIES = [
  { id: "78eda3f6-1b43-4b84-9652-372d6c44655d", code: "IT_HW", label: "IT Hardware" },
  { id: "af69ba32-206c-4ff6-90a4-043e1960a7d0", code: "IT_SW", label: "IT Software" },
  { id: "ab946c1c-5931-438a-84a5-caa0ba5d527c", code: "OFFICE", label: "Office Supplies" },
  { id: "ba489782-c608-4502-a9a8-0d900a77f08e", code: "CONSULT", label: "Consulting Services" },
];

export const VENDORS = [
  { id: "b1fd64ed-1b7e-4ed3-8a35-0af6d7a7656f", name: "TechSupplies Inc.", status: "ACTIVE" },
  { id: "15a85105-d4b0-43f2-aafa-ce97443b6913", name: "Office World Ltd.", status: "APPROVED" },
  { id: "1c9ed362-80ae-4cc0-8497-83a0a09c4817", name: "CloudSoft Corp.", status: "UNDER_REVIEW" },
  { id: "b8c0cc39-7867-4049-b6ad-f8432ef3f802", name: "Risky Supplies Co.", status: "BLOCKED" },
];

export const BUDGET_LINES = [
  { id: "b544c5a4-bde5-40b6-a2c5-3b03bac8d36e", label: "IT Hardware" },
  { id: "5ff4b4c2-7ebf-4305-bba9-44b0730bb911", label: "IT Software" },
  { id: "626331c8-f4f2-4083-9421-97a095bb9671", label: "Office Supplies" },
  { id: "f180fad4-0554-431a-b345-cd49d940a520", label: "Consulting Services" },
];
