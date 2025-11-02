import { Component } from '@angular/core';
import { OrderServiceService } from '../../../services/order-service.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FilterPipe } from "../../../filter.pipe";
import { Router } from '@angular/router';

@Component({
  selector: 'app-order-trash',
  imports: [CommonModule, FormsModule, FilterPipe],
  templateUrl: './order-trash.component.html',
  styleUrl: './order-trash.component.css'
})
export class OrderTrashComponent {
  listOrders: any[] = [];
  page = 0;
  size = 10;
  totalPages = 0;
  totalElements = 0;
  // search variables
  searchTerm = '';
  keyTerm = 'clientFullName';
  
  constructor(private orderService: OrderServiceService, private route: Router){}
  ngOnInit(){
    this.getAllOrders();
  }

  getAllOrders(){
    this.orderService.getOrdersTrash({
      page: this.page, size: this.size
    }).subscribe({
      next: (res) => {
        this.listOrders = res.content;
        this.totalElements = res.totalElements;
        this.totalPages = res.totalPages;
      },
      error: (err) => {
        let errorMsg = err.error.error?? '';
        
        if(errorMsg === "jwt expiré"){
          console.log("it's an error dude");
          this.route.navigate(["../"]);
        }
      }
    });

  }
  DeleteOrder(id:number){
    this.orderService.DeleteOrder(id).subscribe({
      next: (res) => {
        this.getAllOrders();
      },
      error: (err) => {
        let errorMsg = err.error.error?? '';
        
        if(errorMsg === "jwt expiré"){
          console.log("it's an error dude");
          this.route.navigate(["../"]);
        }
      }
    })
  }
  restoreOrder(id:number){
    this.orderService.restoreOrder(id).subscribe({
      next: (res) => {
        this.getAllOrders();
      },
      error: (err) => {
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
    this.getAllOrders();
  }
  nextPage(){
    this.page = this.page + 1;
    this.getAllOrders();
  }

  previousPage(){
    this.page = this.page - 1;
    this.getAllOrders();
    
  }

}
