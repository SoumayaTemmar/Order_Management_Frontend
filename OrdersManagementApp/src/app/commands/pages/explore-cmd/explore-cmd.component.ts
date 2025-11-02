import { Component } from '@angular/core';
import { OrderServiceService } from '../../../services/order-service.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-explore-cmd',
  imports: [],
  templateUrl: './explore-cmd.component.html',
  styleUrl: './explore-cmd.component.css'
})
export class ExploreCmdComponent {

  order: any;
  errMsg = '';
  constructor(
    private orderService: OrderServiceService,
    private route: ActivatedRoute,
    private router: Router
  ) {}
  
  ngOnInit(){
    let id = this.route.snapshot.params['id'];
    this.getOrderById(Number(id));
  }

  getOrderById(id: number){
    this.orderService.getOrderById(id).subscribe({
      next: (data) => {
        this.order = data;
      },
      error: (err) => {
        this.errMsg = err.error.error??'';
        
        if(this.errMsg === "jwt expiré"){
          console.log("it's an error dude");
          this.router.navigate(["../"]);
        }
      }
    })
  }
}
