import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminPrescriptionsComponent } from './admin-prescriptions.component';

describe('AdminPrescriptionsComponent', () => {
  let component: AdminPrescriptionsComponent;
  let fixture: ComponentFixture<AdminPrescriptionsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AdminPrescriptionsComponent]
    });
    fixture = TestBed.createComponent(AdminPrescriptionsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
