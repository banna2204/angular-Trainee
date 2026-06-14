import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StaticRouteComponent } from './static-route.component';

describe('StaticRouteComponent', () => {
  let component: StaticRouteComponent;
  let fixture: ComponentFixture<StaticRouteComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [StaticRouteComponent]
    });
    fixture = TestBed.createComponent(StaticRouteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
