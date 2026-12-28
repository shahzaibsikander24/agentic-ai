import { Badge } from "@/components/ui/Badge";
import { formatMoney } from "@/lib/money";
import type { CartViewLine } from "@/lib/services/cart";
import { CartControls } from "./CartControls";

interface CartLineItemProps {
  line: CartViewLine;
}

export function CartLineItem({ line }: CartLineItemProps) {
  return (
    <li className="flex flex-col gap-3 border-b border-stone-200 py-4 last:border-b-0 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="font-semibold text-stone-900">{line.name}</h3>
          {line.unavailable ? <Badge tone="warning">Unavailable</Badge> : null}
        </div>
        <p className="text-sm text-stone-600">
          {line.quantity} x {formatMoney(line.unitPriceMinorUnits)} ={" "}
          {formatMoney(line.lineTotalMinorUnits)}
        </p>
      </div>
      <CartControls lineId={line.id} quantity={line.quantity} />
    </li>
  );
}
