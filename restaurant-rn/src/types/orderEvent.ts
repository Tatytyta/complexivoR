export type OrderEvent = {
  _id: string;
  order_id: number;
  event_type: string;
  notes?: string;
  timestamp?: string;
};
