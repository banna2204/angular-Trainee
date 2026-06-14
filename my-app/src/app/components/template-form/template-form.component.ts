import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-template-form',
  templateUrl: './template-form.component.html',
  styleUrls: ['./template-form.component.css']
})

export class TemplateFormComponent {

  user = {
    name: '',
    email: '',
    phone: '',
    country: ''
  };

  countries = [
    'India',
    'USA',
    'Canada',
    'Australia',
    'Germany'
  ];

  onSubmit(form: NgForm) {
    console.log('Form Data');
    console.log(form.value);
  }

  resetForm(form: NgForm) {
    form.reset();
  }
}