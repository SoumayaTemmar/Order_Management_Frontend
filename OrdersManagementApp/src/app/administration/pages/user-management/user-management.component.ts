import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-user-management',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './user-management.component.html',
  styleUrl: './user-management.component.css'
})
export class UserManagementComponent {

  infoMsg = '';
  errMsg = '';
  validationErr: any[] = [];
  
  newUser = new FormGroup({
    firstName: new FormControl('', Validators.required),
    lastName: new FormControl('', Validators.required),
    username: new FormControl('', Validators.required),
    tel: new FormControl('', Validators.required),
    role: new FormControl('', Validators.required)
  });

  constructor(private authService:AuthService, private route: Router){}

  onSubmit(){
    let data = this.newUser.value;
    this.authService.register({
      firstName: data.firstName!,
      lastName: data.lastName!,
      username: data.username!,
      roles: [data.role]!,
      tel: data.tel!,
      password: "user1234G*"
    }).subscribe({
      next: (res) => {
        console.log(res);
        this.infoMsg = res.message;
        setTimeout(()=> {
          this.infoMsg = '';
        }, 4000);
      },
      error: (err)=> {
        this.errMsg = err.error.error?? '';
        
        if(this.errMsg === "jwt expiré"){
          console.log("it's an error dude");
          this.route.navigate(["../"]);
        }
        this.validationErr = err.error.validationErrors ?? [];
         setTimeout(()=> {
          this.errMsg = '';
          this.validationErr = [];
        }, 7000);
      }
    })
  }

}
