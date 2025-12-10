import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService, Product } from '../../../core/services/product';
import { PatientService, Patient } from '../../../core/services/patient';
import { SaleService, SaleItem } from '../../../core/services/sale';

@Component({
  selector: 'app-pos-sale',
  imports: [CommonModule, FormsModule],
  templateUrl: './pos-sale.html',
  styleUrl: './pos-sale.css',
})
export class PosSale implements OnInit {
  products = signal<Product[]>([]);
  patients = signal<Patient[]>([]);
  cart = signal<SaleItem[]>([]);
  selectedPatientId: number | null = null;
  paymentMethod = 'cash';
  notes = '';
  isProcessing = signal(false);

  constructor(
    private productService: ProductService,
    private patientService: PatientService,
    private saleService: SaleService
  ) {}

  ngOnInit(): void {
    this.loadProducts();
    this.loadPatients();
  }

  loadProducts(): void {
    this.productService.getProducts().subscribe({
      next: (response: any) => {
        console.log('Productos cargados:', response);
        // La respuesta tiene estructura: {success: true, data: {data: [...], total: N}}
        const productsArray = response.data?.data || response.data || response;
        console.log('Productos procesados:', productsArray);
        this.products.set(Array.isArray(productsArray) ? productsArray : []);
      },
      error: (error) => {
        console.error('Error al cargar productos:', error);
      }
    });
  }

  loadPatients(): void {
    this.patientService.getPatients().subscribe({
      next: (response: any) => {
        console.log('Pacientes cargados:', response);
        // La respuesta tiene estructura: {success: true, data: {data: [...], total: N}}
        const patientsArray = response.data?.data || response.data || response;
        console.log('Pacientes procesados:', patientsArray);
        this.patients.set(Array.isArray(patientsArray) ? patientsArray : []);
      },
      error: (error) => {
        console.error('Error al cargar pacientes:', error);
      }
    });
  }

  addToCart(product: Product): void {
    const currentCart = this.cart();
    const existingItem = currentCart.find(item => item.product_id === product.id);

    if (existingItem) {
      existingItem.quantity++;
    } else {
      currentCart.push({
        product_id: product.id,
        quantity: 1,
        price: Number(product.price) // Convertir a número
      });
    }
    this.cart.set([...currentCart]);
  }

  removeFromCart(productId: number): void {
    this.cart.set(this.cart().filter(item => item.product_id !== productId));
  }

  updateQuantity(productId: number, quantity: number): void {
    const currentCart = this.cart();
    const item = currentCart.find(i => i.product_id === productId);
    if (item && quantity > 0) {
      item.quantity = quantity;
      this.cart.set([...currentCart]);
    }
  }

  getProductName(productId: number): string {
    return this.products().find(p => p.id === productId)?.name || '';
  }

  calculateTotal(): number {
    return this.cart().reduce((sum, item) => sum + (item.price * item.quantity), 0);
  }

  processSale(): void {
    if (this.cart().length === 0) {
      alert('El carrito está vacío');
      return;
    }

    this.isProcessing.set(true);
    this.saleService.createSale({
      patient_id: this.selectedPatientId || undefined,
      payment_method: this.paymentMethod,
      notes: this.notes || undefined,
      items: this.cart()
    }).subscribe({
      next: (sale) => {
        alert(`Venta procesada exitosamente. Total: $${sale.total.toFixed(2)}`);
        this.cart.set([]);
        this.selectedPatientId = null;
        this.notes = '';
        this.isProcessing.set(false);
      },
      error: (error) => {
        console.error('Error:', error);
        alert('Error al procesar la venta');
        this.isProcessing.set(false);
      }
    });
  }
}
