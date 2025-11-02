import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ProductRequest } from '../models/product-request';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  API_URL = environment.apiUrl +'/products';

  constructor(private http: HttpClient) {}

  public getAllProducts(data: {page: number, size: number}):Observable<any> {
    const params = new HttpParams()
    .append('page', data.page.toString())
    .append('size', data.size.toString());

    return this.http.get(`${this.API_URL}/all`, {params});
  }

  public getTrash(data: {page: number, size: number}):Observable<any> {
    const params = new HttpParams()
    .append('page', data.page.toString())
    .append('size', data.size.toString());

    return this.http.get(`${this.API_URL}/trash/all`, {params});
  }

  public getById(id:number):Observable<any>{
    return this.http.get(`${this.API_URL}/${id}`);
  }

  //delete restore and softDelete

  public deleteProduct(id:number):Observable<any>{
    return this.http.delete(`${this.API_URL}/delete/${id}`);
  }

  public restoreProduct(id:number):Observable<any>{
    return this.http.patch(`${this.API_URL}/trash/restore/${id}`,{});
  }

  public softDeleteProduct(id:number):Observable<any>{
    return this.http.patch(`${this.API_URL}/delete/soft/${id}`,{});
  }
  //add and update

  public addProduct(data: FormData):Observable<any>{
    return this.http.post(`${this.API_URL}/add`, data);
  }

  public updateProduct(id:number, data: FormData):Observable<any>{
    return this.http.put(`${this.API_URL}/update/${id}`, data);
  }

}
