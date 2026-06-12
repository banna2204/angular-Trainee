import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { AboutusComponent } from './aboutus/aboutus.component';
import { ContactusComponent } from './contactus/contactus.component';
import { authGuardGuard } from '../auth-guard.guard';
import { FormComponent } from './form/form.component';
import { deactivateGuardGuard } from '../deactivate-guard.guard';
import { ContactDetailComponent } from './contact-detail/contact-detail.component';
import { ContactFormComponent } from './contact-form/contact-form.component';
import { childGuardGuard } from '../child-guard.guard';
import { userResolver } from '../user.resolver';

const routes: Routes = [
  {
    path:'',redirectTo:'login',pathMatch:'full'
  },
  {
    path:'login',component:LoginComponent
  },
  {
    path:'contactus',component:ContactusComponent,canActivateChild:[childGuardGuard],
      children:[
        { path:'contact-detail', component:ContactDetailComponent,resolve:{ user: userResolver } },
        { path:'contact-form', component:ContactFormComponent }
      ]
    
  },
  {
    path:'aboutus',component:AboutusComponent,canActivate:[authGuardGuard]
  },
  {
    path:'form', component:FormComponent,canDeactivate:[deactivateGuardGuard]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class GuardRoutingModule { }
