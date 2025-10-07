import { Order } from "@/components/order"

interface PageProps {
  params: Promise<{
    id: string
  }>
}

export default async function OrderPage({ params }: PageProps) {
  const { id } = await params

  return (
    <main className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Детали заказа</h1>
          <p className="text-muted-foreground">Информация о заказе #{id}</p>
        </div>
        <div className="max-w-md">
          <Order id={Number.parseInt(id)} />
        </div>
      </div>
    </main>
  )
}
