import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-auth',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './auth.component.html',
  styleUrl: './auth.component.css'
})
export class AuthComponent {

  auth = new FormGroup({
    username: new FormControl("", Validators.required),
    password: new FormControl("", Validators.required)
  });

  errMsg = '';
  validationError: any[] = [];

  constructor( private authService: AuthService, private router: Router){}

  OnSubmit(){
    let data = this.auth.value;

    this.authService.logIn({
      username: data.username!,
      password: data.password!
    }).subscribe({
      next: (res) => {
        let token = res.token;
        let roles = res.roles;
        
        sessionStorage.setItem("token", token);
        sessionStorage.setItem("roles",JSON.stringify(roles));

        this.router.navigate(['/home']);
      },
      error: (err)=> {
        this.errMsg = err.error.businessErrorDescription?? '';
        this.validationError = err.error.validationErrors ?? [];
        setTimeout(()=>{
          this.errMsg = '';
          this.validationError = [];
        }, 4000);

      }
    })
  }
}
