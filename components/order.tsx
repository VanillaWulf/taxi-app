"use client"

import { useState, useEffect } from "react"
import { OrderView } from "./order-view"
import type { Order as OrderType } from "@/types/order"

interface OrderProps {
  id: number
}

export function Order({ id }: OrderProps) {
  const [order, setOrder] = useState<OrderType | undefined>()
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchOrder() {
      try {
        const response = await fetch(`/api/orders/${id}`)
        const data = await response.json()
        setOrder(data)
      } catch (error) {
        console.error("[v0] Error fetching order:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchOrder()
  }, [id])

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-muted-foreground">Загрузка заказа...</div>
      </div>
    )
  }

  if (!order) {
    return <div className="text-center py-12 text-muted-foreground">Заказ не найден</div>
  }

  return <OrderView info={order} />
}
