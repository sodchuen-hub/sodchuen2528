import { Badge } from "@/components/ui/badge";
import { OrderStatus } from "@/lib/types";

const MAP: Record<OrderStatus, "warning" | "info" | "success" | "error"> = {
  รอดำเนินการ: "warning",
  กำลังจัดส่ง: "info",
  จัดส่งสำเร็จ: "success",
  ยกเลิก: "error",
};

export function StatusBadge({ status }: { status: OrderStatus }) {
  return <Badge variant={MAP[status]}>{status}</Badge>;
}
