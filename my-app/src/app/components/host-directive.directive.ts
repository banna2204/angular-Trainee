import { Directive, ElementRef, HostBinding, HostListener } from '@angular/core';

@Directive({
  selector: '[appHostDirective]'
})
export class HostDirectiveDirective {

  constructor(private el:ElementRef) { }

  // @HostBinding('style.color')
  // backgroundColor='blue'

  // @HostListener('click')
  // onClick(){
  //   this.el.nativeElement.style.color='red';
  // }

  // @HostListener('mouseenter')
  // onEnter(){
  //   this.el.nativeElement.style.color='purple';
  // }

  // @HostListener('mouseleave')
  // onLeave(){
  //   this.el.nativeElement.style.color='green'
  // }

  // hostlistener with class

  @HostBinding('class.active')
  isActive=true;


  @HostListener('mouseenter')
  onEnter(){
    this.isActive = false;
  }

  @HostListener('mouseleave')
  onLeave(){
    this.isActive = true;
  }
}
