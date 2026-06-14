import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { ChildComponentComponent } from './components/child-component/child-component.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ProductServiceService } from './productService/product.service.service';
import { EventBindingComponent } from './components/event-binding/event-binding.component';
import { ParentComponentComponent } from './components/parent-component/parent-component.component';
import { Child2ComponentComponent } from './components/child2-component/child2-component.component';
import { UserActionComponent } from './components/user-action/user-action.component';
import { UserListComponent } from './components/user-list/user-list.component';
import { DomAccessComponent } from './components/dom-access/dom-access.component';
import { DomAccessChildComponent } from './components/dom-access-child/dom-access-child.component';
import { LifeCycleComponent } from './components/life-cycle/life-cycle.component';
import { HostListenerComponent } from './components/host-listener/host-listener.component';
import { AttributeDirectiveComponent } from './components/attribute-directive/attribute-directive.component';
import { HostDirectiveDirective } from './components/host-directive.directive';
import { NotFoundComponent } from './components/not-found/not-found.component';
import { UserRouteComponent } from './components/user-route/user-route.component';
import { UserChildRouteComponent } from './components/user-child-route/user-child-route.component';
import { StaticRouteComponent } from './static-route/static-route.component';
import { DashboardModule } from './dashboard/dashboard.module';
import { QueryParamsComponent } from './query-params/query-params.component';
import { FragmentComponent } from './components/fragment/fragment.component';
import { TemplateFormComponent } from './components/template-form/template-form.component';
import { ReactiveFormComponent } from './components/reactive-form/reactive-form.component';
import { ReactiveFormArrayComponent } from './components/reactive-form-array/reactive-form-array.component';
import { HttpApiComponent } from './components/http-api/http-api.component';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { GuardModule } from './guard/guard.module';
import { SubjectModule } from './subject/subject.module';
import { LoaderInterceptor } from './interceptors/loader.interceptor';
import { PipeComponent } from './components/pipe/pipe.component';
import { CustomPipePipe } from './components/custom-pipe.pipe';


@NgModule({
  declarations: [
    AppComponent,
    ChildComponentComponent,
    EventBindingComponent,
    ParentComponentComponent,
    Child2ComponentComponent,
    UserActionComponent,
    UserListComponent,
    DomAccessComponent,
    DomAccessChildComponent,
    LifeCycleComponent,
    AttributeDirectiveComponent,
    HostListenerComponent,
    HostDirectiveDirective,
    NotFoundComponent,
    UserRouteComponent,
    UserChildRouteComponent,
    StaticRouteComponent,
    QueryParamsComponent,
    FragmentComponent,
    TemplateFormComponent,
    ReactiveFormComponent,
    ReactiveFormArrayComponent,
    HttpApiComponent,
    PipeComponent,
    CustomPipePipe,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    DashboardModule,
    ReactiveFormsModule,
    HttpClientModule,
    GuardModule,
    SubjectModule
  ],
  providers: [ProductServiceService,
    {
      provide: HTTP_INTERCEPTORS,
      useClass: LoaderInterceptor,
      multi: true
    }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }