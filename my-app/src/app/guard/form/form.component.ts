import { Component } from '@angular/core';

@Component({
  selector: 'app-form',
  templateUrl: './form.component.html',
  styleUrls: ['./form.component.css']
})
export class FormComponent {

  name: string = '';
  isSaved: boolean = false;

  onSubmit(form: any) {
    this.isSaved = true;
    alert('Data saved');
  }

    canExit(): boolean {
    if (this.isSaved) {
      return true;
    }

    return confirm(
      'You have unsaved changes. Do you really want to leave?'
    );
  }
}
