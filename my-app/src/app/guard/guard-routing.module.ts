import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { AboutusComponent } from './aboutus/aboutus.component';
import { ContactusComponent } from './contactus/contactus.component';
import { authGuardGuard } from '../auth-guard.guard';
import { FormComponent } from './form/form.component';
import { deactivateGuardGuard } from '../deactivate-guard.guard';

const routes: Routes = [
  {
    path:'',redirectTo:'login',pathMatch:'full'
  },
  {
    path:'login',component:LoginComponent
  },
  {
    path:'contactus',component:ContactusComponent,canActivate:[authGuardGuard]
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
