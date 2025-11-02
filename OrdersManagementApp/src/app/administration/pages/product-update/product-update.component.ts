import { Component } from '@angular/core';
import { ProductService } from '../../../services/product.service';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Route, Router } from '@angular/router';

@Component({
  selector: 'app-product-update',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './product-update.component.html',
  styleUrl: './product-update.component.css'
})
export class ProductUpdateComponent {

  newProduct = new FormGroup({
    name: new FormControl('', Validators.required),
    priceAtelier: new FormControl('', Validators.required),
    shopPrice: new FormControl('', Validators.required)
  
  });

  selectedFile!: File;
  image = '';
  infoMsg = '';
  errorMsg = '';
  validationError: any[] = [];

  constructor(
    private productService: ProductService,
    private route: ActivatedRoute,
    private router: Router
  ){}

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

  ngOnInit(){
    let id = Number(this.route.snapshot.params['id']);
    this.getById(id);
  }

  getById(id:number){
    this.productService.getById(id).subscribe({
      next: (res) => {
        this.image = res.image;
        this.newProduct.patchValue({
          name: res.name,
          priceAtelier: res.priceAtelier,
          shopPrice: res.shopPrice
        });
      },
      error: (err)=> {
        this.errorMsg = err.error.error?? '';
        if(this.errorMsg === "jwt expiré"){
          console.log("it's an error dude");
          this.router.navigate(["../"]);
        }
      }
    })
  }

  
  onSubmit(){

    let data = this.newProduct.value;
    let id = Number(this.route.snapshot.params['id']);
    let formData = new FormData()
    formData.append('name', data.name!);
    formData.append('priceAtelier', data.priceAtelier!);
    formData.append('shopPrice', data.shopPrice!);

    if(this.selectedFile){
      formData.append('image', this.selectedFile);
    }

    
    this.productService.updateProduct(id, formData).subscribe({
      next: (res) => {
        console.log(res);
        this.infoMsg = res.message;
        setTimeout(()=> {
          this.infoMsg = '';
        }, 4000);
      },
      error: (err)=> {
        console.log(err);
        this.errorMsg = err.error.error?? '';
        
        if(this.errorMsg === "jwt expiré"){
          console.log("it's an error dude");
          this.router.navigate(["../"]);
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
