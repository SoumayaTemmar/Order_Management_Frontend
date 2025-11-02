import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { UserService } from '../../../services/user.service';
import { FormsModule } from '@angular/forms';
import { FilterPipe } from "../../../filter.pipe";
import { Router } from '@angular/router';

@Component({
  selector: 'app-users-trash',
  imports: [CommonModule, FormsModule, FilterPipe],
  templateUrl: './users-trash.component.html',
  styleUrl: './users-trash.component.css'
})
export class UsersTrashComponent {

  listUsers: any[] = [];
  page = 0;
  size = 10;
  totalPages = 0;
  totalElements = 0;
  // search variables
  searchTerm = '';
  keyTerm = 'lastName';

  constructor(private userService: UserService, private route: Router){}

  ngOnInit(){
    this.getAllDeleted();
  }

  RestoreUser(id: number){
    this.userService.restoreUser(id).subscribe({
      next: (res) => {
        this.getAllDeleted();
      },
      error: (err)=> {
        let errorMsg = err.error.error?? '';
        
        if(errorMsg === "jwt expiré"){
          console.log("it's an error dude");
          this.route.navigate(["../"]);
        }
      }
    })

  }

  DeleteUserPermenantly(id: number){

    this.userService.delteUser(id).subscribe({
      next: (res) => {
        this.getAllDeleted();
      },
      error: (err)=> {
        let errorMsg = err.error.error?? '';
        
        if(errorMsg === "jwt expiré"){
          console.log("it's an error dude");
          this.route.navigate(["../"]);
        }
      }
    })
  }

  getAllDeleted(){

    this.userService.getTrash(
      {
        page: this.page,
        size: this.size
      }
    ).subscribe({
      next: (res) => {
        this.listUsers = res.content;
        this.totalPages = res.totalPages;
        this.totalElements = res.totalElements;
      },
      error: (err) => {
        let errorMsg = err.error.error?? '';
        
        if(errorMsg === "jwt expiré"){
          console.log("it's an error dude");
          this.route.navigate(["../"]);
        }
      }
    })
  }


  range(n: number): number[] {
    return Array.from({ length: n }, (_, i) => i);
  }
  goToPage(p:number){
    this.page = p;
    this.getAllDeleted();
  }
  nextPage(){
    this.page = this.page + 1;
    this.getAllDeleted();
  }

  previousPage(){
    this.page = this.page - 1;
    this.getAllDeleted();
    
  }
}
