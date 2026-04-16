import { Product } from '../product';

// Item minimo que devuelve la API dentro de un cart.
export interface CartItem {
  productId: number;
  quantity: number;
}

// Estructura que devuelve /carts
export interface Cart {
  id: number;
  userId: number;
  date: string;
  products: CartItem[];
}

// Producto enriquecido para mostrar detalle en el panel del cart.
export interface CartProduct extends Product {
  description?: string;
  image?: string;
}

// Item enriquecido tras consultar /products/:id para cada productId del cart.
export interface CartItemDetail {
  productId: number;
  quantity: number;
  product: CartProduct;
}

// Estructura final usada por la UI para pintar detalle completo del cart.
export interface CartDetail {
  id: number;
  userId: number;
  date: string;
  items: CartItemDetail[];
}
