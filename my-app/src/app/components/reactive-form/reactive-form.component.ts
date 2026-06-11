import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-reactive-form',
  templateUrl: './reactive-form.component.html',
  styleUrls: ['./reactive-form.component.css']
})
export class ReactiveFormComponent {
 registrationForm = new FormGroup({

   name: new FormControl(
     '',
     [
      Validators.required,
      Validators.minLength(3)
     ]
   ),

   email: new FormControl(
     '',
     [
      Validators.required,
      Validators.email
     ]
   ),

   phone: new FormControl(
     '',
     [
      Validators.required,
      Validators.pattern('^[0-9]{10}$')
     ]
   ),

   country: new FormControl(
     '',
     Validators.required
   )

 });

 onSubmit()
 {
   console.log(this.registrationForm.get('name')?.value);
 }

//  ngOnInit(){
//   this.registrationForm.get('name')?.valueChanges.subscribe(value => {
//     console.log('Name value changed:', value);
//   });
// }

//  ngOnInit(){
//   this.registrationForm.valueChanges.subscribe(value => {
//     console.log('Name value changed:', value.name);
//     console.log('Email value changed:', value.email);
//     console.log('Phone value changed:', value.phone);
//     console.log('Country value changed:', value.country);
//   });
//   }

ngOnInit(){  //check validation status of form
  this.registrationForm.get('name')?.statusChanges.subscribe(status => {
    console.log('Form status changed:', status);
  });
 }

 onReset(){
  this.registrationForm.reset({
    name: 'shubham',
    email: 'shubham@gmail.com'
  });
 }

 setValue(){
  this.registrationForm.setValue({
    name: 'shubham',
    email: 'shubham.rajput@gmail.com',
    phone: '1234567890',
    country: 'India'
  });
}
}
