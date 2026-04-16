import { Product } from './product';
import { Cart } from './cart/cart.models';

export const MOCK_PRODUCTS: Product[] = [
  { id: 1, title: 'Fjallraven Backpack', price: 109.95, category: 'bags' },
  { id: 2, title: 'Mens Casual Premium T-Shirt', price: 22.3, category: 'mens clothing' },
  { id: 3, title: 'Mens Cotton Jacket', price: 55.99, category: 'mens clothing' },
  { id: 4, title: 'Mens Casual Slim Fit', price: 15.99, category: 'mens clothing' },
  { id: 5, title: 'John Hardy Bracelet', price: 695, category: 'jewelery' },
  { id: 6, title: 'Solid Gold Petite Micropave', price: 168, category: 'jewelery' },
  { id: 7, title: 'WD 2TB External Hard Drive', price: 64, category: 'electronics' },
  { id: 8, title: 'SanDisk SSD PLUS 1TB', price: 109, category: 'electronics' },
  { id: 9, title: 'Acer SB220Q Monitor', price: 599, category: 'electronics' },
  { id: 10, title: 'BIYLACLESEN Snowboard Jacket', price: 56.99, category: 'womens clothing' }
];

export const MOCK_CARTS: Cart[] = [
  {
    id: 1,
    userId: 1,
    date: '2026-01-10T10:00:00.000Z',
    products: [
      { productId: 1, quantity: 1 },
      { productId: 2, quantity: 2 }
    ]
  },
  {
    id: 2,
    userId: 1,
    date: '2026-02-12T10:00:00.000Z',
    products: [
      { productId: 5, quantity: 1 },
      { productId: 7, quantity: 1 }
    ]
  },
  {
    id: 3,
    userId: 2,
    date: '2026-03-01T10:00:00.000Z',
    products: [
      { productId: 3, quantity: 1 },
      { productId: 8, quantity: 1 }
    ]
  }
];
