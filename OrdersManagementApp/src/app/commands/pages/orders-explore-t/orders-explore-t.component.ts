import { Component } from '@angular/core';
import { CmdItemService } from '../../../services/cmd-item.service';
import { ActivatedRoute, Router } from '@angular/router';
import { OrderServiceService } from '../../../services/order-service.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-orders-explore-t',
  imports: [CommonModule],
  templateUrl: './orders-explore-t.component.html',
  styleUrl: './orders-explore-t.component.css'
})
export class OrdersExploreTComponent {

    order: any;
    termine: boolean = false;
  
    infoMsg = '';
    errorMsg = '';
  
    constructor(
      private cmdService: CmdItemService,
      private route: ActivatedRoute,
      private orderService: OrderServiceService,
      private router: Router
    ){}
  
    ngOnInit(){
      let id = this.route.snapshot.params['id'];
      this.getOrderById(Number(id));
  
    }
  
    updateTermine(){
      const items = this.order.items;
      let i = 0;
      let doneI = true;
      while(i < items.length){
        doneI = doneI && items[i].done;
        i = i + 1;
      }
      this.termine = doneI;
    }
    getOrderById(id: number){
      this.orderService.getOrderById(id).subscribe({
        next: (res) => {
          this.order = res;
          this.updateTermine();
        },
        error: (err) => {
          console.log(err);
          let errorMsg = err.error.error?? '';
        
          if(errorMsg === "jwt expiré"){
            console.log("it's an error dude");
            this.router.navigate(["../"]);
          }
        }
      });
    }
    setCheck($event: Event, id:number){
  
      const input = $event.target as HTMLInputElement;
      const checked = input.checked;
  
      this.order.items.find((i: any) => i.id === id)!.done = checked;
  
      this.cmdService.checkItem(id).subscribe({
        next: (res) => {
          this.updateTermine();
          this.checkOrderState();
          
        },
        error: (err)=> {
          console.log(err);
          let errorMsg = err.error.error?? '';
        
          if(errorMsg === "jwt expiré"){
            console.log("it's an error dude");
            this.router.navigate(["../"]);
          }
        }
      })
    }
  
    checkOrderState(){
      if(!this.termine && this.order.state == 'TERMINEE'){
        this.cmdService.changeOrderStateToEnAttente(this.order.id).subscribe({
          next: (res) => {
            this.infoMsg = res.message;
            this.getOrderById(this.order.id);
            setTimeout(()=> {
              this.infoMsg = '';
            }, 4000);
          },
          error: (err) => {
            
            this.errorMsg = err.error.error?? '';
        
            if(this.errorMsg === "jwt expiré"){
              console.log("it's an error dude");
              this.router.navigate(["../"]);
            }
            setTimeout(()=> {
              this.errorMsg = '';
            }, 7000);
            
          }
        });
      }
  
    }
  
    deliverOrder(){
       let id = this.route.snapshot.params['id'];
      this.cmdService.changeOrderStateToDelivered(Number(id)).subscribe({
        next: (res) => {
          this.infoMsg = res.message;
          this.getOrderById(id);
          setTimeout(()=> {
            this.infoMsg = '';
          }, 4000);
        },
        error: (err)=> {
          this.errorMsg = err.error.error?? '';
        
          if(this.errorMsg === "jwt expiré"){
            console.log("it's an error dude");
            this.router.navigate(["../"]);
          }
          setTimeout(()=> {
            this.errorMsg = '';
          }, 7000);
        }
      })
    }
}
