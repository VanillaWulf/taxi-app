import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { Order } from "@/types/order"
import { MapPin, User, Truck, DollarSign } from "lucide-react"

interface OrderViewProps {
  info: Order
}

export function OrderView({ info }: OrderViewProps) {
  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "доставлен":
      case "completed":
        return "bg-green-500/10 text-green-500 hover:bg-green-500/20"
      case "в пути":
      case "in_progress":
        return "bg-blue-500/10 text-blue-500 hover:bg-blue-500/20"
      case "ожидает":
      case "pending":
        return "bg-yellow-500/10 text-yellow-500 hover:bg-yellow-500/20"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">Заказ #{info.id}</CardTitle>
          <Badge className={getStatusColor(info.status)}>{info.status}</Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-start gap-2">
          <User className="h-4 w-4 mt-0.5 text-muted-foreground flex-shrink-0" />
          <div className="flex-1 min-w-0">
            <p className="text-sm text-muted-foreground">Клиент</p>
            <p className="font-medium truncate">{info.customerName}</p>
          </div>
        </div>

        <div className="flex items-start gap-2">
          <MapPin className="h-4 w-4 mt-0.5 text-muted-foreground flex-shrink-0" />
          <div className="flex-1 min-w-0">
            <p className="text-sm text-muted-foreground">Откуда</p>
            <p className="text-sm truncate">{info.pickupLocation}</p>
          </div>
        </div>

        <div className="flex items-start gap-2">
          <MapPin className="h-4 w-4 mt-0.5 text-muted-foreground flex-shrink-0" />
          <div className="flex-1 min-w-0">
            <p className="text-sm text-muted-foreground">Куда</p>
            <p className="text-sm truncate">{info.dropoffLocation}</p>
          </div>
        </div>

        <div className="flex items-start gap-2">
          <Truck className="h-4 w-4 mt-0.5 text-muted-foreground flex-shrink-0" />
          <div className="flex-1 min-w-0">
            <p className="text-sm text-muted-foreground">Водитель</p>
            <p className="font-medium truncate">{info.driverName}</p>
          </div>
        </div>

        <div className="flex items-center justify-between pt-2 border-t">
          <div className="flex items-center gap-2">
            <DollarSign className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">Цена</span>
          </div>
          <span className="text-lg font-bold">{info.price} ₽</span>
        </div>
      </CardContent>
    </Card>
  )
}
