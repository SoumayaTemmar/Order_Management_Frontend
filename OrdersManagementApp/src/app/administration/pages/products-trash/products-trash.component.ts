import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ProductService } from '../../../services/product.service';
import { FormsModule } from '@angular/forms';
import { FilterPipe } from "../../../filter.pipe";
import { Router } from '@angular/router';

@Component({
  selector: 'app-products-trash',
  imports: [CommonModule, FormsModule, FilterPipe],
  templateUrl: './products-trash.component.html',
  styleUrl: './products-trash.component.css'
})
export class ProductsTrashComponent {

  page = 0;
  size = 10;
  totalPages = 0;
  totalElements = 0;
  // search variables
  searchTerm = '';
  keyTerm = 'name';

  listProducts:any[] = [];
  constructor(private productService: ProductService, private route: Router) {}

   ngOnInit(){
    this.getAllProducts();
  }

  getAllProducts(){
    this.productService.getTrash({
      page: this.page, size: this.size
    }).subscribe({
      next: (res)=> {
        this.listProducts = res.content;
        this.totalPages = res.totalPages;
        this.totalElements = res.totalElements;
      },
      error: (err)=> {
        console.log(err);
        let errorMsg = err.error.error?? '';
        
        if(errorMsg === "jwt expiré"){
          console.log("it's an error dude");
          this.route.navigate(["../"]);
        }
      }
    });
  }

  DeleteProduct(id:number){
    this.productService.deleteProduct(id).subscribe({
      next:(res)=> {
        this.getAllProducts();
      },
      error: (err) => {
        console.log(err);
        let errorMsg = err.error.error?? '';
        
        if(errorMsg === "jwt expiré"){
          console.log("it's an error dude");
          this.route.navigate(["../"]);
        }
      }
    })
  }

  restoreProduct(id:number){
     this.productService.restoreProduct(id).subscribe({
      next:(res)=> {
        this.getAllProducts();
      },
      error: (err) => {
        console.log(err);
        let errorMsg = err.error.error?? '';
        
        if(errorMsg === "jwt expiré"){
          console.log("it's an error dude");
          this.route.navigate(["../"]);
        }
      }
    })
  }
  range(n: number): number[] {
    return Array.from({ length: n }, (_, i) => i);
  }
  goToPage(p:number){
    this.page = p;
    this.getAllProducts();
  }
  nextPage(){
    this.page = this.page + 1;
    this.getAllProducts();
  }

  previousPage(){
    this.page = this.page - 1;
    this.getAllProducts();
    
  }
}
