import { Component, OnInit, OnDestroy, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, NavigationEnd } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ProductService, Product } from '../../../core/services/product';
import { AuthService } from '../../../core/services/auth';
import { filter, Subscription } from 'rxjs';

@Component({
  selector: 'app-product-list',
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList implements OnInit, OnDestroy {
  products = signal<Product[]>([]);
  isLoading = signal(true);
  selectedProduct = signal<Product | null>(null);
  adjustmentQuantity = 0;
  adjustmentOperation: 'add' | 'subtract' | 'set' = 'add';
  showAdjustModal = signal(false);
  private routerSubscription?: Subscription;
  
  // Filtros
  typeFilter = signal<string>('');
  activeFilter = signal<string>('');
  searchFilter = signal<string>('');
  private searchTimeout?: any;

  constructor(
    private productService: ProductService,
    private router: Router
    , public authService: AuthService
  ) {}

  ngOnInit(): void {
    this.loadProducts();
    
    // Recargar productos cuando se navega de vuelta a esta ruta
    this.routerSubscription = this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe((event: any) => {
        if (event.url.includes('/dashboard/products') && !event.url.includes('/new') && !event.url.includes('/edit')) {
          this.loadProducts();
        }
      });
  }

  ngOnDestroy(): void {
    this.routerSubscription?.unsubscribe();
  }

  loadProducts(): void {
    this.isLoading.set(true);
    
    // Construir parámetros de búsqueda
    const params: any = {};
    if (this.typeFilter()) params.type = this.typeFilter();
    if (this.activeFilter()) params.active = this.activeFilter();
    if (this.searchFilter()) params.search = this.searchFilter();
    
    this.productService.getProducts(params).subscribe({
      next: (response) => {
        // La respuesta tiene estructura: {success: true, data: {data: [...], total: N}}
        const productsArray = response.data?.data || response.data || response;
        this.products.set(Array.isArray(productsArray) ? productsArray : []);
        this.isLoading.set(false);
      },
      error: (error) => {
        console.error('Error loading products:', error);
        this.isLoading.set(false);
      }
    });
  }

  onTypeChange(event: Event): void {
    const target = event.target as HTMLSelectElement;
    this.typeFilter.set(target.value);
    this.loadProducts();
  }

  onActiveChange(event: Event): void {
    const target = event.target as HTMLSelectElement;
    this.activeFilter.set(target.value);
    this.loadProducts();
  }

  onSearchChange(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.searchFilter.set(target.value);
    
    // Debounce para no hacer requests en cada tecla
    if (this.searchTimeout) {
      clearTimeout(this.searchTimeout);
    }
    this.searchTimeout = setTimeout(() => {
      this.loadProducts();
    }, 500);
  }

  clearFilters(): void {
    this.typeFilter.set('');
    this.activeFilter.set('');
    this.searchFilter.set('');
    this.loadProducts();
  }

  deleteProduct(id: number): void {
    if (confirm('¿Estás seguro de eliminar este producto/servicio?')) {
      this.productService.deleteProduct(id).subscribe({
        next: () => {
          this.loadProducts();
        },
        error: (error) => {
          console.error('Error deleting product:', error);
          alert('Error al eliminar el producto');
        }
      });
    }
  }

  openAdjustModal(product: Product): void {
    this.selectedProduct.set(product);
    this.adjustmentQuantity = 0;
    this.adjustmentOperation = 'add';
    this.showAdjustModal.set(true);
  }

  closeAdjustModal(): void {
    this.showAdjustModal.set(false);
    this.selectedProduct.set(null);
  }

  adjustStock(): void {
    const product = this.selectedProduct();
    if (!product) return;

    this.productService.adjustStock(
      product.id,
      this.adjustmentQuantity,
      this.adjustmentOperation
    ).subscribe({
      next: () => {
        this.loadProducts();
        this.closeAdjustModal();
        alert('Stock ajustado exitosamente');
      },
      error: (error) => {
        console.error('Error adjusting stock:', error);
        alert('Error al ajustar el stock');
      }
    });
  }
}
