import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { GuardRoutingModule } from './guard-routing.module';
import { LoginComponent } from './login/login.component';
import { ContactusComponent } from './contactus/contactus.component';
import { AboutusComponent } from './aboutus/aboutus.component';
import { FormComponent } from './form/form.component';
import { FormsModule } from '@angular/forms';
import { ContactDetailComponent } from './contact-detail/contact-detail.component';
import { ContactFormComponent } from './contact-form/contact-form.component';


@NgModule({
  declarations: [
    LoginComponent,
    ContactusComponent,
    AboutusComponent,
    FormComponent,
    ContactDetailComponent,
    ContactFormComponent
  ],
  imports: [
    CommonModule,
    GuardRoutingModule,
    FormsModule
  ]
})
export class GuardModule { }