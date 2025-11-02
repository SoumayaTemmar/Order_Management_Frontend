import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class CmdItemService {

  apiUrl = environment.apiUrl + "/cmd";

  constructor(private http: HttpClient) { }

  public checkItem(id: number):Observable<any>{

    return this.http.patch(`${this.apiUrl}/done/${id}`, {});
  }

  public changeOrderStateToDone(id: number):Observable<any>{
    return this.http.patch(`${this.apiUrl}/terminee/${id}`, {});
  }

  public changeOrderStateToDelivered(id: number):Observable<any>{
    return this.http.patch(`${this.apiUrl}/deliver/${id}`, {});
  }

  public changeOrderStateToEnAttente(id: number):Observable<any>{
    return this.http.patch(`${this.apiUrl}/enAttente/${id}`, {});
  }

  public getDoneOrders(data:{page:number, size:number}):Observable<any>{
    const params = new HttpParams()
    .append("page", data.page.toString())
    .append("size", data.size.toString());

    return this.http.get(`${this.apiUrl}/terminees`, {params});
  }

  public getEnAttenteOrders(data:{page:number, size:number}):Observable<any>{
    const params = new HttpParams()
    .append("page", data.page.toString())
    .append("size", data.size.toString());

    return this.http.get(`${this.apiUrl}/enAttente`, {params});
  }
  public getMonthlySales():Observable<any>{
    return this.http.get(`${this.apiUrl}/history`);
  }
}
