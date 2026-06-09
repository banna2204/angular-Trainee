import { Component, HostListener } from '@angular/core';

@Component({
  selector: 'app-host-listener',
  templateUrl: './host-listener.component.html',
  styleUrls: ['./host-listener.component.css']
})
export class HostListenerComponent {

  @HostListener('click')
  onClick(){
    console.log('hello');
  }
}
