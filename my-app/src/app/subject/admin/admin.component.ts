import { Component } from '@angular/core';
import { SubjectServiceService } from '../subject-service.service';

@Component({
  selector: 'app-admin',
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.css'],
})
export class AdminComponent {
  constructor(private subjectService: SubjectServiceService) {}
   role: string = 'User';
   theme:string = 'Light';
  ngOnInit() {
    this.subjectService.onRoleChange$.subscribe((role) => {
      console.log('Role changed to:', role);
    });

    this.subjectService.onThemeChange$.subscribe((theme) => {
      console.log('Theme changed to:', theme);
    });

    this.subjectService.changeRole(this.role);
    this.subjectService.changeTheme(this.theme);


    // Subscribe to data passed from UserComponent
    this.subjectService.onDataPass$.subscribe((data) => {
      console.log('Data received from UserComponent:', data);
    });
  }
}
