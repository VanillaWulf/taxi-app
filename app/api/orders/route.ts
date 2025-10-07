import { NextResponse } from "next/server"
import ordersData from "@/db.json"

export async function GET() {
  return NextResponse.json(ordersData.orders)
}
