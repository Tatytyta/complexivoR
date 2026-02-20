import { http } from "./http";
import type { Paginated } from "../types/drf";
import type { OrderEvent } from "../types/orderEvent";

export async function listOrderEventsApi(): Promise<Paginated<OrderEvent> | OrderEvent[]> {
  const { data } = await http.get<Paginated<OrderEvent> | OrderEvent[]>("/api/order-events/");
  return data;
}
