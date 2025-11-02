import { Component } from '@angular/core';
import { OrderServiceService } from '../../../services/order-service.service';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { CmdItemService } from '../../../services/cmd-item.service';
import { FormsModule } from '@angular/forms';
import { FilterPipe } from "../../../filter.pipe";

@Component({
  selector: 'app-orders-list-b',
  imports: [CommonModule, RouterModule, FormsModule, FilterPipe],
  templateUrl: './orders-list-b.component.html',
  styleUrl: './orders-list-b.component.css'
})
export class OrdersListBComponent {

  listOrders: any[] = [];
  page = 0;
  size = 10;
  totalPages = 0;
  totalElements = 0;
  // search variables
  searchTerm = '';
  keyTerm = 'clientFullName';
  
  constructor(private cmdService: CmdItemService, private route: Router){}
  ngOnInit(){
    this.getAllOrders();
  }

  getAllOrders(){
    this.cmdService.getEnAttenteOrders({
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
