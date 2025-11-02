import { Component } from '@angular/core';
import { UserService } from '../../../services/user.service';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-user-update',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './user-update.component.html',
  styleUrl: './user-update.component.css'
})
export class UserUpdateComponent {

  user: any;
  newUser = new FormGroup({
    firstName: new FormControl('', Validators.required),
    lastName: new FormControl('', Validators.required),
    username: new FormControl('', Validators.required),
    tel: new FormControl('', Validators.required),
    role: new FormControl('', Validators.required)
  });

  infoMsg = '';
  errMsg = '';
  validationErr:any[] = [];
  constructor(
    private userservice: UserService,
    private route: ActivatedRoute,
    private router: Router
  ){}

  ngOnInit(){

    let id = Number(this.route.snapshot.params['id']);
    this.getUser(id);
  }

  onSubmit(){
   let user = this.newUser.value;
   let id = Number(this.route.snapshot.params['id']);
    this.userservice.UpdateUser({
      firstName: user.firstName!,
      lastName: user.lastName!,
      username: user.username!,
      roles: [user.role]!,
      tel: user.tel!
    }, id).subscribe({
      next: (res) => {
        this.infoMsg = res.message;
         setTimeout(()=> {
          this.infoMsg = '';
        }, 4000);
      },
      error: (err) => {
        this.errMsg = err.error.error?? '';
        
        if(this.errMsg === "jwt expiré"){
          console.log("it's an error dude");
          this.router.navigate(["../"]);
        }
        this.validationErr = err.error.validationErrors ?? [];
        setTimeout(()=> {
          this.errMsg = '';
          this.validationErr = [];
        }, 7000);
      }
    })
  }

  getUser(id:number){
    this.userservice.getById(id).subscribe({
      next: (res) => {
        console.log(res);
        this.user = res;
        this.newUser.patchValue({
          firstName: res.firstName,
          lastName: res.lastName,
          username: res.username,
          tel: res.tel,
          role: res.roles[0]
        })
      },
      error: (err)=> {
        console.log(err);
        this.errMsg = err.error.error?? '';
        
        if(this.errMsg === "jwt expiré"){
          console.log("it's an error dude");
          this.router.navigate(["../"]);
        }
      }
    })
  }
}
