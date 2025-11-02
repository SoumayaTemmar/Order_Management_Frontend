import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-nav-bar',
  imports: [RouterModule, CommonModule],
  templateUrl: './nav-bar.component.html',
  styleUrl: './nav-bar.component.css'
})
export class NavBarComponent {

  roles:any[] = [];

  constructor(private router: Router){}

  ngOnInit(){
    this.roles  = JSON.parse(sessionStorage.getItem('roles')?? '[]');
  }
  logOut(){
    sessionStorage.removeItem('token');
    sessionStorage.removeItem('roles');
    this.router.navigate(['/']);

  }

}
