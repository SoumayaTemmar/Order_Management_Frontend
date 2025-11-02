import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { UserRequest } from '../models/user-request';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private apiUrl = environment.apiUrl + "/auth";

  constructor(private http: HttpClient) { }

  public logIn(data:{username: string, password: string}):Observable<any>{
    return this.http.post(`${this.apiUrl}/login`, data);
  }

  public register(data: UserRequest):Observable<any>{
    return this.http.post(`${this.apiUrl}/register`, data);
  }
}
