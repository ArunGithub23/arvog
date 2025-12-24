import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { ProductService } from '../../../core/api/product.service';
import { Product } from '../../../core/model/auth.model';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: '<div></div>',
  styles: ['']
})
export class ProductFormComponent {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private productService = inject(ProductService);

  form = this.fb.group({
    name: ['', Validators.required],
    price: [0, [Validators.required, Validators.min(0)]],
    stock: [0, [Validators.required, Validators.min(0)]],
    description: ['']
  });

  isEdit = false;
  isLoading = false;

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEdit = true;
      this.loadProduct(id);
    }
  }

  loadProduct(id: string) {
    this.productService.getProduct(id).subscribe(product => {
      this.form.patchValue(product);
    });
  }

  onSubmit() {
    if (this.form.valid) {
      this.isLoading = true;
      const productData = this.form.value as Product;
      
      const request = this.isEdit 
        ? this.productService.updateProduct(this.route.snapshot.paramMap.get('id')!, productData)
        : this.productService.createProduct(productData);

      request.subscribe({
        next: () => this.router.navigate(['/products']),
        error: () => this.isLoading = false
      });
    }
  }
}
