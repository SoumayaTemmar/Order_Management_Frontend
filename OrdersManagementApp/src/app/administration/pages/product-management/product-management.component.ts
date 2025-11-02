import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ProductService } from '../../../services/product.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-product-management',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './product-management.component.html',
  styleUrl: './product-management.component.css'
})
export class ProductManagementComponent {

  newProduct = new FormGroup({
    name: new FormControl('', Validators.required),
    priceAtelier: new FormControl('', Validators.required),
    shopPrice: new FormControl('', Validators.required)
  });

  selectedFile!: File;
  infoMsg = '';
  errorMsg = '';
  validationError: any[] = [];

  constructor(private productService: ProductService, private route: Router){}

  // add this property to store the preview
  previewUrl: string | ArrayBuffer | null = null;

  onFileSelected(event: Event) {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (file) {
      this.selectedFile = file;

      //preview
      const reader = new FileReader();
      reader.onload = () => {
        this.previewUrl = reader.result; // this will hold the image data URL
      };
      reader.readAsDataURL(file); // convert file to Base64
    }
  }


  onSubmit(){

    let data = this.newProduct.value;
    let formData = new FormData()
    formData.append('name', data.name!);
    formData.append('priceAtelier', data.priceAtelier!);
    formData.append('shopPrice', data.shopPrice!);

    if(this.selectedFile){
      formData.append('image', this.selectedFile);
    }

    this.productService.addProduct(formData).subscribe({
      next: (res) => {
        this.infoMsg = res.message;
        setTimeout(()=> {
          this.infoMsg = '';
        }, 4000);
      },
      error: (err)=> {
        
        this.errorMsg = err.error.error?? '';
        // checks for token expiration
        if(this.errorMsg === "jwt expiré"){
          console.log("it's an error dude");
          this.route.navigate(["../"]);
        }
        this.validationError = err.error.validationErrors ?? [];

        setTimeout(()=> {
          this.errorMsg = '';
          this.validationError = [];
        }, 6000);
      
      }
    })
  }
}
