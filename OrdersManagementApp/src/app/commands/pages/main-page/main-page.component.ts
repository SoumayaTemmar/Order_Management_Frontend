import { Component } from '@angular/core';
import { NavBarComponent } from "../../../components/nav-bar/nav-bar.component";
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-main-page',
  imports: [NavBarComponent, RouterModule, CommonModule],
  templateUrl: './main-page.component.html',
  styleUrl: './main-page.component.css'
})
export class MainPageComponent {

  roles:any[] = [];

  ngOnInit(){
    this.roles = JSON.parse(sessionStorage.getItem('roles')?? '[]');
  }

}
