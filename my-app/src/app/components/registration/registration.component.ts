import { Component } from '@angular/core';
import { FormControl, FormGroup, NgForm, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-registration',
  templateUrl: './registration.component.html',
  styleUrls: ['./registration.component.css']
})
export class RegistrationComponent {
  constructor(private route : Router){}

  registrationForm = new FormGroup({
    name: new FormControl(
      '',
      [
        Validators.required
      ]
    ),
    email:new FormControl(
      '',
      [
        Validators.required,
        Validators.email
      ]
    ),
    password:new FormControl(
      '',
      [
        Validators.required,
        Validators.minLength(6)
      ]
    )
  })

  onSubmit(){
    let user = this.registrationForm.value;

    let users = JSON.parse(localStorage.getItem('users') || '[]');

    let exists = users.some((u:any)=>u.email === user.email)
    if(exists){
      alert('User already exists!!');
      return ;
    }
    users.push(user);
    localStorage.setItem('users',JSON.stringify(users))

     localStorage.setItem('loggedIn','true');
      this.route.navigate(['/home'])
  }

}
