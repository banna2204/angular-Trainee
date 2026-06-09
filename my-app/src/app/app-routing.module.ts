import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HostListenerComponent } from './components/host-listener/host-listener.component';
import { AppComponent } from './app.component';
import { AttributeDirectiveComponent } from './components/attribute-directive/attribute-directive.component';
import { NotFoundComponent } from './components/not-found/not-found.component';
import { UserRouteComponent } from './components/user-route/user-route.component';
import { UserChildRouteComponent } from './components/user-child-route/user-child-route.component';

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
      path:"**",component:NotFoundComponent
    },
  ]

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})


export class AppRoutingModule { }
