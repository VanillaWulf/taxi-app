"use client"

import { useState, useEffect } from "react"
import { OrderListView } from "./order-list-view"
import type { Order } from "@/types/order"

export function OrderList() {
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchOrders() {
      try {
        const response = await fetch("/api/orders")
        const data = await response.json()
        setOrders(data)
      } catch (error) {
        console.error("[v0] Error fetching orders:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchOrders()
  }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-muted-foreground">Загрузка заказов...</div>
      </div>
    )
  }

  return <OrderListView orders={orders} />
}
