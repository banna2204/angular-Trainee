import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {

  constructor(private router: Router) { }

  onLogout() {
    localStorage.removeItem('loggedIn');
    this.router.navigate(['/'])
  }

  users: any[] = [];
  dataSource!: any;
  displayedColumns: string[] = ['name', 'email', 'password'];

  ngOnInit() {
    this.users = JSON.parse(localStorage.getItem('users') || '[]');
    this.dataSource = this.users;
  }

  isLoggedIn = localStorage.getItem('loggedIn')
}
