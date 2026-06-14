import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserChildRouteComponent } from './user-child-route.component';

describe('UserChildRouteComponent', () => {
  let component: UserChildRouteComponent;
  let fixture: ComponentFixture<UserChildRouteComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [UserChildRouteComponent]
    });
    fixture = TestBed.createComponent(UserChildRouteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
