import { Component } from '@angular/core';
import { UserService } from '../../../services/user.service';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { FormsModule} from '@angular/forms';
import { FilterPipe } from "../../../filter.pipe";

@Component({
  selector: 'app-list-users',
  imports: [CommonModule, RouterModule, FormsModule, FilterPipe],
  templateUrl: './list-users.component.html',
  styleUrl: './list-users.component.css'
})
export class ListUsersComponent {

  listUsers:any[] = [];
  page = 0;
  size = 10;
  totalPages = 0;
  totalElements = 0;

  // search variables
  searchTerm = '';
  keyTerm = 'lastName';

  constructor(private userSeervice: UserService, private route: Router){}

  ngOnInit(){
    this.getAllUsers();
  }

  getAllUsers(){
    this.userSeervice.getAllUsers({page: this.page, size: this.size}).subscribe({
      next: (res) => {
        this.listUsers = res.content;
        this.totalPages = res.totalPages;
        this.totalElements = res.totalElements;
      },
      error: (err) => {
        if(err.error.error === "jwt expiré"){
          console.log("it's an error dude");
          this.route.navigate(["../"]);
        }
      }
    })
  }

  softDeleteUser(id: number){
    this.userSeervice.softDeleteUser(id).subscribe({
      next: (res)=> {
        this.getAllUsers();
      },
      error: (err) => {
        console.log(err);
      }
    })
  }

  range(n: number): number[] {
    return Array.from({ length: n }, (_, i) => i);
  }
  goToPage(p:number){
    this.page = p;
    this.getAllUsers();
  }
  nextPage(){
    this.page = this.page + 1;
    this.getAllUsers();
  }

  previousPage(){
    this.page = this.page - 1;
    this.getAllUsers();
    
  }

}
