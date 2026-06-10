import { Component } from '@angular/core';
import { FormArray, FormBuilder, Validators } from '@angular/forms';

@Component({
  selector: 'app-reactive-form-array',
  templateUrl: './reactive-form-array.component.html',
  styleUrls: ['./reactive-form-array.component.css']
})
export class ReactiveFormArrayComponent {
  constructor(private fb: FormBuilder) { }

  employeeForm = this.fb.group({
    name: ['', [Validators.required]],
    skills: this.fb.array([
      this.fb.control('')
    ])
  });
   
  get skills() {
    return this.employeeForm.get('skills') as FormArray;
  }

  addSkill() {
    this.skills.push(this.fb.control(''));
  }

  removeSkill(index:number){

   this.skills.removeAt(index);

 }


  onSubmit() {
    console.log(this.employeeForm.value);
  }
}
