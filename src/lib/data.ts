import type { Product, Supplier, Client, Branch } from './types';

export const products: Product[] = [
  { id: 1, name: 'Laptop Pro 15"', description: 'Powerful laptop for professionals', price: 1499.99, stock: 50 },
  { id: 2, name: 'Wireless Mouse', description: 'Ergonomic wireless mouse', price: 25.50, stock: 200 },
  { id: 3, name: 'Mechanical Keyboard', description: 'RGB Mechanical Keyboard with blue switches', price: 89.99, stock: 120 },
  { id: 4, name: '4K Monitor 27"', description: 'Ultra HD 27-inch monitor for crisp visuals', price: 349.00, stock: 80 },
  { id: 5, name: 'USB-C Hub', description: '8-in-1 USB-C Hub with HDMI and SD card reader', price: 45.00, stock: 300 },
  { id: 6, name: 'Webcam HD 1080p', description: 'High-definition webcam with built-in microphone', price: 60.00, stock: 150 },
  { id: 7, name: 'Noise-Cancelling Headphones', description: 'Over-ear headphones with active noise cancellation', price: 199.99, stock: 95 },
  { id: 8, name: 'Standing Desk', description: 'Electric height-adjustable standing desk', price: 299.50, stock: 40 },
];

export const suppliers: Supplier[] = [
  { id: 1, name: 'TechSupplies Inc.', contact: 'John Doe', phone: '123-456-7890' },
  { id: 2, name: 'GadgetGlobal', contact: 'Jane Smith', phone: '234-567-8901' },
  { id: 3, name: 'OfficeSolutions', contact: 'Peter Jones', phone: '345-678-9012' },
  { id: 4, name: 'Component Creators', contact: 'Alice Williams', phone: '456-789-0123' },
];

export const clients: Client[] = [
  { id: 1, name: 'Innovate Corp', email: 'contact@innovate.com', phone: '456-789-0123', balance: 0.00 },
  { id: 2, name: 'Design Studio LLC', email: 'hello@design.io', phone: '567-890-1234', balance: 1250.75 },
  { id: 3, name: 'Marketing Agency Ltd.', email: 'info@marketing.com', phone: '678-901-2345', balance: -300.00 },
  { id: 4, name: 'Freelancer Dev', email: 'dev@freelance.com', phone: '789-012-3456', balance: 0.00 },
  { id: 5, name: 'Tech Pioneer Co.', email: 'support@techpioneer.com', phone: '890-123-4567', balance: 550.00 },
];

export const branches: Branch[] = [
  { id: 1, name: 'Main Downtown', address: '123 Main St, Anytown, USA' },
  { id: 2, name: 'North Suburb', address: '456 North Ave, Suburbia, USA' },
  { id: 3, name: 'Westside Warehouse', address: '789 West Blvd, Industro, USA' },
];
