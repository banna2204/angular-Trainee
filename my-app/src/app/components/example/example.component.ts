import { Component, HostBinding, HostListener } from '@angular/core';
import { NgForm } from '@angular/forms';
type name = string | number;

interface user {
  id:string | number,
}
@Component({
  selector: 'app-example',
  templateUrl: './example.component.html',
  styleUrls: ['./example.component.css']
})
export class ExampleComponent {    
  
    person : user = {
      id : 1
    }
    
    employee : user = {
      id : '2'
    }

    data:string=''

    ngDoCheck(){
      console.log('changes occur')
    }

    onSubmit(form:NgForm){
      console.log('submit');
    }


    @HostListener('input')
    onInput(){
      console.log('hello');
    }
  
    @HostBinding('style.color')
    color = 'red';

    onMouseEnter(){
      this.color = 'blue'
    }

    onMouseLeave(){
      this.color = 'green'
    }

    // @HostListener('mouseenter')
    // onMouseEnter(){
    //   this.color = 'blue'
    // }

    // @HostListener('mouseleave')
    // onMOuseLeave(){
    //   this.color = 'orange'
    // }

}
