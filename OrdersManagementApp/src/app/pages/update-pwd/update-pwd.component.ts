import { Component } from '@angular/core';
import { NavBarComponent } from "../../components/nav-bar/nav-bar.component";
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { UserService } from '../../services/user.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-update-pwd',
  imports: [NavBarComponent, ReactiveFormsModule,CommonModule],
  templateUrl: './update-pwd.component.html',
  styleUrl: './update-pwd.component.css'
})
export class UpdatePwdComponent {

  updatePwd = new FormGroup({
    oldPassword: new FormControl('', Validators.required),
    newPassword: new FormControl('', Validators.required)
  });

  infoMsg = '';
  errorMsg = '';
  validationErr: any[] = [];
  count = 5;

  constructor(private userService: UserService, private router: Router){}

  onSubmit(){
    this.userService.UpdatePwd({
      oldPassword: this.updatePwd.value.oldPassword!,
      newPassword: this.updatePwd.value.newPassword!
    }).subscribe({
      next: (res) => {
        this.infoMsg = res.message + ', vous serez rediregier ver la page de connexion dans ';
        let intervalId = setInterval(()=> {
          this.count--;
          if(this.count === 0){
            clearInterval(intervalId);
            this.router.navigate(['/']);
          }

        }, 1000);
      },
      error: (err) => {
        this.errorMsg = err.error.error?? '';
        
        if(this.errorMsg === "jwt expiré"){
          console.log("it's an error dude");
          this.router.navigate(["../"]);
        }
        this.validationErr = err.error.validationErrors ?? [];
        setTimeout(() => {
          this.errorMsg = '';
          this.validationErr = [];
        },7000);
      }
    })
  }

}
