import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-static-route',
  templateUrl: './static-route.component.html',
  styleUrls: ['./static-route.component.css']
})
export class StaticRouteComponent {
    constructor(private route:ActivatedRoute, private router:Router){}

    title:string='';
    description:string='';

    ngOnInit(){
      this.title = this.route.snapshot.data['title'];
      this.description = this.route.snapshot.data['desc'];
    }


    navigateToQueryParams(){
      this.router.navigate(['/query-params'],{
        queryParams:{
          name:'angular',
          version:16
        }
      });
    }
}
