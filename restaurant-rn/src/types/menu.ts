export type MenuItem = {
  name: string;
  price: number;
  description?: string;
};

export type Menu = {
  _id: string;
  name: string;
  description?: string;
  items: MenuItem[];
  is_available: boolean;
  created_at?: string;
};
