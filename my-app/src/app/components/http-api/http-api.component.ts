import { Component } from '@angular/core';
import { UserApiService } from 'src/app/user-api/user-api.service';
import {User} from 'src/app/user-api/user';

@Component({
  selector: 'app-http-api',
  templateUrl: './http-api.component.html',
  styleUrls: ['./http-api.component.css']
})
export class HttpApiComponent {
  constructor(private userApiService: UserApiService) { }

  users: User[] = [];

  ngOnInit() {
    this.getUsers();
  }

  newUser: User = {
    id: 0,
    name: '',
    email: ''
  };

  addUser() {
    this.newUser.id = this.users.length + 1;
    this.userApiService.createUser(this.newUser).subscribe({
        next: (response) => {
          console.log('User Added Successfully');
          console.log(response);
        },
        error: (err) => {
          console.error('Error:', err);
        },
        complete: () => {
          console.log('POST Request Completed');
        }
      });
  }
  
  getUsers() {
    this.userApiService.getUsers().subscribe({
      next:(data)=>{
        this.users = data;
      },
      error:(err)=>{
        console.log('Error occurred:', err);
      },
      complete:()=>{
        console.log("Data fetching completed");
      }
    });
  }
}
