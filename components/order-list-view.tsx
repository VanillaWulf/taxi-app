import { OrderView } from "./order-view"
import type { Order } from "@/types/order"

interface OrderListViewProps {
  orders?: Order[]
}

export function OrderListView({ orders = [] }: OrderListViewProps) {
  if (orders.length === 0) {
    return <div className="text-center py-12 text-muted-foreground">Нет доступных заказов</div>
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {orders.map((order) => (
        <OrderView key={order.id} info={order} />
      ))}
    </div>
  )
}
