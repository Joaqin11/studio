export type Product = {
  id: number;
  name: string;
  description: string;
  price: number;
  stock: number;
};

export type Supplier = {
  id: number;
  name: string;
  contact: string;
  phone: string;
};

export type Client = {
  id: number;
  name: string;
  email: string;
  phone: string;
  balance: number;
};

export type Branch = {
  id: number;
  name: string;
  address: string;
};
