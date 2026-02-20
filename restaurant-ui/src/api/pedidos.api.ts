import { http } from "./http";
    
export type Paginated<T> = {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
};

export type Pedido = {
  id: number;
  table: number;
  table_name?: string;
  items_summary: string;
  total: number;
  status: string;
  created_at?: string;
};

export async function listPedidosPublicApi() {
  const { data } = await http.get<Paginated<Pedido>>("/api/orders/");
  return data;
}

export async function listPedidosAdminApi() {
  const { data } = await http.get<Paginated<Pedido>>("/api/orders/");
  return data;
}

export async function createPedidoApi(payload: Omit<Pedido, "id">) {
  const { data } = await http.post<Pedido>("/api/orders/", payload);
  return data;
}

export async function updatePedidoApi(id: number, payload: Partial<Pedido>) {
  const { data } = await http.put<Pedido>(`/api/orders/${id}/`, payload);
  return data;
}

export async function deletePedidoApi(id: number) {
  await http.delete(`/api/orders/${id}/`);
}
