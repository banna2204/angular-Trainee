import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-query-params',
  templateUrl: './query-params.component.html',
  styleUrls: ['./query-params.component.css']
})
export class QueryParamsComponent {
  constructor(private route: ActivatedRoute){}

  name:string='';
  version:number=0;

  ngOnInit(){
    this.route.queryParams.subscribe(params=>{
      this.name = params['name'];
      this.version = params['version'];
    });
  }
}
