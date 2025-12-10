import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../../../core/services/product';

@Component({
  selector: 'app-product-form',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './product-form.html',
  styleUrl: './product-form.css',
})
export class ProductForm implements OnInit {
  productForm: FormGroup;
  isEditMode = signal(false);
  productId = signal<number | null>(null);
  isLoading = signal(false);
  selectedImage: File | null = null;

  constructor(
    private fb: FormBuilder,
    private productService: ProductService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.productForm = this.fb.group({
      name: ['', [Validators.required]],
      description: [''],
      price: [0, [Validators.required, Validators.min(0)]],
      cost: [0, [Validators.min(0)]],
      type: ['product', [Validators.required]],
      stock: [0, [Validators.min(0)]],
      low_stock_alert: [5, [Validators.min(0)]]
    });
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode.set(true);
      this.productId.set(+id);
      this.loadProduct(+id);
    }
  }

  loadProduct(id: number): void {
    this.isLoading.set(true);
    this.productService.getProduct(id).subscribe({
      next: (product) => {
        this.productForm.patchValue(product);
        this.isLoading.set(false);
      },
      error: (error) => {
        console.error('Error:', error);
        this.isLoading.set(false);
      }
    });
  }

  onImageSelected(ev: Event) {
    const input = ev.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.selectedImage = input.files[0];
    } else {
      this.selectedImage = null;
    }
  }

  uploadImage() {
    if (!this.productId() || !this.selectedImage) return;
    this.isLoading.set(true);
    this.productService.uploadImage(this.productId()!, this.selectedImage).subscribe({
      next: () => {
        this.isLoading.set(false);
        this.selectedImage = null;
        this.loadProduct(this.productId()!);
      },
      error: (err) => {
        console.error('Error subiendo imagen:', err);
        this.isLoading.set(false);
      }
    });
  }

  onSubmit(): void {
    if (this.productForm.invalid) {
      this.productForm.markAllAsTouched();
      return;
    }

    this.isLoading.set(true);
    const formData = this.productForm.value;

    if (this.isEditMode()) {
      this.productService.updateProduct(this.productId()!, formData).subscribe({
        next: () => {
          this.router.navigate(['/dashboard/products']);
        },
        error: (error) => {
          console.error('Error:', error);
          this.isLoading.set(false);
        }
      });
    } else {
      this.productService.createProduct(formData).subscribe({
        next: () => {
          this.router.navigate(['/dashboard/products']);
        },
        error: (error) => {
          console.error('Error:', error);
          this.isLoading.set(false);
        }
      });
    }
  }

  cancel(): void {
    this.router.navigate(['/dashboard/products']);
  }
}
