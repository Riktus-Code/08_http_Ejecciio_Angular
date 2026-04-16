import { Injectable } from '@angular/core';
import { Product } from './product';
import { Observable, of } from 'rxjs';
import { MOCK_PRODUCTS } from './mock-fakestore.data';

@Injectable({
  providedIn: 'root'
})
export class ProductsService {
  private readonly storageKey = 'mock_products';
  private products: Product[] = this.readFromStorage();

  constructor() { }

  getProducts(): Observable<Product[]> {
    return of([...this.products]);
  }

  getProduct(id: number): Observable<Product> {
    const product = this.products.find(p => p.id === id);
    return of(product!);
  }

  addProduct(newProduct: Partial<Product>): Observable<Product> {
    const nextId = this.products.reduce((max, p) => Math.max(max, p.id), 0) + 1;
    const product: Product = {
      id: nextId,
      title: newProduct.title ?? 'Untitled product',
      price: Number(newProduct.price ?? 0),
      category: newProduct.category ?? 'general'
    };
    this.products = [...this.products, product];
    this.saveToStorage();
    return of(product);
  }
  
  updateProduct(id: number, price: number): Observable<Product> {
    const index = this.products.findIndex(p => p.id === id);
    if (index !== -1) {
      this.products[index] = { ...this.products[index], price };
      this.saveToStorage();
    }
    return of(this.products[index]!);
  }

  deleteProduct(id: number): Observable<void> {
    const index = this.products.findIndex(p => p.id === id);
    if (index !== -1) {
      this.products.splice(index, 1);
      this.saveToStorage();
    }
    return of(void 0);
  }

  private readFromStorage(): Product[] {
    const raw = localStorage.getItem(this.storageKey);
    if (!raw) {
      localStorage.setItem(this.storageKey, JSON.stringify(MOCK_PRODUCTS));
      return [...MOCK_PRODUCTS];
    }

    try {
      const parsed = JSON.parse(raw) as Product[];
      return Array.isArray(parsed) && parsed.length ? parsed : [...MOCK_PRODUCTS];
    } catch {
      return [...MOCK_PRODUCTS];
    }
  }

  private saveToStorage(): void {
    localStorage.setItem(this.storageKey, JSON.stringify(this.products));
  }
}
