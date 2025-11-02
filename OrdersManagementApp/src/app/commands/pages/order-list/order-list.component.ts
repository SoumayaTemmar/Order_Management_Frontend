import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { OrderServiceService } from '../../../services/order-service.service';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { FilterPipe } from "../../../filter.pipe";

@Component({
  selector: 'app-order-list',
  imports: [CommonModule, RouterModule, FormsModule, FilterPipe],
  templateUrl: './order-list.component.html',
  styleUrl: './order-list.component.css'
})
export class OrderListComponent {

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
    this.orderService.getAllOrders({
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
  softDeleteOrder(id:number){
    this.orderService.softDeleteOrder(id).subscribe({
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
