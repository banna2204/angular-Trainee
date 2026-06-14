import { Component } from '@angular/core';
import { SubjectServiceService } from '../subject-service.service';

@Component({
  selector: 'app-user',
  templateUrl: './user.component.html',
  styleUrls: ['./user.component.css']
})
export class UserComponent {
  constructor(private subjectService: SubjectServiceService) {}

   role: string = 'Admin';
   theme:string = 'Dark';

  ngOnInit() {
    this.subjectService.onRoleChange$.subscribe((role) => {
      console.log('Role changed to:', role);
    });

    this.subjectService.onThemeChange$.subscribe((theme) => {
      console.log('Theme changed to:', theme);
    });

    this.subjectService.changeRole(this.role);
    this.subjectService.changeTheme(this.theme);

    
    //pass data to admin component
      const data = 'Hello Admin, this is User!';
      this.subjectService.passData(data);
  }



}
