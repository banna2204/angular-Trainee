import { Component } from '@angular/core';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  onLogin(username: string, password: string){
    if(username === "shubham" && password === "12345"){
      alert("Login Successfully");
      localStorage.setItem("isLoggedIn","true");
    } else {
      alert("Invalid credentials");
      localStorage.setItem("isLoggedIn","false");
    }
  }
}
