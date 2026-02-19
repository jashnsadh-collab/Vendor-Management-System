const colorMap: Record<string, string> = {
  APPROVED: "bg-green-100 text-green-800",
  ACTIVE: "bg-green-100 text-green-800",
  COMPLETED: "bg-green-100 text-green-800",
  PAID: "bg-green-100 text-green-800",
  AUTO_APPROVE: "bg-green-100 text-green-800",
  PASS: "bg-green-100 text-green-800",
  REJECTED: "bg-red-100 text-red-800",
  BLOCKED: "bg-red-100 text-red-800",
  FAILED: "bg-red-100 text-red-800",
  AUTO_REJECT: "bg-red-100 text-red-800",
  FAIL: "bg-red-100 text-red-800",
  DRAFT: "bg-gray-100 text-gray-800",
  PENDING: "bg-gray-100 text-gray-800",
  ISSUED: "bg-blue-100 text-blue-800",
  PROCESSING: "bg-blue-100 text-blue-800",
  UNDER_REVIEW: "bg-yellow-100 text-yellow-800",
  SUBMITTED: "bg-yellow-100 text-yellow-800",
  ROUTE_APPROVAL: "bg-yellow-100 text-yellow-800",
  EXCEPTION: "bg-orange-100 text-orange-800",
};

export default function StatusBadge({ status }: { status: string }) {
  const colors = colorMap[status] || "bg-gray-100 text-gray-800";
  return (
    <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-medium ${colors}`}>
      {status}
    </span>
  );
}
