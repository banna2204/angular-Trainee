import { Component } from '@angular/core';
import { FormControl, FormGroup, NgForm, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  constructor(private route: Router) { }

  loginForm = new FormGroup({
    email: new FormControl(''),
    password: new FormControl('',)
  })

  onSubmit() {
    let user = this.loginForm.value;

    let users = JSON.parse(localStorage.getItem('users') || '[]');

    let emailExist = users.some((u: any) => u.email === user.email);
    if (!emailExist) {
      alert('Invalid email!!')
      return;
    }
    let password = users.some((u: any) => u.password === user.password);
    if (!password) {
      alert('Invalid password!!');
      return;
    }
    localStorage.setItem('loggedIn', 'true');
    this.route.navigate(['/home'])
  }
}
