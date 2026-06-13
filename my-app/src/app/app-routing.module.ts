import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HostListenerComponent } from './components/host-listener/host-listener.component';
import { AppComponent } from './app.component';
import { AttributeDirectiveComponent } from './components/attribute-directive/attribute-directive.component';
import { NotFoundComponent } from './components/not-found/not-found.component';
import { UserRouteComponent } from './components/user-route/user-route.component';
import { UserChildRouteComponent } from './components/user-child-route/user-child-route.component';
import { StaticRouteComponent } from './static-route/static-route.component';
import { QueryParamsComponent } from './query-params/query-params.component';
import { FragmentComponent } from './components/fragment/fragment.component';
import { TemplateFormComponent } from './components/template-form/template-form.component';
import { ReactiveFormComponent } from './components/reactive-form/reactive-form.component';
import { ReactiveFormArrayComponent } from './components/reactive-form-array/reactive-form-array.component';

  const routes: Routes = [
    {
    path: '',
    redirectTo: 'attribute',
    pathMatch: 'full'
  },
    {
      path:'hostlistener',component:HostListenerComponent
    },
    {
      path:'attribute',component:AttributeDirectiveComponent

    },
    {
      path:'user',component:UserRouteComponent
    },
    {
      path:'user/:id',component:UserChildRouteComponent
    },
    {
      path:'static',component:StaticRouteComponent,
      data:{
        title:'pass static data through route',
        desc:'angular 15 day module'
      }
    },
    {
      path:'query-params',
      component:QueryParamsComponent
    },
    {
      path:'fragment',
      component:FragmentComponent
    },
    {
      path:'form',
      component:TemplateFormComponent
    },
    {
      path:'reactive-form',
      component:ReactiveFormComponent
    },
    {
      path:'form-array',
      component:ReactiveFormArrayComponent
    },
    {
    path: 'dashboard',
    loadChildren: () =>
      import('./dashboard/dashboard.module')
        .then(m => m.DashboardModule)
  },
  {
    path: 'guard',
    loadChildren: () =>
      import('./guard/guard.module')
        .then(m => m.GuardModule)
  },
  {
    path:'subject',
    loadChildren: () =>
      import('./subject/subject.module')
        .then(m => m.SubjectModule)
  },
  {
    path:"**",component:NotFoundComponent
  },
  ]

@NgModule({
  imports: [RouterModule.forRoot(routes,{
    anchorScrolling:'enabled'
    })
  ],
  exports: [RouterModule]
})


export class AppRoutingModule { }
