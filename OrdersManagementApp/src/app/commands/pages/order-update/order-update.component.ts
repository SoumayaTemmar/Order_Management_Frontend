import { Component } from '@angular/core';
import { OrderServiceService } from '../../../services/order-service.service';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ProductService } from '../../../services/product.service';

@Component({
  selector: 'app-order-update',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './order-update.component.html',
  styleUrl: './order-update.component.css'
})
export class OrderUpdateComponent {

  order:any;
   // infos and errors
  infoMsg = '';
  errorMsg = '';
  validationErr:any[] = [];

  products: any[] = [];
  page = 0;
  size = 10;
  totalPages = 0;
  totalElements = 0;

  // forms
  clientInfos = new FormGroup({
    clientFullName: new FormControl('', Validators.required),
    tel: new FormControl('', Validators.required),
    date: new FormControl('', Validators.required),
    atelier: new FormControl(false, Validators.required),
  });

  itemsInfos = new FormGroup({
    productName: new FormControl('', Validators.required),
    quantity: new FormControl(1, Validators.required)
  });
  itemUpdateInfo = new FormGroup({
    productName: new FormControl('', Validators.required),
    quantity: new FormControl(1, Validators.required),
    index: new FormControl(0)
  });

  listItems:any[] = [];
  backendListItems:any[] = [];

  unitePrice:number = 0;
  prixA = 0;
  prixM = 0;

  //total
  totalAmount: number = 0;

  constructor(
    private orderService:OrderServiceService,
    private productService:ProductService,
    private route:ActivatedRoute,
    private router: Router
  ){}

  ngOnInit(){
    let id = Number(this.route.snapshot.params['id']);
    this.getById(id);
  }
  onSubmit(){
    let id = this.route.snapshot.params['id'];
    let client = this.clientInfos.value;

    this.orderService.updateOrder(Number(id), {
      clientFullName: client.clientFullName!,
      tel: client.tel!,
      deliveryDate: client.date!,
      atelier: client.atelier!,
      items: this.backendListItems,
      state: "EN_ATTENTE",
      totalPrice: this.totalAmount

    }).subscribe({
      next: (res) => {
        this.infoMsg = res.message;
        setTimeout(()=> {
          this.infoMsg = '';
        },4000);
      },
      error: (err) => {
        this.errorMsg = err.error.error?? '';
        
        if(this.errorMsg === "jwt expiré"){
          console.log("it's an error dude");
          this.router.navigate(["../"]);
        }
        this.validationErr = err.error.validationErrors ?? [];
        setTimeout(()=> {
          this.errorMsg = '';
          this.validationErr = [];
        }, 7000);
      }
    })
  }

  toogleAtelier($event:Event){
    this.totalAmount = 0;
    if(this.clientInfos.value.atelier){
      this.listItems.forEach(item => {
        item.unitPrice = item.pA;
        item.totalPrice = item.quantity * item.unitPrice;
        this.totalAmount = this.totalAmount + item.totalPrice;
      });
      
    }else{
      this.listItems.forEach(item=> {
        item.unitPrice = item.pM;
        item.totalPrice = item.quantity * item.unitPrice;
        this.totalAmount = this.totalAmount + item.totalPrice;
      });
    }
    console.log(this.listItems);

  }
  initLists(items: any[]){
    items.forEach(item => {
      let Q = Math.ceil(item.quantity);
      let unitPrice = this.order.atelier? item.product.priceAtelier : item.product.shopPrice;
      this.prixA = item.product.priceAtelier;
      this.prixM = item.product.shopPrice;

      this.listItems.push({productName: item.product.name, quantity: Q,unitPrice: unitPrice,totalPrice: Q*unitPrice, pA:this.prixA, pM: this.prixM});

      this.backendListItems.push({productName: item.product.name, quantity: Q});
    });
  }

  fillItemInfos(id:number){
    let val = this.listItems[id];
    this.itemUpdateInfo.get('productName')?.setValue(val.productName);
    this.itemUpdateInfo.get('quantity')?.setValue(val.quantity);
    this.itemUpdateInfo.get('index')?.setValue(id);
  }
  updateQuantity(){
    let val = this.itemUpdateInfo.value;
    let i = val.index;
    // sub the old item subTotal
    this.totalAmount = this.totalAmount - Number(this.listItems[i!].totalPrice);

    //update the quantity and the new item subTotal
    this.listItems[i!].quantity = Number(val.quantity!);
    this.listItems[i!].totalPrice = Number(this.listItems[i!].unitPrice) * Math.ceil(this.listItems[i!].quantity);

    // calculate the new total amount
    this.totalAmount = this.totalAmount +Number(this.listItems[i!].totalPrice);
  }

  fillListItems(){
    let data = this.itemsInfos.value;
   
    let Q = Math.ceil(data.quantity!)

    this.listItems.push({productName: data.productName!, quantity:Q, unitPrice: this.unitePrice, totalPrice: this.unitePrice * Q, pA: this.prixA, pM: this.prixM});

    this.backendListItems.push({productName: data.productName!, quantity: Q});

    this.totalAmount = this.totalAmount + this.unitePrice*(Q);
  }

  setPName(productName: string, unitPriceA:number, unitePriceM:number){
    this.unitePrice = this.clientInfos.value.atelier? unitPriceA : unitePriceM;
    this.prixA = unitPriceA;
    this.prixM = unitePriceM;
    this.itemsInfos.get('productName')?.setValue(productName);
  }
  removeItem(index:number){
    let item = this.listItems.splice(index, 1);
    this.backendListItems.splice(index,1);
    this.totalAmount = this.totalAmount - item[0].totalPrice;

  }
  getById(id:number){
    this.orderService.getOrderById(id).subscribe({
      next: (data) => {
        this.order = data;

        this.initLists(this.order.items);
        
        this.clientInfos.patchValue({
          clientFullName: data.clientFullName,
          tel: data.tel,
          date: data.deliveryDate,
          atelier: data.atelier
        });
        this.totalAmount = data.totalPrice;
      },
      error: (err) => {
        this.errorMsg = err.error.error?? '';
        
        if(this.errorMsg === "jwt expiré"){
          console.log("it's an error dude");
          this.router.navigate(["../"]);
        }
      }
    })
  }

  getProducts(){
    this.productService.getAllProducts({
      page: this.page, size: this.size
    }).subscribe({
      next: (res) => {
        this.products = res.content;
        this.totalPages = res.totalPages;
        this.totalElements = res.totalElements;
      },
      error: (err) => {
        console.error(err);
        this.errorMsg = err.error.error?? '';
        
        if(this.errorMsg === "jwt expiré"){
          console.log("it's an error dude");
          this.router.navigate(["../"]);
        }
      }
    });
  }
  range(n: number): number[] {
    return Array.from({ length: n }, (_, i) => i);
  }
  goToPage(p:number){
    this.page = p;
    this.getProducts();
  }
  nextPage(){
    this.page = this.page + 1;
    this.getProducts();
  }

  previousPage(){
    this.page = this.page - 1;
    this.getProducts();
    
  }
}
