import { OrderList } from "@/components/order-list"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Заказы</h1>
          <p className="text-muted-foreground">Управление заказами доставки</p>
        </div>
        <OrderList />
      </div>
    </main>
  )
}
