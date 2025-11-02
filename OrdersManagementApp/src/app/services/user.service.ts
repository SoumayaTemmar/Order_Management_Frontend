import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { UserRequest } from '../models/user-request';
import { UserUpdateRequest } from '../models/user-update-request';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  apiurl = environment.apiUrl +"/user";

  constructor(private http: HttpClient) { }

  //get methods

  public getAllUsers(data: {page: number, size: number}): Observable<any>{
    let params = new HttpParams()
    .append("page", data.page.toString())
    .append("size", data.size.toString())

    return this.http.get(`${this.apiurl}/all`, {params});
  }

  public getTrash(data: {page: number, size: number}):Observable<any>{

    let params = new HttpParams()
    .append("page", data.page.toString())
    .append("size", data.size.toString())

    return this.http.get(`${this.apiurl}/trash`, {params});
  }

  public getById(id: number):Observable<any>{
    return this.http.get(`${this.apiurl}/${id}`);
  }

  // soft delete and restore
  public softDeleteUser(id: number):Observable<any>{
    return this.http.patch(`${this.apiurl}/delete/soft/${id}`, {});
  }

  public restoreUser(id: number):Observable<any>{
    return this.http.patch(`${this.apiurl}/trash/restore/${id}`, {});
  }

  // delete permanently
  public delteUser(id: number):Observable<any>{
    return this.http.delete(`${this.apiurl}/delete/${id}`);
  }

  //update user
  public UpdateUser(data: UserUpdateRequest, id: number):Observable<any>{
    return this.http.put(`${this.apiurl}/update/${id}`, data);
  }

  // update password
  public UpdatePwd(data: {oldPassword: string, newPassword: string}):Observable<any>{
    return this.http.patch(`${this.apiurl}/password/update`, data);
  }
}
