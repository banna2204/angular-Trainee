import { Component } from '@angular/core';

@Component({
  selector: 'app-attribute-directive',
  templateUrl: './attribute-directive.component.html',
  styleUrls: ['./attribute-directive.component.css']
})
export class AttributeDirectiveComponent {
  people=[
    {
      name:'shubham',
      country:'india'
    },
    {
      name:'gopal',
      country:'USA'
    },
    {
      name:'yogendra',
      country:'china'
    },
    {
      name:'vishwas',
      country:'iran'
    },

  ]

  getColor(country:any){
    switch(country){
      case 'india':
      return 'orange';

      case 'USA':
        return 'blue';

      case 'china':
        return  'red';
        
      case 'iran':
        return 'green';

      default: return 'yellow'
    }
  }


  isError:boolean=false;

  changeColor(){
    this.isError = !this.isError
  }

  isDark:boolean=true;

  toggleDark(){
    this.isDark=!this.isDark
  }
}
