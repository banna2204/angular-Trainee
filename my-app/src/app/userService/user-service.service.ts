import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class UserServiceService {

  constructor() { }

  getUsers(){
    return this.user;
  }
  user=[
  {
    id:1,
    name:'john',
    age:30,
    email:'john@example.com'
  },
  {
    id:2,
    name:'jane',
    age:25,
    email:'jane@example.com'
  },
  {
    id:3,
    name:'bob',
    age:35,
    email:'bob@example.com'
  }
]
}
