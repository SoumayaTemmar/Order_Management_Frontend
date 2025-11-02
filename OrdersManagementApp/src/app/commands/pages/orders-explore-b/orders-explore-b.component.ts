import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { CmdItemService } from '../../../services/cmd-item.service';
import { OrderServiceService } from '../../../services/order-service.service';

@Component({
  selector: 'app-orders-explore-b',
  imports: [CommonModule, RouterModule],
  templateUrl: './orders-explore-b.component.html',
  styleUrl: './orders-explore-b.component.css'
})
export class OrdersExploreBComponent {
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
    })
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
  terminateOrder(){
    let id = this.route.snapshot.params['id'];
    this.cmdService.changeOrderStateToDone(Number(id)).subscribe({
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
    });
  }
}
