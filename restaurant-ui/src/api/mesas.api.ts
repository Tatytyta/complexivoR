import { http } from "./http";
    
export type Paginated<T> = {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
};

export type Mesa = {
  id: number;
  name: string;
  capacity: number;
  is_available: boolean;
  created_at?: string;
};

export async function listMesasApi() {
  const { data } = await http.get<Paginated<Mesa>>("/api/tables/");
  return data;
}

export async function createMesaApi(payload: Omit<Mesa, "id">) {
  const { data } = await http.post<Mesa>("/api/tables/", payload);
  return data;
}

export async function updateMesaApi(id: number, payload: Partial<Mesa>) {
  const { data } = await http.put<Mesa>(`/api/tables/${id}/`, payload);
  return data;
}

export async function deleteMesaApi(id: number) {
  await http.delete(`/api/tables/${id}/`);
}
