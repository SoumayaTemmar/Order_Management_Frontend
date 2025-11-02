import { Component } from '@angular/core';
import { CmdItemService } from '../../../services/cmd-item.service';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { BaseChartDirective } from "ng2-charts";
import { ChartConfiguration } from 'chart.js';

@Component({
  selector: 'app-orders-delivered',
  imports: [CommonModule, RouterModule, BaseChartDirective],
  templateUrl: './orders-delivered.component.html',
  styleUrl: './orders-delivered.component.css'
})
export class OrdersDeliveredComponent {
  listOrders: any[] = [];
  labels: any[] = [];
  data: any[] = [];

  barChartOptions: ChartConfiguration['options'] = {
    responsive: true,
    plugins: {
      legend: { display: true },
      title: { display: true, text: 'Ventes Mensuelles' },
    },
  };

  barChartData: ChartConfiguration['data'] = {
    labels: this.labels,
    datasets: [
      {
        data: this.data,
        label: 'Ventes (DA)',
        backgroundColor: 'rgba(54, 162, 235, 0.6)',
      },
    ],
  };

  constructor(private cmdService: CmdItemService, private route: Router){}
  ngOnInit(){
    this.getAllOrders();
  }

  getAllOrders(){
    this.cmdService.getMonthlySales().subscribe({
      next: (res) => {
        this.listOrders = res;
        this.getLabelsAndData(this.listOrders);
      },
      error: (err) => {
        console.log(err);
        let errorMsg = err.error.error?? '';
        
        if(errorMsg === "jwt expiré"){
          console.log("it's an error dude");
          this.route.navigate(["../"]);
        }
      }
    });

  }
  getLabelsAndData(listData: any[]){
    listData.forEach((d)=> {
      this.labels.push(d.month);
      this.data.push(d.totalSales);
    })
  }

}
