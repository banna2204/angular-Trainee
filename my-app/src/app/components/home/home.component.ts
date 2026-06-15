import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {

  constructor(private router : Router){}

  onLogout(){
    localStorage.removeItem('loggedIn');
    this.router.navigate(['/'])
  }

  // isexit:boolean=false;

  // exit():boolean{
  //   if(this.isexit){
      
  //   }

  //   alert('hello');
  // }

  
}
