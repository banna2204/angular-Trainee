import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { UserServiceService } from 'src/app/userService/user-service.service';

@Component({
  selector: 'app-user-child-route',
  templateUrl: './user-child-route.component.html',
  styleUrls: ['./user-child-route.component.css']
})
export class UserChildRouteComponent {
  constructor(private route:ActivatedRoute,private userService: UserServiceService) { }

  users:any;
  userId:number=0;
  user:any;

  ngOnInit(){
    this.route.params.subscribe(params=>{
      this.userId=params['id'];
    })

    this.users= this.userService.getUsers();
    this.user = this.getUserById(this.userId);
  }

  getUserById(id:number){
    return this.users.find((user:any)=>user.id==id);
  }  

}
