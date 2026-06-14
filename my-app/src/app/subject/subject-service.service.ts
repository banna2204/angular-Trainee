import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SubjectServiceService {

  constructor() { }

  private onDataPassSource = new Subject<string>();
   isLoadingSource = new BehaviorSubject<boolean>(false);
  private onROleChangeSource = new BehaviorSubject<string>('User');
  private onThemeChangeSource = new BehaviorSubject<string>('Light');

  onDataPass$ = this.onDataPassSource.asObservable();
  onRoleChange$ = this.onROleChangeSource.asObservable();
  onThemeChange$ = this.onThemeChangeSource.asObservable();

  passData(data: string) {
    this.onDataPassSource.next(data);
  } 

  changeRole(role:string){
    this.onROleChangeSource.next(role);
  }

  changeTheme(theme:string){
    this.onThemeChangeSource.next(theme);
  }
}
