import { Component } from '@angular/core';

@Component({
  selector: 'app-pipe',
  templateUrl: './pipe.component.html',
  styleUrls: ['./pipe.component.css']
})
export class PipeComponent {

  today = Date.now();

  name:string='shubham singh panwar'

  employee = [
    {
      id:1,
      name:'xyz',
      gender:'male'
    },
    {
      id:2,
      name:'abc',
      gender:'femail'
    },
    {
      id:3,
      name:'pqr',
      gender:'male'
    },
  ]
}
