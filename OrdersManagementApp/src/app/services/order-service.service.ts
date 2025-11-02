import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { OrderRequest } from '../models/order-request';
import { OrderUpdateReq } from '../models/order-update-req';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class OrderServiceService {

  apiUrl = environment.apiUrl +"/orders";
  constructor(private http: HttpClient) {}


  // get all, get by id, get trash
  public getAllOrders(data: {page: number, size: number}):Observable<any>{

    let params = new HttpParams()
    .append('page', data.page.toString())
    .append('size', data.size.toString())

    return this.http.get(`${this.apiUrl}/all`,{params});
  }

  public getOrderById(id: number):Observable<any>{
    return this.http.get(`${this.apiUrl}/${id}`);
  }

  public getOrdersTrash(data: {page: number, size: number}):Observable<any>{

    let params = new HttpParams()
    .append('page', data.page.toString())
    .append('size', data.size.toString())

    return this.http.get(`${this.apiUrl}/trash/all`,{params});
  }

  //add , update
  public addOrder(data: OrderRequest):Observable<any>{
    return this.http.post(`${this.apiUrl}/add`, data);
  }

  public updateOrder(id: number, data: OrderUpdateReq):Observable<any>{
    return this.http.put(`${this.apiUrl}/update/${id}`, data);
  }

  // delete(soft & permanent) and restore

  public softDeleteOrder(id:number):Observable<any>{
    return this.http.patch(`${this.apiUrl}/delete/soft/${id}`,{});
  }

  public DeleteOrder(id:number):Observable<any>{
    return this.http.delete(`${this.apiUrl}/delete/${id}`);
  }

  public restoreOrder(id:number):Observable<any>{
    return this.http.patch(`${this.apiUrl}/trash/restore/${id}`,{});
  }
}
