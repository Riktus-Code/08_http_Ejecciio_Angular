import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Cart, CartDetail, CartItem, CartItemDetail, CartProduct } from './cart.models';
import { MOCK_CARTS, MOCK_PRODUCTS } from '../mock-fakestore.data';

@Injectable({
  providedIn: 'root'
})
// Centraliza todas las llamadas HTTP relacionadas con carts.
export class CartsService {
  private readonly cartsStorageKey = 'mock_carts';
  private readonly productsStorageKey = 'mock_products';
  private carts: Cart[] = this.readCartsFromStorage();

  constructor() {}

  // Devuelve todos los carts de un usuario.
  getCartsByUser(userId: number): Observable<Cart[]> {
    return of(this.carts.filter((cart) => cart.userId === userId));
  }

  // Crea un cart para el usuario y productos enviados.
  createCart(userId: number, products: CartItem[]): Observable<Cart> {
    const nextId = this.carts.reduce((max, c) => Math.max(max, c.id), 0) + 1;
    const created: Cart = {
      id: nextId,
      userId,
      date: new Date().toISOString(),
      products
    };

    this.carts = [created, ...this.carts];
    this.saveCartsToStorage();
    return of(created);
  }

  // Carga el cart y enriquece cada item con la info completa del producto.
  getCartDetail(cartId: number): Observable<CartDetail> {
    const cart = this.carts.find((c) => c.id === cartId);
    const products = this.readProductsFromStorage();

    if (!cart) {
      return of({
        id: cartId,
        userId: 0,
        date: new Date().toISOString(),
        items: []
        
      });
    }

    const items: CartItemDetail[] = cart.products.map((item) => {
      const product = products.find((p) => p.id === item.productId);
      const fallbackProduct: CartProduct = {
        id: item.productId,
        title: `Producto ${item.productId}`,
        price: 0,
        category: 'general'
      };

      return {
        productId: item.productId,
        quantity: item.quantity,
        product: product ?? fallbackProduct
      };
    });

    return of({
      id: cart.id,
      userId: cart.userId,
      date: cart.date,
      items
    });
  }

  private readCartsFromStorage(): Cart[] {
    const raw = localStorage.getItem(this.cartsStorageKey);
    if (!raw) {
      localStorage.setItem(this.cartsStorageKey, JSON.stringify(MOCK_CARTS));
      return [...MOCK_CARTS];
    }

    try {
      const parsed = JSON.parse(raw) as Cart[];
      return Array.isArray(parsed) ? parsed : [...MOCK_CARTS];
    } catch {
      return [...MOCK_CARTS];
    }
  }

  private saveCartsToStorage(): void {
    localStorage.setItem(this.cartsStorageKey, JSON.stringify(this.carts));
  }

  private readProductsFromStorage(): CartProduct[] {
    const raw = localStorage.getItem(this.productsStorageKey);
    if (!raw) {
      localStorage.setItem(this.productsStorageKey, JSON.stringify(MOCK_PRODUCTS));
      return [...MOCK_PRODUCTS];
    }

    try {
      const parsed = JSON.parse(raw) as CartProduct[];
      return Array.isArray(parsed) ? parsed : [...MOCK_PRODUCTS];
    } catch {
      return [...MOCK_PRODUCTS];
    }
  }
}
