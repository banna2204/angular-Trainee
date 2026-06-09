import { Component } from '@angular/core';
import { UserServiceService } from 'src/app/userService/user-service.service';

@Component({
  selector: 'app-user-route',
  templateUrl: './user-route.component.html',
  styleUrls: ['./user-route.component.css']
})
export class UserRouteComponent {

  constructor(private userService: UserServiceService) { }

  users:any;
  ngOnInit(){
    this.users=this.userService.getUsers();
  }
}
