import { DatePipe } from '@angular/common';
import { Component, effect, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Cart, CartDetail, CartItem } from './cart.models';
import { CartsService } from './carts.service';

@Component({
  selector: 'app-cart',
  imports: [DatePipe, FormsModule],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css'
})
// Gestiona el flujo completo: buscar carts, crear cart y abrir detalle enriquecido.
export class CartComponent {
  // Usuario seleccionado desde el input.
  userId = signal(1);

  // Listado de carts (se consume con AsyncPipe en plantilla).
  carts = signal<Cart[]>([]);

  // Cart seleccionado con detalle de productos ya enriquecido.
  selectedCartDetail = signal<CartDetail | null>(null);

  // Estado de carga y errores para feedback de UI.
  loadingDetail = signal(false);
  errorMessage = signal('');

  // Usuario para el que se pide la carga de carts.
  private readonly requestedUserId = signal<number | null>(null);

  // Token para forzar recarga aunque el userId pedido sea el mismo.
  private readonly refreshToken = signal(0);

  constructor(private cartsService: CartsService) {
    // Efecto que se dispara al cambiar el userId pedido o el token de refresco.
    effect((onCleanup) => {
      this.refreshToken();

      const requestedUserId = this.requestedUserId();
      if (requestedUserId === null) {
        return;
      }

      this.selectedCartDetail.set(null);
      // Validación básica del userId.
      if (requestedUserId <= 0) {
        this.carts.set([]);
        this.errorMessage.set('El userId debe ser mayor que 0');
        return;
      }

      this.errorMessage.set('');
      // Carga los carts del usuario pedido.
      const subscription = this.cartsService.getCartsByUser(requestedUserId).subscribe({
        next: (carts) => {
          this.carts.set(carts);
        },
        error: () => {
          this.errorMessage.set('No se pudieron cargar los carts');
        }
      });
      // Limpiar la suscripción al cambiar de userId o al destruir el componente.
      onCleanup(() => subscription.unsubscribe());
    });
  }

  // Busca los carts del usuario actual.
  loadUserCarts(): void {
    const currentUserId = this.userId();

    if (currentUserId <= 0) {
      this.errorMessage.set('El userId debe ser mayor que 0');
      return;
    }

    this.errorMessage.set('');
    this.selectedCartDetail.set(null);
    this.requestedUserId.set(currentUserId);
    this.refreshToken.update((value) => value + 1);
  }

  // Crea un cart de ejemplo y recarga el listado.
  createNewCart(): void {
    const currentUserId = this.userId();

    if (currentUserId <= 0) {
      this.errorMessage.set('El userId debe ser mayor que 0');
      return;
    }

    const cartFinal: CartItem[] = [
      { productId: 1, quantity: 1 },
      { productId: 2, quantity: 1 }
    ];

    this.errorMessage.set('');
    this.cartsService.createCart(currentUserId, cartFinal).subscribe({
      next: () => {
        this.loadUserCarts();
      },
      error: () => {
        this.errorMessage.set('No se pudo crear el cart');
      }
    });
  }

  // Dispara la bateria de peticiones al pulsar un cart.
  openCartDetail(cartId: number): void {
    this.loadingDetail.set(true);
    this.errorMessage.set('');

    this.cartsService.getCartDetail(cartId).subscribe({
      next: (detail) => {
        this.selectedCartDetail.set(detail);
        this.loadingDetail.set(false);
      },
      error: () => {
        this.errorMessage.set('No se pudo cargar el detalle del cart');
        this.loadingDetail.set(false);
      }
    });
  }
}
